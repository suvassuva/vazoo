import { createContext, useState, useContext, useEffect } from 'react';
import { db, storage } from '../firebase';
import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [checkoutItem, setCheckoutItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Real-time subscription for Products
        const qProducts = query(collection(db, "products"), orderBy("createdAt", "desc"));
        const unsubProducts = onSnapshot(qProducts, (snapshot) => {
            const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setProducts(prods);
        });

        // Real-time subscription for Orders
        const qOrders = query(collection(db, "orders"), orderBy("date", "desc"));
        const unsubOrders = onSnapshot(qOrders, (snapshot) => {
            const ords = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setOrders(ords);
            setLoading(false);
        });

        return () => {
            unsubProducts();
            unsubOrders();
        };
    }, []);

    const addProduct = async (productData, imageFile) => {
        try {
            let imageUrl = productData.image; // fallback if URL provided directly

            if (imageFile) {
                const storageRef = ref(storage, `products/${Date.now()}_${imageFile.name}`);
                const uploadResult = await uploadBytes(storageRef, imageFile);
                imageUrl = await getDownloadURL(uploadResult.ref);
            }

            await addDoc(collection(db, "products"), {
                ...productData,
                image: imageUrl,
                createdAt: new Date().toISOString()
            });
            return { success: true };
        } catch (error) {
            console.error("Error adding product:", error);
            return { success: false, error };
        }
    };

    const deleteProduct = async (id) => {
        try {
            await deleteDoc(doc(db, "products", id));
            return { success: true };
        } catch (error) {
            console.error("Error deleting product:", error);
            return { success: false, error };
        }
    };

    const placeOrder = async (orderData) => {
        try {
            // In Firestore, we let ID be auto-generated or typically we might want custom ID
            // But addDoc generates one.
            const docRef = await addDoc(collection(db, "orders"), {
                ...orderData,
                date: new Date().toISOString(),
                status: 'Confirmed'
            });
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error("Error placing order:", error);
            return { success: false, error };
        }
    };

    const prepareCheckout = (product, size) => {
        setCheckoutItem({ product, size });
    };

    const clearCheckout = () => {
        setCheckoutItem(null);
    };

    const value = {
        products,
        orders,
        checkoutItem,
        addProduct,
        deleteProduct,
        placeOrder,
        prepareCheckout,
        clearCheckout,
        loading
    };

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    );
};
