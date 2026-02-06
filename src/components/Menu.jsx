import React, { useEffect, useRef } from 'react';
import { Star, Plus } from 'lucide-react';

const coffees = [
    {
        id: 1,
        name: 'Cappuccino classico',
        description: 'Rich espresso with steamed milk foam.',
        price: '$4.50',
        rating: 4.8,
        image: '#cappuccino' // Placeholder
    },
    {
        id: 2,
        name: 'Caramel Macchiato',
        description: 'Espresso with vanilla and caramel drizzle.',
        price: '$5.20',
        rating: 4.9,
        image: '#macchiato'
    },
    {
        id: 3,
        name: 'Vanilla Latte',
        description: 'Smooth espresso with creamy vanilla milk.',
        price: '$4.80',
        rating: 4.7,
        image: '#latte'
    },
    {
        id: 4,
        name: 'Cold Brew',
        description: 'Slow-steeped for 12 hours, smooth & bold.',
        price: '$4.00',
        rating: 4.6,
        image: '#coldbrew'
    }
];

const Menu = () => {
    const menuRef = useRef(null);

    useEffect(() => {
        const cards = menuRef.current.children;

        gsap.from(cards, {
            scrollTrigger: {
                trigger: menuRef.current,
                start: 'top 80%',
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }, []);

    return (
        <section id="menu" className="section menu-section">
            <div className="container">
                <div className="section-header">
                    <h2>Our <span className="highlight">Signature Blends</span></h2>
                    <p>Handcrafted beverages for every taste.</p>
                </div>

                <div className="menu-grid" ref={menuRef}>
                    {coffees.map((coffee) => (
                        <div key={coffee.id} className="coffee-card">
                            <div className="card-image-placeholder">
                                <div className="image-circle"></div>
                            </div>
                            <div className="card-content">
                                <div className="rating">
                                    <Star size={16} fill="var(--color-primary)" stroke="none" />
                                    <span>{coffee.rating}</span>
                                </div>
                                <h3>{coffee.name}</h3>
                                <p>{coffee.description}</p>
                                <div className="card-footer">
                                    <span className="price">{coffee.price}</span>
                                    <button className="add-btn">
                                        <Plus size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .menu-section {
          background-color: var(--color-bg-light);
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-header h2 {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }
        
        .section-header .highlight {
          color: var(--color-primary);
        }

        .section-header p {
            color: var(--color-text-muted);
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .coffee-card {
          background: var(--color-bg);
          border-radius: 20px;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .coffee-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .card-image-placeholder {
            height: 200px;
            background: #2a201d;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
        }
        
        .image-circle {
            width: 140px;
            height: 140px;
            background: #3e2f2b;
            border-radius: 50%;
            box-shadow: inset 0 0 20px rgba(0,0,0,0.5);
        }

        .card-content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .rating {
            display: flex;
            align-items: center;
            gap: 0.3rem;
            color: var(--color-primary);
            font-weight: 600;
            font-size: 0.9rem;
            margin-bottom: 0.5rem;
        }

        h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .card-content p {
            color: var(--color-text-muted);
            font-size: 0.95rem;
            margin-bottom: 1.5rem;
            flex-grow: 1;
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-text);
        }

        .add-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--color-primary);
          color: var(--color-black);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s, background 0.2s;
        }

        .add-btn:hover {
          transform: rotate(90deg);
          background: var(--color-text);
        }
      `}</style>
        </section>
    );
};

export default Menu;
