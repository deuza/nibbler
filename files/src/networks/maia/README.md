# The Maia networks

The nine files `maia-1100.pb.gz` to `maia-1900.pb.gz` are the networks of [Maia](https://maiachess.com), a project of the CSSLab of the University of Toronto. Their authors present them as "A collection of chess engines that play like humans, from ELO 1100 to 1900." They are networks for [Lc0](https://lczero.org/), each trained on the games of Lichess players of one rating, and they come from the repository [CSSLab/maia-chess](https://github.com/CSSLab/maia-chess). Nibbler-NG comes with them unchanged, and offers them as levels in Play > Play against an engine... when the engine is Lc0.

* **Licence.** GPL-3.0, the licence of their repository, which is also that of Nibbler-NG. `LICENSE` is the file of that name of the repository, unchanged, and its `CITATION.cff` says `license: "GPL-3.0"`.
* **Authors.** Reid McIlroy-Young, Siddhartha Sen, Jon Kleinberg and Ashton Anderson, who ask to be cited by their paper: [Aligning Superhuman AI with Human Behavior: Chess as a Model System](https://arxiv.org/abs/2006.01855) (KDD 2020).
* **Source.** The files of the release v1.0 of the repository, `https://github.com/CSSLab/maia-chess/releases/download/v1.0/maia-1100.pb.gz` and the eight others. They are the same as those of its folder `maia_weights` (commit `749204c` of 2026-05-24). The repository also holds the code that trained them.
* **Use.** The authors play them without any search: "a nodes limit of 1 is what we use". At one node, a network always plays the same move in the same position.
* **A label, not a rating.** The number in a name is the rating of the players a network was trained on, not the rating of the network. In the words of the authors, "the models are also stronger than the rating they are trained on since they make the _average_ move of a player at that rating". On Lichess, where the bots `maia1`, `maia5` and `maia9` play the networks 1100, 1500 and 1900 with an opening book, their ratings were 1477, 1419 and 1618 in blitz, and 1500, 1644 and 1759 in rapid, on 2026-12-12.
* **Content.** Nine networks of 1.2 to 1.3 MB each, 11,573,815 bytes in all.
* **Checksums.** SHA256:

| File | Bytes | SHA256 |
| --- | --- | --- |
| `maia-1100.pb.gz` | 1,313,193 | `e1cf1cd0c96b8a4fa6a275f4b9fd54ed1ffebf9fe44641b9fceded310e9619c4` |
| `maia-1200.pb.gz` | 1,249,692 | `ead4ba953f233ae732999ebc1e2b675378148527ebcfad2f0acbc5e4c224d98e` |
| `maia-1300.pb.gz` | 1,244,431 | `36195f87bf4761834baa0bf87472b18509a7261a9d7d6f1a8443261369a733f2` |
| `maia-1400.pb.gz` | 1,328,977 | `d5353ea6766356dad2d28920c6692f37a5f30963767f1a3105d33b4d0af011e8` |
| `maia-1500.pb.gz` | 1,258,199 | `35ab6f20421d59e1df3b17c5a5016947af4c6761368ef84044a9a9c7619a9a00` |
| `maia-1600.pb.gz` | 1,313,870 | `d2c9e5948581acf4b9fc0b1e720c5dc0fe64ce80cfc4a239d3f8a42e1176c876` |
| `maia-1700.pb.gz` | 1,313,415 | `d277eacd792d340a30abb464dc65127254e65cac57abca17facc469889b96478` |
| `maia-1800.pb.gz` | 1,289,431 | `0031ad7c4256b1fd09fbebd28418d644d68b26cd2a45df4967ccf5c7ec9c4965` |
| `maia-1900.pb.gz` | 1,262,607 | `e2f565f42d7cd9f122557e6dc4eb84e5bbaedceda1d404dc485d3611c7c97a12` |

* **Check it yourself**, in an empty folder:

```sh
for n in 1100 1200 1300 1400 1500 1600 1700 1800 1900
do
    curl -sSLO "https://github.com/CSSLab/maia-chess/releases/download/v1.0/maia-$n.pb.gz"
done
sha256sum maia-*.pb.gz
```

On macOS, `shasum -a 256 maia-*.pb.gz` gives the same checksums.
