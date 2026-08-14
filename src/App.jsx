import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 4;
//1
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        const data = await response.json();

        setProducts(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  //2
  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");

    return products.filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  //3
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

 //4
  const currentProducts = useMemo(() => {
    console.log("Calculating current page products...");

    const startIndex =
      (currentPage - 1) * productsPerPage;

    const endIndex =
      startIndex + productsPerPage;

    return filteredProducts.slice(
      startIndex,
      endIndex
    );
  }, [filteredProducts, currentPage]);

  // --------------------------------
  // 5. Search Handler
  // --------------------------------
  const handleSearch = useCallback((event) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  }, []);

 //6 
  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

 //7
  if (loading) {
    return (
      <div className="container text-center mt-5">
        <h2>Loading Products...</h2>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <h1 className="text-center mb-4">
        FakeStore Products
      </h1>

      {/* Search */}

      <div className="row mb-4">

        <div className="col-md-6 mx-auto">

          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={handleSearch}
          />

        </div>

      </div>

      {/* Products */}

      <div className="row g-4">

        {currentProducts.length === 0 ? (

          <div className="col-12 text-center">
            <h3>No Products Found</h3>
          </div>

        ) : (

          currentProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))

        )}

      </div>

      {/* Pagination */}

      <nav className="mt-5">

        <ul className="pagination justify-content-center">

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (

            <li
              key={page}
              className={`page-item ${
                currentPage === page
                  ? "active"
                  : ""
              }`}
            >

              <button
                className="page-link"
                onClick={() =>
                  handlePageChange(page)
                }
              >
                {page}
              </button>

            </li>

          ))}

        </ul>

      </nav>

    </div>
  );
}


//card

const ProductCard = memo(function ProductCard({
  product
}) {

  console.log("Rendering:", product.title);

  return (

    <div className="col-md-6 col-lg-3">

      <div className="card h-100 shadow-sm">

        <img
          src={product.image}
          className="card-img-top p-3"
          alt={product.title}
          style={{
            height: "220px",
            objectFit: "contain"
          }}
        />

        <div className="card-body d-flex flex-column">

          <h5 className="card-title">
            {product.title}
          </h5>

          <p className="card-text text-muted">
            {product.description.slice(0, 80)}...
          </p>

          <h5 className="mt-auto">
            ${product.price}
          </h5>

          <button className="btn btn-dark mt-2">
            Add to Cart
          </button>

        </div>

      </div>

    </div>

  );
});

export default App;