import { createSlice } from '@reduxjs/toolkit'
const historySlice = createSlice({
  name: 'history',
  initialState: [{name:'222',id:1},{name:'333',id:2},{name:'444',id:3},{name:'555',id:4},{name:'666',id:5},{name:'777',id:6},{name:'888',id:7}],
  reducers: {
    addHistory: (state, action) => {
      if(state.length ==8){
        state.pop()
      }
      state.unshift(action.payload)
    },
    clearHistory: (state, action) => {
      return state = []
    },
  },
})
export const { addHistory,clearHistory } = historySlice.actions
export default historySlice.reducer
