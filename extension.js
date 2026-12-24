import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const noop = () => {};

// Since GNOME 51 the search entry receives everything typed on this actor.
const setTypingSource = actor =>
  Main.overview.searchEntry.clutter_text.set_input_interceptor?.(actor);

export default class NoOverviewSearch extends Extension {
  enable() {
    const { searchController, searchEntry } = Main.overview;
    if (searchController.searchActive) {
      searchController.reset();
    }

    // Hiding the entry rather than the bin around it frees up its space and
    // also holds when V-Shell shows the bin again.
    searchEntry.hide();

    // Type to search: GNOME 51 turns it on each time the overview opens, while
    // GNOME 50 decides for each key press.
    Main.overview.connectObject('showing', () => setTypingSource(null), this);
    setTypingSource(null);
    this._overrides = [];
    this._override(searchController, '_shouldTriggerSearch', () => false);

    // The keyboard's search key opens the overview through this method.
    this._override(Main.overview, 'focusSearch', noop);

    // Other extensions can still put text in the hidden entry. Keep that from
    // querying search providers and from replacing the overview with results.
    this._override(searchController._searchResults, 'setTerms', noop);
    this._override(searchController, '_setSearchActive', noop);
  }

  disable() {
    Main.overview.disconnectObject(this);
    this._overrides.forEach(([object, method]) => delete object[method]);
    this._overrides = null;

    Main.overview.searchEntry.show();
    if (Main.overview.visibleTarget) {
      setTypingSource(global.stage);
    }
  }

  // Overrides the method on this one object. Prototypes are left alone because
  // V-Shell replaces some of the same methods there.
  _override(object, method, replacement) {
    object[method] = replacement;
    this._overrides.push([object, method]);
  }
}
