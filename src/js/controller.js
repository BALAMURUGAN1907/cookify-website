import * as model from './model';
import { SUCCESS_MSG_SEC } from './config';
import recipeView from './views/recipeView';
import searchView from './views/searchView';
import resultView from './views/resultView';
import paginationView from './views/paginationView';
import bookmarkView from './views/bookmarkView';
import addRecipeView from './views/addRecipeView';

import 'core-js/stable';
import 'regenerator-runtime/runtime';
if (module.hot) {
  module.hot.accept();
}

const controlRecipes = async function () {
  try {
    //Load recipie
    const id = window.location.hash.slice(1);
    if (!id) return;
    recipeView.renderSpinner();
    if (model.state.search.result.length > 0) {
      resultView.render(model.renderSearchResultPerPage());
    }
    if (model.state.bookmarks.length > 0) {
      bookmarkView.render(model.state.bookmarks);
    }
    // console.log(id);
    await model.loadRecipe(id);

    //Render recipe
    recipeView.render(model.state.recipe);
  } catch (err) {
    recipeView.renderError();
  }
};
const controlSearchResult = async function () {
  const query = searchView.getSearchQuery();
  if (!query) return;
  resultView.renderSpinner();
  // console.log(query);
  await model.loadSearchResult(query);
  // console.log(model.state.search.result);
  resultView.render(model.renderSearchResultPerPage());
  paginationView.render(model.state.search);
};
const controlHandleButton = function (gotoPage) {
  resultView.render(model.renderSearchResultPerPage(gotoPage));
  paginationView.render(model.state.search);
};

const controlRecipeServings = function (newServings) {
  model.updateServingsRecipe(newServings);
  recipeView.render(model.state.recipe);
};
const controlBookMark = function () {
  if (!model.state.recipe.bookmarked) {
    model.addBookMark(model.state.recipe);
  } else {
    model.removeBookMark(model.state.recipe.id);
  }
  recipeView.render(model.state.recipe);
  bookmarkView.render(model.state.bookmarks);
};
const controlUploadRecipe = async function (newRecipe) {
  try {
    addRecipeView.renderSpinner();
    await model.uploadRecipe(newRecipe);
    recipeView.render(model.state.recipe);
    addRecipeView.renderSuccessMessage();
    setTimeout(function () {
      addRecipeView.toggleHiddenClass();
    }, SUCCESS_MSG_SEC * 1000);
    bookmarkView.render(model.state.bookmarks);
    window.history.pushState(undefined, '', `#${model.state.recipe.id}`);
  } catch (err) {
    addRecipeView.renderError(err.message);
  }
};
const init = function () {
  recipeView.addHandleRender(controlRecipes);
  recipeView.addHandleUpdateServings(controlRecipeServings);
  recipeView.addHandlerBookmark(controlBookMark);
  searchView.handleSearch(controlSearchResult);
  paginationView.addHandlerButton(controlHandleButton);
  addRecipeView._addHandlerUploadRecipe(controlUploadRecipe);
};
init();
