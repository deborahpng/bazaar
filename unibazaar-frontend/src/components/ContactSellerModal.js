import "./ContactSellerModal.css";

const ContactSellerModal = ({ product, onClose }) => {
  if (!product) return null;

  const message = `Hi, I'm interested in your ${product.name} on Uni Bazaar`;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Contact Seller</h3>
        <p>
          You’re about to contact the seller for:
          <strong> {product.name}</strong>
        </p>

        <a
          href={`https://wa.me/2340000000000?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noreferrer"
          className="whatsapp-btn"
        >
          Message on WhatsApp
        </a>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ContactSellerModal;