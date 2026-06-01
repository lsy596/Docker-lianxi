import { create } from "zustand";
export const useCreateStore = create(set => ({
    // 初始状态：选中的总价、总数量
    totalPrice: 0,
    totalNum: 0,
    delId: [],
    // 更新选中数据的方法
    updateCart: (price, num) => set({
        totalPrice: price, 
        totalNum: num
    }),
    // 删除选中商品的方法
    delAll:(delId)=>{
        set({
            delId
        })
    },
    // 重置选中数据（可选）
    resetCart: () => set({ totalPrice: 0, totalNum: 0 })
}))