import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [
    {
      id: 1,
      name: "Иван",
      age: 25,
    },
    {
      id: 2,
      name: "Анна",
      age: 30,
    },
    {
      id: 3,
      name: "Петр",
      age: 28,
    },
  ],
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
});

export default userSlice.reducer;
