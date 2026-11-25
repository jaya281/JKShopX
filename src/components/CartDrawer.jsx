
import { products } from "../data/products";
import Icon from "./Icon";
import "./CartDrawer.css";

export default function CartDrawer({
  cart,
  cartCount,
  onChangeQuantity,
  onClose,
  onToast,
}) {
  const cartItems = products.filter((product) => cart[product.id]);

  const subtotal = cartItems.reduce(
    (sum, product) => sum + product.price * cart[product.id],
    0
  );

  const shippingTarget = 75;
  const remaining = Math.max(shippingTarget - subtotal, 0);
  const progress = Math.min((subtotal / shippingTarget) * 100, 100);

  return (
    <div
      className="drawer-backdrop luxury-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="cart-drawer luxury-cart"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >

        {/* HEADER */}
        <div className="drawer-header luxury-header">
          <div>
            <p className="eyebrow">JK EXCLUSIVE COLLECTION</p>
            <h2 id="cart-title">
              Your Shopping Bag <span>({cartCount})</span>
            </h2>
          </div>

          <button
            className="icon-button luxury-close"
            aria-label="Close bag"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>

        {cartItems.length > 0 ? (
          <>

            {/* SHIPPING PROGRESS */}
            <div className="shipping-note luxury-shipping">
              <p>
                {remaining === 0
                  ? "Congratulations! You unlocked FREE SHIPPING."
                  : `Add $${remaining} more to unlock FREE SHIPPING.`}
              </p>

              <div className="shipping-progress">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* CART PRODUCTS */}
            <div className="cart-items luxury-cart-items">

              {cartItems.map((product) => (
                <div className="cart-item luxury-cart-item" key={product.id}>

                  <div className="luxury-cart-image">
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="cart-item-info">
                    <h3>{product.name}</h3>
                    <span className="luxury-category">
                      {product.category}
                    </span>

                    <strong className="luxury-price">
                      ${product.price}
                    </strong>

                    <div className="quantity-control luxury-quantity">

                      <button
                        aria-label={`Remove one ${product.name}`}
                        onClick={() => onChangeQuantity(product.id, -1)}
                      >
                        <Icon name="minus" size={14} />
                      </button>

                      <span>{cart[product.id]}</span>

                      <button
                        aria-label={`Add one ${product.name}`}
                        onClick={() => onChangeQuantity(product.id, 1)}
                      >
                        <Icon name="plus" size={14} />
                      </button>

                    </div>
                  </div>

                  <span className="cart-line-price luxury-line-price">
                    ${product.price * cart[product.id]}
                  </span>

                </div>
              ))}

            </div>

            {/* SUMMARY */}
            <div className="cart-summary luxury-summary">

              <div className="luxury-subtotal">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <p>
                Shipping and applicable taxes are calculated at checkout.
              </p>

              <button
                className="button luxury-checkout"
                onClick={() => {
                  onToast("Your bag is ready for checkout.");
                  onClose();
                }}
              >
                PROCEED TO CHECKOUT
                <Icon name="arrow" size={17} />
              </button>

              <button
                className="continue-shopping luxury-continue"
                onClick={onClose}
              >
                CONTINUE SHOPPING
              </button>

            </div>

          </>
        ) : (

          /* EMPTY CART */
          <div className="empty-cart luxury-empty-cart">

            <span className="empty-bag-icon">
              <Icon name="bag" size={32} />
            </span>

            <p className="eyebrow">JK FASHION</p>

            <h3>Your bag is waiting for something beautiful.</h3>

            <p>
              Discover exclusive styles and add your favorites to your bag.
            </p>

            <button
              className="button luxury-checkout"
              onClick={() => {
                onClose();
                document.getElementById("shop")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              EXPLORE COLLECTION
              <Icon name="arrow" size={17} />
            </button>

          </div>
        )}

      </aside>
    </div>
  );
}
