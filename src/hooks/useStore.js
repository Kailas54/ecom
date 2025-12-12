import { create } from 'zustand';
import chefKnife from '../assets/chef_knife.png';
import marblePestle from '../assets/marble_pestle.png';
import copperCups from '../assets/copper_cups.png';

const useStore = create((set) => ({

    cartOpen: false,
    checkoutOpen: false,
    menuOpen: false,
    searchOpen: false,
    searchQuery: '',

    toggleCart: () => set((state) => ({ cartOpen: !state.cartOpen, menuOpen: false, searchOpen: false })),
    toggleCheckout: () => set((state) => ({ checkoutOpen: !state.checkoutOpen, cartOpen: false })),
    toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen, cartOpen: false, searchOpen: false })),
    toggleSearch: () => set((state) => ({ searchOpen: !state.searchOpen, menuOpen: false, cartOpen: false })),
    setSearchQuery: (query) => set({ searchQuery: query }),


    products: [
        {
            id: 1,
            name: "Damascus Chef Knife",
            price: 12500,
            image: chefKnife,
            category: "Cutlery",
            description: "Hand-forged Damascus steel with a 67-layer core. Razor sharp precision for the modern chef."
        },
        {
            id: 2,
            name: "Carrara Marble Pestle",
            price: 4500,
            image: marblePestle,
            category: "Tools",
            description: "Solid Italian Carrara marble. The perfect weight for grinding spices and making pastes."
        },
        {
            id: 3,
            name: "Copper Measuring Set",
            price: 6500,
            image: copperCups,
            category: "Bakeware",
            description: "Antique-finish copper cups. Heavy duty, precise, and beautiful enough to display."
        }
    ],

    cart: [],


    addToCart: (product) => set((state) => {
        const existing = state.cart.find(item => item.id === product.id);
        if (existing) {
            return {
                cart: state.cart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                ),
                cartOpen: true
            };
        }
        return {
            cart: [...state.cart, { ...product, quantity: 1 }],
            cartOpen: true
        };
    }),

    removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter(item => item.id !== id)
    })),

    updateQuantity: (id, delta) => set((state) => ({
        cart: state.cart.map(item => {
            if (item.id === id) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : item;
            }
            return item;
        })
    })),

    clearCart: () => set({ cart: [] })
}));

export default useStore;
