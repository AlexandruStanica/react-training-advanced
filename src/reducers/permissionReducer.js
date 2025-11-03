const initialState = [
  'ACCESS_USERS',
  'ACCESS_ALBUMS',
  //'ACCESS_PHOTOS',
  //'ACCESS_TODOS',
  //'ACCESS_POSTS',
  //'ACCESS_COMMENTS',
];

const permissionReducer = (state = initialState, action) => {
  switch (action.type) {
    default:
      return state;
  }
};

export default permissionReducer;
