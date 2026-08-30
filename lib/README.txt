drpy2.min.js / drpy-core-lite.min.js are from upstream qist/tvbox (https://github.com/qist/tvbox, master branch lib/).
They are vendored here because drpy2.min.js imports "./drpy-core-lite.min.js" relative to its own directory,
and raw.githubusercontent.com is unreachable on many CN networks — relative paths let the whole config
load from any mirror (jsdelivr / ghproxy) that serves this repo.

To update: re-download both files from the upstream URL above.
