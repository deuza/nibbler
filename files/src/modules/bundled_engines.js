"use strict";

// Fork: the engines that come with Nibbler.
//
// The folder "engines" holds an engines.json in the format of the one in the settings folder: each key is the path of
// an executable, each value its entry (args, options, node limits...). A relative key is a path inside the folder, an
// absolute key is used as it is (the macOS file lists the usual places of Homebrew). Two fields exist only in this file,
// and are never copied to the settings:
//
//		"name"			shown next to the engine in Engine > Choose known engine...
//		"requires"		DLLs that the engine cannot start without (Windows). Each one must be in the folder of the
//						engine or in System32, or else Nibbler does not start the engine and says why.
//
// The folder is next to the executable on Windows and Linux, and in the Resources folder of the application on macOS:
// main.js passes its path in the query. Only the engines whose executable exists are listed, in the order of the file.
// Without the folder (running from the sources, or an older installation), the list is empty and nothing changes.
//
// The settings get an entry for such an engine only when it is used for the first time (hub.engine_start()).

const fs = require("fs");
const path = require("path");
const querystring = require("querystring");

const engineconfig_io = require("./engineconfig_io");

exports.filename = "engines.json";

exports.dirpath = (global.location && querystring.parse(global.location.search.slice(1))["bundled_engines_path"]) || "";

let manifest = null;		// Array of {filepath, name, requires, entry}, made once by read_manifest().

function read_manifest() {

	if (manifest) {
		return manifest;
	}

	manifest = [];

	if (!exports.dirpath) {
		return manifest;
	}

	let filepath = path.join(exports.dirpath, exports.filename);
	let o;

	try {
		if (fs.existsSync(filepath) === false) {
			return manifest;
		}
		o = JSON.parse(fs.readFileSync(filepath, "utf8"));
	} catch (err) {
		console.log(filepath, err.toString());
		return manifest;
	}

	if (typeof o !== "object" || o === null || Array.isArray(o)) {
		return manifest;
	}

	for (let [key, value] of Object.entries(o)) {

		if (!key || typeof value !== "object" || value === null || Array.isArray(value)) {
			continue;
		}

		let entry = Object.assign({}, value);
		delete entry.name;
		delete entry.requires;

		manifest.push({
			filepath: path.resolve(exports.dirpath, key),			// An absolute key stays as it is.
			name: typeof value.name === "string" ? value.name : "",
			requires: Array.isArray(value.requires) ? value.requires.filter(s => typeof s === "string") : [],
			entry: entry,
		});
	}

	return manifest;
}

function find(filepath) {
	return read_manifest().find(o => o.filepath === filepath);
}

exports.list = () => {

	// The engines whose executable exists now, in the order of the file.

	return read_manifest().filter(o => fs.existsSync(o.filepath));
};

exports.name = (filepath) => {

	// The name to show for an engine that came with Nibbler, or "" for any other engine.

	let o = find(filepath);
	return o ? o.name : "";
};

exports.newentry = (filepath) => {

	// The entry that hub.engine_start() creates for an engine it has never seen: engineconfig_io.newentry(), with the
	// fields of this file on top for an engine that came with Nibbler. Copied, so that the two share no object.

	let ret = engineconfig_io.newentry();
	let o = find(filepath);

	if (o) {
		Object.assign(ret, JSON.parse(JSON.stringify(o.entry)));
		if (Array.isArray(ret.args) === false) {
			ret.args = [];
		}
		if (typeof ret.options !== "object" || ret.options === null) {
			ret.options = {};
		}
		if (typeof ret.limit_by_time !== "boolean") {
			ret.limit_by_time = ret.limit_by_time ? true : false;
		}
	}

	return ret;
};

exports.missing_files = (filepath) => {

	// The DLLs of "requires" that are neither in the folder of the engine nor in System32, for an engine that came with
	// Nibbler. Without them, Windows would not even start the engine, and Nibbler would get no word from it.

	let o = find(filepath);

	if (!o || o.requires.length === 0 || process.platform !== "win32") {
		return [];
	}

	let system32 = path.join(process.env.SystemRoot || "C:\\Windows", "System32");

	return o.requires.filter(dll => {
		return fs.existsSync(path.join(path.dirname(o.filepath), dll)) === false && fs.existsSync(path.join(system32, dll)) === false;
	});
};
