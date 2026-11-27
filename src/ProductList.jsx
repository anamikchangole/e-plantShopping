import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './Navbar.jsx';
import { addItem } from './CartSlice.jsx';
import './ProductList.css';

import snakePlantImg from './assets/plants/snake-plant.jpg';
import spiderPlantImg from './assets/plants/spider-plant.jpg';
import peaceLilyImg from './assets/plants/peace-lily.jpg';
import rubberPlantImg from './assets/plants/rubber-plant.jpg';
import bostonFernImg from './assets/plants/boston-fern.jpg';
import arecaPalmImg from './assets/plants/areca-palm.jpg';

import lavenderImg from './assets/plants/lavender.jpg';
import rosemaryImg from './assets/plants/rosemary.jpg';
import mintImg from './assets/plants/mint.jpg';
import jasmineImg from './assets/plants/jasmine.jpg';
import basilImg from './assets/plants/basil.jpg';
import lemonBalmImg from './assets/plants/lemon-balm.jpg';

import aloeVeraImg from './assets/plants/aloe-vera.jpg';
import zzPlantImg from './assets/plants/zz-plant.jpg';
import jadePlantImg from './assets/plants/jade-plant.jpg';
import pothosImg from './assets/plants/pothos.jpg';
import echeveriaImg from './assets/plants/echeveria.jpg';
import christmasCactusImg from './assets/plants/christmas-cactus.jpg';

const plantCategories = [
  {
    category: 'Air Purifying Plants',
    subtitle: 'Natural botanical air filters that refresh and oxygenate indoor spaces.',
    plants: [
      {
        id: 'air-snake-plant',
        name: 'Snake Plant',
        image: snakePlantImg,
        description:
          'Resilient upright foliage that releases oxygen at night and filters indoor toxins effortlessly.',
        price: 18,
      },
      {
        id: 'air-spider-plant',
        name: 'Spider Plant',
        image: spiderPlantImg,
        description:
          'Graceful variegated arching leaves that quickly brighten shelves while freshening room air.',
        price: 15,
      },
      {
        id: 'air-peace-lily',
        name: 'Peace Lily',
        image: peaceLilyImg,
        description:
          'Lush emerald leaves crowned with serene white blooms that thrive in gentle indirect light.',
        price: 24,
      },
      {
        id: 'air-rubber-plant',
        name: 'Rubber Plant',
        image: rubberPlantImg,
        description:
          'Bold glossy burgundy-green foliage that makes a sculptural statement in living rooms.',
        price: 28,
      },
      {
        id: 'air-boston-fern',
        name: 'Boston Fern',
        image: bostonFernImg,
        description:
          'Feathery cascading fronds that naturally restore indoor humidity and vibrant woodland texture.',
        price: 22,
      },
      {
        id: 'air-areca-palm',
        name: 'Areca Palm',
        image: arecaPalmImg,
        description:
          'Breezy tropical palm fronds that bring sunlit resort tranquility to spacious corners.',
        price: 34,
      },
    ],
  },
  {
    category: 'Aromatic Plants',
    subtitle: 'Fragrant indoor botanicals and culinary herbs to soothe the senses.',
    plants: [
      {
        id: 'arom-lavender',
        name: 'Lavender',
        image: lavenderImg,
        description:
          'Calming purple flower spikes and silvery foliage known for soothing aromatherapy.',
        price: 19,
      },
      {
        id: 'arom-rosemary',
        name: 'Rosemary',
        image: rosemaryImg,
        description:
          'Woody Mediterranean herb with pine-scented needles perfect for sunny kitchen windowsills.',
        price: 14,
      },
      {
        id: 'arom-mint',
        name: 'Mint',
        image: mintImg,
        description:
          'Crisp, invigorating aromatic leaves ideal for fresh herbal teas and culinary infusions.',
        price: 12,
      },
      {
        id: 'arom-jasmine',
        name: 'Jasmine',
        image: jasmineImg,
        description:
          'Delicate star-shaped white blossoms that fill evening air with sweet floral fragrance.',
        price: 26,
      },
      {
        id: 'arom-basil',
        name: 'Basil',
        image: basilImg,
        description:
          'Plump, fragrant sweet green leaves ready for daily harvest right beside your kitchen counter.',
        price: 11,
      },
      {
        id: 'arom-lemon-balm',
        name: 'Lemon Balm',
        image: lemonBalmImg,
        description:
          'Gentle citrus-scented scalloped leaves treasured for relaxing teas and uplifting aroma.',
        price: 13,
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    subtitle: 'Hardy, forgiving houseplants designed for busy schedules and beginners.',
    plants: [
      {
        id: 'low-aloe-vera',
        name: 'Aloe Vera',
        image: aloeVeraImg,
        description:
          'Sun-loving succulent with soothing gel-filled rosettes that require minimal watering.',
        price: 16,
      },
      {
        id: 'low-zz-plant',
        name: 'ZZ Plant',
        image: zzPlantImg,
        description:
          'Waxy deep-green stems that flourish effortlessly even in low-light apartments and offices.',
        price: 25,
      },
      {
        id: 'low-jade-plant',
        name: 'Jade Plant',
        image: jadePlantImg,
        description:
          'Long-lived miniature tree succulent symbolizing good fortune with glossy oval leaves.',
        price: 20,
      },
      {
        id: 'low-pothos',
        name: 'Pothos',
        image: pothosImg,
        description:
          'Fast-growing trailing vines with golden-variegated heart leaves that adapt nearly anywhere.',
        price: 17,
      },
      {
        id: 'low-echeveria',
        name: 'Echeveria',
        image: echeveriaImg,
        description:
          'Compact powdery blue-green rosette succulent ideal for bright desks and windowsills.',
        price: 14,
      },
      {
        id: 'low-christmas-cactus',
        name: 'Christmas Cactus',
        image: christmasCactusImg,
        description:
          'Easy-care segmented tropical cactus that rewards indirect light with vivid seasonal blooms.',
        price: 21,
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const isInCart = (plantId) => cartItems.some((item) => item.id === plantId);

  const handleAddToCart = (plant) => {
    if (!isInCart(plant.id)) {
      dispatch(
        addItem({
          id: plant.id,
          name: plant.name,
          image: plant.image,
          price: plant.price,
        })
      );
    }
  };

  const visibleCategories =
    selectedCategory === 'All'
      ? plantCategories
      : plantCategories.filter((group) => group.category === selectedCategory);

  return (
    <div className="product-page">
      <Navbar />

      <main className="product-main">
        <section className="catalog-header">
          <h1>Our Indoor Plant Collection</h1>
          <p>
            Explore 18 hand-selected plants across air-purifying, aromatic, and
            low-maintenance varieties—nurtured for healthy roots and lasting greenery.
          </p>

          <div className="category-filters" role="tablist" aria-label="Plant Categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              className={`filter-pill ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >
              All Plants (18)
            </button>
            {plantCategories.map((group) => (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === group.category}
                className={`filter-pill ${
                  selectedCategory === group.category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(group.category)}
              >
                {group.category}
              </button>
            ))}
          </div>
        </section>

        {visibleCategories.map((group) => (
          <section key={group.category} className="category-section">
            <div className="category-heading-wrap">
              <h2 className="category-title">{group.category}</h2>
              <p className="category-subtitle">{group.subtitle}</p>
            </div>

            <div className="plant-grid">
              {group.plants.map((plant) => {
                const added = isInCart(plant.id);
                return (
                  <article key={plant.id} className="plant-card">
                    <div className="plant-image-wrap">
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="plant-image"
                        loading="lazy"
                      />
                    </div>
                    <div className="plant-body">
                      <div className="plant-title-row">
                        <h3 className="plant-name">{plant.name}</h3>
                        <span className="plant-price">
                          ${plant.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="plant-description">{plant.description}</p>
                      <button
                        type="button"
                        className={`add-to-cart-btn ${added ? 'added' : ''}`}
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
