import { useCallback, useState } from 'react'
import AuthUser from '../components/AuthUser.jsx'
import CategoryNav from '../components/CategoryNav.jsx'
import ItemCard from '../components/ItemCard.jsx'
import ItemDetails from '../components/ItemDetails.jsx'

//! TEMPORARY DATA: local placeholder data until the FastAPI backend is available
import { ALL_CATEGORIES, categories, menuItems } from '../data/menuItems.js'

const Menu = ({ customer, onLoginSuccess }) => {
    const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES)
    const [selectedItem, setSelectedItem] = useState(null)
    const [isAuthOpen, setIsAuthOpen] = useState(false)

    //! TEMPORARY: filtering happens locally for now; later this will be a backend query
    const visibleItems =
        selectedCategory === ALL_CATEGORIES
            ? menuItems
            : menuItems.filter((item) => item.category === selectedCategory)

    // unauthenticated customers are asked to log in / sign up first.
    // `customer` is only set once the backend has verified a session, so until the
    // auth endpoints exist this always opens AuthUser.
    // eslint-disable-next-line no-unused-vars -- item/quantity are used once the cart API exists
    function handleAddToCart(item, quantity) {
        if (!customer) {
            setIsAuthOpen(true)
            return
        }
        //TODO add `quantity` of `item` to the cart once the cart API exists.
        //TODO Nothing is actually added yet; do not show a success message until it is.
    }

    // useCallback keeps these stable so the modal's Escape listener isn't re-attached every render
    const closeDetails = useCallback(() => setSelectedItem(null), [])
    const closeAuth = useCallback(() => setIsAuthOpen(false), [])

    return (
        <section className="menu-page">
            <div className="page-heading">
                <h1 className="page-title">Our Menu</h1>
                <p className="page-subtitle">Hand-scooped flavors to brighten your day!</p>
            </div>

            <CategoryNav
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
            />

            <div className="item-grid">
                {visibleItems.map((item) => (
                    <ItemCard key={item.id} item={item} onSelect={setSelectedItem} onAddToCart={handleAddToCart} />
                ))}
            </div>

            {visibleItems.length === 0 && <p className="empty-message">No flavors in this category yet.</p>}

            {selectedItem && <ItemDetails item={selectedItem} onClose={closeDetails} />}
            {isAuthOpen && <AuthUser onClose={closeAuth} onLoginSuccess={onLoginSuccess} />}
        </section>
    )
}

export default Menu
