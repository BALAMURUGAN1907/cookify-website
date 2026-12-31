import parentView from './view';
import previewView from './previewView';
class bookmarkView extends parentView {
  _parentEl = document.querySelector('.bookmarks__list');
  _data;
  _errorMsg = 'No bookmarks yet. Find a nice recipe and bookmark it :)';
  _successMsg = '';
  _generateMarkup() {
    return this._data
      .map(bookmark => previewView.render(bookmark, false))
      .join('');
  }
}
export default new bookmarkView();
