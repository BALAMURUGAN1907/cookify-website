import icons from 'url:../../img/icons.svg';
import parentView from './view';
import previewView from './previewView';
class resultView extends parentView {
  _parentEl = document.querySelector('.results');
  _data;
  _errorMsg = 'no recipe found';
  _successMsg = '';
  _generateMarkup() {
    return this._data.map(result => previewView.render(result, false)).join('');
  }
}
export default new resultView();
