import icons from 'url:../../img/icons.svg';
import parentView from './view';
class paginationView extends parentView {
  _parentEl = document.querySelector('.pagination');
  _data;
  addHandlerButton(handler) {
    this._parentEl.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;
      // console.log(btn);
      const gotoPage = +btn.dataset.goto;

      handler(gotoPage);
    });
  }
  _generateMarkup() {
    const currentPage = this._data.page;
    const numPages = Math.ceil(this._data.result.length / this._data.pageSize);
    if (currentPage === 1 && numPages > 1) {
      return `
             ${this._generateMarkupNextButton(currentPage)}          
      `;
    }
    if (currentPage === numPages && numPages > 1) {
      return `
      ${this._generateMarkupPreviosButton(currentPage)}
                  
      `;
    }
    if (currentPage < numPages)
      return `
          ${this._generateMarkupPreviosButton(currentPage)}
          ${this._generateMarkupNextButton(currentPage)}
      `;
    return ``;
  }
  _generateMarkupPreviosButton(currentPage) {
    return `
    <button data-goto="${currentPage - 1}" class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${currentPage - 1}</span>
          </button>
          `;
  }
  _generateMarkupNextButton(currentPage) {
    return `
    <button data-goto="${currentPage + 1}" class="btn--inline pagination__btn--next">
            <span>Page ${currentPage + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
          </button>
    `;
  }
}

export default new paginationView();
