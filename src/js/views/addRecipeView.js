// export { ERROR_MSG } from '../config';
import icons from 'url:../../img/icons.svg';
import parentView from './view';

class addRecipeView extends parentView {
  _successMsg = 'successfuly added';
  _parentEl = document.querySelector('.upload');
  _window = document.querySelector('.add-recipe-window');
  _overlay = document.querySelector('.overlay');
  _openBtn = document.querySelector('.nav__btn--add-recipe');
  _closeBtn = document.querySelector('.btn--close-modal');

  constructor() {
    super();
    // console.log(this._openBtn, this._closeBtn);
    this._addHandlerOpenAddRecipe();
    this._closeHandlerOpenAddRecipe();
  }
  toggleHiddenClass() {
    this._window.classList.toggle('hidden');
    this._overlay.classList.toggle('hidden');
  }
  _generateMarkup() {}
  _addHandlerOpenAddRecipe() {
    this._openBtn.addEventListener('click', this.toggleHiddenClass.bind(this));
  }
  _closeHandlerOpenAddRecipe() {
    this._closeBtn.addEventListener('click', this.toggleHiddenClass.bind(this));
    this._overlay.addEventListener('click', this.toggleHiddenClass.bind(this));
  }
  _addHandlerUploadRecipe(handler) {
    this._parentEl.addEventListener('submit', function (e) {
      e.preventDefault();
      const dataArr = [...new FormData(this)];
      const data = Object.fromEntries(dataArr);
      handler(data);
    });
  }
}

export default new addRecipeView();
