# No Overview Search

GNOME Shell extension that completely disables search in the overview:

- The search bar is gone, and the overview uses its space.
- Typing in the overview does nothing. Escape, the arrow keys and other shortcuts still work.
- The keyboard's search key does nothing.
- Other extensions can't start a search either, and no search providers are queried.

It also works together with [V-Shell](https://github.com/G-dH/vertical-workspaces). V-Shell features that are built on search, such as its window search, stop working while this extension is enabled.

## Install

Needs GNOME 50 or 51 and `make`.

```sh
git clone https://github.com/Pbg4444/no-overview-search.git
cd no-overview-search
make install
```

Log out and back in, then enable it:

```sh
gnome-extensions enable no-overview-search@pbg4444
```
