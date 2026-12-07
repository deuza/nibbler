# The opening book of GNU Chess

`book.bin` is the opening book of [GNU Chess](https://www.gnu.org/software/chess/), in the Polyglot format, as the package `gnuchess-book` of Debian and Ubuntu installs it (`/usr/share/games/gnuchess/book.bin`): its versions 1.02-2.1 and 1.02-2.2 hold the same file. Nibbler-NG comes with it unchanged, and offers it on the first start.

* **Licence.** Public domain. The `copyright` file of the package says: "This opening book is in the public domain." The book was put together and cleaned up by Stuart Cracraft and Simon Waters, from game collections of the University of Pittsburgh chess server which, in the words of Stuart Cracraft, "are NOT copyrighted and are PUBLIC".
* **Source.** The package compiles the book with `gnuchess --addbook` from `book_1.02.pgn.gz`, published by the GNU project with its signature (`book_1.02.pgn.gz.sig`) on <https://ftp.gnu.org/gnu/chess/>. GNU Chess only takes the games where it knows one of the players, from its list of grandmasters.
* **Content.** 180,358 moves for 149,694 positions, in 2,885,728 bytes. In the starting position: 1. e4, 1. d4, 1. Nf3 and 1. c4 first.
* **Checksum.** SHA256 `4b59fd532267a3508f63780c40fd9b91ff13f7f75654abb5c934885ae36ea6a0`.
* **Check it yourself**, on Debian or Ubuntu, where the package is [`gnuchess-book`](https://tracker.debian.org/pkg/gnuchess-book):

```sh
apt-get download gnuchess-book
dpkg-deb --fsys-tarfile gnuchess-book_*.deb | tar -xO ./usr/share/games/gnuchess/book.bin | sha256sum
```
