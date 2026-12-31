// import { Date } from 'core-js';
import { API_URL, DEFAULT_PAGE, PAGE_SIZE, KEY } from './config';
import { AJAX } from './helper';

export const state = {
  recipe: {},
  search: { query: '', result: [], page: DEFAULT_PAGE, pageSize: PAGE_SIZE },
  bookmarks: [],
};
const createRecipeobject = function (data) {
  const { recipe } = data.data;
  return {
    id: recipe.id,
    title: recipe.title,
    publisher: recipe.publisher,
    sourceUrl: recipe.source_url,
    image: recipe.image_url,
    servings: recipe.servings,
    cookingTime: recipe.cooking_time,
    ingredients: recipe.ingredients,
    ...(recipe.key && { key: recipe.key }),
  };
};
try {
} catch (err) {
  throw err;
}
export const loadRecipe = async function (id) {
  try {
    const data = await AJAX(`${API_URL}${id}?key=${KEY}`);
    // console.log(recipe);
    state.recipe = createRecipeobject(data);
    // console.log(id);
    if (
      state.bookmarks.some(bookmark => {
        return bookmark.id === id;
      })
    ) {
      state.recipe.bookmarked = true;
    } else {
      state.recipe.bookmarked = false;
    }
    // console.log(state.recipe);
  } catch (err) {
    throw err;
  }
};
export const loadSearchResult = async function (query) {
  try {
    state.search.query = query;
    const data = await AJAX(`${API_URL}?search=${query}&key=${KEY}`);
    // console.log(data);
    state.search.result = data.data.recipes.map(rec => {
      return {
        id: rec.id,
        title: rec.title,
        publisher: rec.publisher,
        ...(rec.key && { key: rec.key }),
        image: rec.image_url,
      };
    });
    state.search.page = DEFAULT_PAGE;
  } catch (err) {
    throw err;
  }
};
export const renderSearchResultPerPage = function (page = state.search.page) {
  state.search.page = page;
  const start = (page - 1) * state.search.pageSize;
  const end = page * state.search.pageSize;
  return state.search.result.slice(start, end);
};
export const updateServingsRecipe = function (newServings) {
  state.recipe.ingredients.forEach(ing => {
    ing.quantity = (ing.quantity * newServings) / state.recipe.servings;
  });
  state.recipe.servings = newServings;
};
const presistBookmarks = function () {
  localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
};
export const addBookMark = function (recipe) {
  state.bookmarks.push(recipe);
  if (recipe.id === state.recipe.id) state.recipe.bookmarked = true;
  presistBookmarks();
};
export const removeBookMark = function (id) {
  const index = state.bookmarks.findIndex(el => el.id === id);
  state.bookmarks.splice(index, 1);
  if (id === state.recipe.id) state.recipe.bookmarked = false;
  presistBookmarks();
};
export const uploadRecipe = async function (newRecipe) {
  const ingredients = Object.entries(newRecipe);
  const formatedIngredients = ingredients
    .filter(entry => entry[0].startsWith('ingredient') && entry[1] !== '')
    .map(ing => {
      // const ingArr=ing.split;
      const newArr = ing[1].split(',').map(el => el.trim());
      if (newArr.length !== 3) throw new Error('invalid ingredient format!');
      const [quantity, unit, description] = newArr;
      return { quantity: quantity ? +quantity : null, unit, description };
    });
  // console.log(formatedIngredients);
  const recipe = {
    title: newRecipe.title,
    publisher: newRecipe.publisher,
    source_url: newRecipe.sourceUrl,
    image_url: newRecipe.imageUrl,
    servings: +newRecipe.servings,
    cooking_time: +newRecipe.cookingTime,
    ingredients: formatedIngredients,
  };

  const recipeUploaded = await AJAX(`${API_URL}?key=${KEY}`, recipe);
  // const id = await recipeUploaded.data.recipe.id;
  state.recipe = createRecipeobject(recipeUploaded);
  addBookMark(state.recipe);
};

const init = function () {
  const bookmarkData = localStorage.getItem('bookmarks');
  if (!bookmarkData) return;
  state.bookmarks = JSON.parse(bookmarkData);
};

init();
