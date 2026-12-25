import React from 'react';
import { getNumbers } from '../../utils/heplerFunctions';
import './PaginationProduct.scss';
import { Link, useNavigate } from 'react-router-dom';
import classNames from 'classnames';

type Props = {
  total: number;
  perPage: number;
  currentPage: number;
  getPageLink: (page: number) => string;
};

export const PaginationProduct: React.FC<Props> = ({
  total,
  perPage,
  currentPage,
  getPageLink,
}) => {
  const navigate = useNavigate();
  const numOfPages = Math.ceil(total / perPage);

  return (
    <>
      <button
        type="button"
        className="pagination--btn-prev"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => navigate(getPageLink(currentPage - 1))}
      >
        <svg className="icon icon-nav">
          <use href="img/icons.svg#icon-arrow-left"></use>
        </svg>
      </button>
      {getNumbers(1, numOfPages).map(num => (
        <Link
          className={classNames('pagination__number', {
            'is-active-page': num === currentPage,
          })}
          aria-current={num === currentPage ? 'page' : undefined}
          to={getPageLink(num)}
          key={num}
        >
          {num}
        </Link>
      ))}
      <button
        type="button"
        className="pagination--btn-next"
        aria-label="Next page"
        disabled={currentPage === numOfPages}
        onClick={() => navigate(getPageLink(currentPage + 1))}
      >
        <svg className="icon icon-nav">
          <use href="img/icons.svg#icon-arrow-right"></use>
        </svg>
      </button>
    </>
  );
};
