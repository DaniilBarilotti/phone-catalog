import { Link, useParams } from 'react-router-dom';
import './ProductDetailsPage.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/scss';
import 'swiper/scss/navigation';
import { Product } from '../../types/Product';
import { useEffect, useState } from 'react';
import { getAccessories, getPhones, getTablets } from '../../services/products';
import classNames from 'classnames';
// eslint-disable-next-line max-len
import { SuggestedProducts } from '../../components/SliderProducts/SuggestedProducts';
import { getColorHex } from '../../services/colors';
import { normalizeColor } from '../../utils/heplerFunctions';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { addFav, removeFav } from '../../features/favorites';
import { addCart } from '../../features/cart';
import { NotFoundProduct } from '../NotFoundProduct';
import { Loader } from '../../components/Loader';

export const ProductDetailsPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState('');
  const [product, setProduct] = useState<Product | null>(null);
  const { productId } = useParams<{ productId: string }>();
  const dispatch = useAppDispatch();
  const favProductIds = useAppSelector(state => state.favorites.products);
  const isAdded = favProductIds.includes(productId || '');
  const cartProductIds = useAppSelector(state => state.cart.products);
  const isActive = cartProductIds.some(item => item.id === productId);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const addToCart = () => {
    if (productId && !isActive) {
      dispatch(addCart(productId));
    }
  };

  const addToFav = () => {
    if (productId) {
      if (isAdded) {
        dispatch(removeFav(productId));
      } else {
        dispatch(addFav(productId));
      }
    }
  };

  useEffect(() => {
    // An answer for a product that is no longer open is ignored.
    let current = true;

    window.scrollTo(0, 0);
    setLoading(true);
    setError(false);

    Promise.all([getPhones(), getTablets(), getAccessories()])
      .then(lists => {
        if (!current) {
          return;
        }

        const found = lists
          .flat()
          .find(item => item.id.toLowerCase() === productId?.toLowerCase());

        setProduct(found || null);
        setSelectedImage(found?.images[0] || '');
      })
      .catch(() => current && setError(true))
      .finally(() => current && setLoading(false));

    return () => {
      current = false;
    };
  }, [productId]);

  if (loading && !product) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="container">
        <h2 className="page-not-found-title" role="alert">
          The product could not be loaded. Check your connection and reload the
          page.
        </h2>
      </div>
    );
  }

  if (!product) {
    return <NotFoundProduct />;
  }

  const {
    name,
    category,
    images,
    namespaceId,
    colorsAvailable,
    capacityAvailable,
    capacity,
    color: currentColor,
    priceRegular,
    priceDiscount,
    screen,
    resolution,
    processor,
    ram,
    description,
    camera,
    zoom,
    cell,
  } = product;

  const getVariantLink = (cap: string, color: string) =>
    `/${category}/${namespaceId}-${normalizeColor(cap)}-${normalizeColor(color)}`;

  const techSpecs = [
    ['Screen', screen],
    ['Resolution', resolution],
    ['Processor', processor],
    ['RAM', ram],
    ['Camera', camera],
    ['Zoom', zoom],
    ['Cell', cell?.join(', ')],
  ].filter(([, value]) => value);

  return (
    <div className="container">
      <div className="product-details">
        <div className="product-details__active">
          <Link to="/" className="product-details__active--link">
            <svg className="icon icon-home">
              <use href="img/icons.svg#icon-home"></use>
            </svg>
          </Link>
          <div className="product-details__active--arrow">
            <svg className="icon icon-arrow-right">
              <use href="img/icons.svg#icon-arrow-right"></use>
            </svg>
          </div>
          <Link to={`/${category}`} className="product-details__active--cat">
            {category}
          </Link>
          <div className="product-details__active--arrow">
            <svg className="icon icon-arrow-right">
              <use href="img/icons.svg#icon-arrow-right"></use>
            </svg>
          </div>
          <Link
            to={`/${category}/${productId}`}
            className="product-details__active--name"
          >
            {name}
          </Link>
        </div>

        <Link to={`/${category}`} className="product-details__back">
          <div className="product-details__back--arrow">
            <svg className="icon icon-arrow-left-back">
              <use href="img/icons.svg#icon-arrow-left"></use>
            </svg>
          </div>
          <p className="product-details__back--text">Back</p>
        </Link>
        {loading ? (
          <Loader />
        ) : (
          <>
            <h2 className="product-details__title">{name}</h2>
            <div className="product-details__swiper">
              <div className="product-details__swiper--big-pict swiper-pict">
                <img
                  src={selectedImage}
                  className="swiper-pict__large-image"
                  alt={name}
                />
              </div>
              <Swiper
                spaceBetween={0}
                slidesPerView={5}
                className="product-details__swiper--wrapper-box"
                wrapperClass="product-details__swiper--wrapper"
                breakpoints={{
                  640: {
                    slidesPerView: 1,
                  },
                }}
              >
                {images.map((image, index) => (
                  <SwiperSlide
                    key={index}
                    className="product-details__swiper--img"
                  >
                    <button
                      type="button"
                      className="thumbnail-button"
                      aria-label={`Show photo ${index + 1}`}
                      aria-pressed={image === selectedImage}
                      onClick={() => setSelectedImage(image)}
                    >
                      <img src={image} alt="" className="thumbnail-picture" />
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="product-details__product-param">
              <div className="product-details__colors">
                <div className="product-details__colors--box colors-box">
                  <p className="colors-box__title">Available colors</p>
                </div>
                <div className="product-details__colors--cont colors-cont">
                  {colorsAvailable.map(color => (
                    <Link
                      key={color}
                      to={getVariantLink(capacity, color)}
                      replace
                      title={color}
                      aria-label={`Colour: ${color}`}
                      aria-current={color === currentColor || undefined}
                      className={classNames('colors-cont__color', {
                        selected: color === currentColor,
                      })}
                    >
                      <span
                        className="colors-cont__color--in"
                        style={{ backgroundColor: getColorHex(color) }}
                      ></span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="product-details__capacity">
                <p className="product-details__capacity--title">
                  Select capacity
                </p>
                <div className="product-details__capacity--box capacity-box">
                  {capacityAvailable.map(cap => (
                    <Link
                      key={cap}
                      to={getVariantLink(cap, currentColor)}
                      replace
                      aria-current={cap === capacity || undefined}
                      className={classNames('capacity-box__mem', {
                        'cap-selected': cap === capacity,
                      })}
                    >
                      {cap}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="product-details__price">
                <p className="product-details__price--disc">{`$${priceDiscount}`}</p>
                <p className="product-details__price--regular">{`$${priceRegular}`}</p>
              </div>
              <div className="product-details__buttons">
                <button
                  type="button"
                  className={classNames('product-details__buttons--add', {
                    'added-to-cart': isActive,
                  })}
                  onClick={addToCart}
                >
                  {!isActive ? 'Add to cart' : 'Added to cart'}
                </button>
                <button
                  className={classNames('product-details__buttons--heart', {
                    'added-to-fav': isAdded,
                  })}
                  onClick={addToFav}
                  type="button"
                  aria-label={
                    isAdded ? 'Remove from favourites' : 'Add to favourites'
                  }
                >
                  <svg
                    className={classNames('icon icon-heart', {
                      'icon-heart-red': isAdded,
                    })}
                  >
                    <use href="img/icons.svg#icon-favourites-filled"></use>
                  </svg>
                </button>
              </div>
              <ul className="product-details__tech">
                {techSpecs.slice(0, 4).map(([label, value]) => (
                  <li
                    key={label}
                    className="product-details__tech--item tech-item"
                  >
                    <p className="tech-item__name">{label}</p>
                    <p className="tech-item__param">{value}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="product-details__description">
              <h3 className="product-details__description--title">About</h3>
              {description.map((section, index) => (
                <div
                  key={index}
                  className="product-details__description--sect descr-sect"
                >
                  <p className="descr-sect__subtitle">{section.title}</p>
                  {section.text.map((paragraph, pIndex) => (
                    <p className="descr-sect__text" key={pIndex}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <div className="product-details__tech-specs">
              <h3 className="product-details__tech-specs--title">Tech specs</h3>
              <ul className="product-details__tech-specs--list">
                {techSpecs.map(([label, value]) => (
                  <li key={label} className="tech-specs-item">
                    <p className="tech-specs-item__name">{label}</p>
                    <p className="tech-specs-item__param">{value}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="product-details__recomm recommended">
              <SuggestedProducts />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
