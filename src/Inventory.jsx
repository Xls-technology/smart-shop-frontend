import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  AlertTriangle,
  X,
} from "lucide-react";

const STORAGE_KEY = "smartshop_inventory_products";
const SHOP_KEY = "smartshop_registered_shops";

const starterProducts = [
  {
    id: 1,
    name: "Rice Basmati",
    sku: "SKU-1001",
    category: "Grocery",
    price: 120,
    stock: 50,
    shopId: "",
    shopName: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Cooking Oil",
    sku: "SKU-1002",
    category: "Grocery",
    price: 180,
    stock: 8,
    shopId: "",
    shopName: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Cotton T-Shirt",
    sku: "SKU-1003",
    category: "Fashion",
    price: 499,
    stock: 25,
    shopId: "",
    shopName: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    name: "Wireless Headphones",
    sku: "SKU-1004",
    category: "Electronics",
    price: 1499,
    stock: 5,
    shopId: "",
    shopName: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: 5,
    name: "Notebook",
    sku: "SKU-1005",
    category: "Stationery",
    price: 60,
    stock: 100,
    shopId: "",
    shopName: "",
    createdAt: new Date().toISOString(),
  },
];

const emptyForm = {
  name: "",
  sku: "",
  category: "Grocery",
  price: "",
  stock: "",
  shopId: "",
};

function readArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function getShopId(shop) {
  return shop?.id ?? shop?._id ?? shop?.shopId ?? "";
}

function getShopName(shop) {
  return (
    shop?.name ||
    shop?.shopName ||
    shop?.shop_name ||
    shop?.businessName ||
    shop?.business_name ||
    ""
  );
}

function loadProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved === null) return starterProducts;

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : starterProducts;
  } catch {
    return starterProducts;
  }
}

export default function Inventory() {
  const [products, setProducts] = useState(loadProducts);
  const [shops, setShops] = useState(() => readArray(SHOP_KEY));
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    window.dispatchEvent(new Event("smartshop-inventory-updated"));
  }, [products]);

  useEffect(() => {
    const refreshShops = () => setShops(readArray(SHOP_KEY));

    window.addEventListener("storage", refreshShops);
    window.addEventListener("smartshop-shops-updated", refreshShops);

    return () => {
      window.removeEventListener("storage", refreshShops);
      window.removeEventListener("smartshop-shops-updated", refreshShops);
    };
  }, []);

  const categories = useMemo(
    () => [
      "All",
      ...new Set(
        products.map((product) => product.category).filter(Boolean)
      ),
    ],
    [products]
  );

  // Search all products by product name, SKU, category and shop name.
  const filteredProducts = useMemo(() => {
    const term = search.toLowerCase().trim();

    return products.filter((product) => {
      const shopName = product.shopName || "";

      const matchesSearch = [
        product.name,
        product.sku,
        product.category,
        shopName,
      ].some((value) =>
        String(value || "").toLowerCase().includes(term)
      );

      const matchesCategory =
        categoryFilter === "All" ||
        product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  // Latest products first. Without search, show only 5.
  // When searching or filtering, show all matching products.
  const displayedProducts = useMemo(() => {
    const getCreatedTime = (product) => {
      const value = product.createdAt || product.dateAdded;
      const time = value ? new Date(value).getTime() : 0;

      return Number.isFinite(time) ? time : 0;
    };

    const newestFirst = [...filteredProducts].sort(
      (a, b) => getCreatedTime(b) - getCreatedTime(a)
    );

    if (search.trim() || categoryFilter !== "All") {
      return newestFirst;
    }

    return newestFirst.slice(0, 5);
  }, [filteredProducts, search, categoryFilter]);

  // Counts include every product, not just the five displayed.
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock || 0),
    0
  );

  const lowStock = products.filter(
    (product) => Number(product.stock || 0) <= 10
  ).length;

  const openAddModal = () => {
    if (shops.length === 0) {
      alert("Please register a shop first in Shop Management.");
      return;
    }

    setEditingId(null);

    setForm({
      ...emptyForm,
      shopId: String(getShopId(shops[0])),
    });

    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id ?? product._id);

    setForm({
      name: product.name || "",
      sku: product.sku || "",
      category: product.category || "Grocery",
      price: String(product.price ?? ""),
      stock: String(product.stock ?? ""),
      shopId: String(
        product.shopId ??
          product.shop_id ??
          product.shop?.id ??
          product.shop?._id ??
          ""
      ),
    });

    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (shops.length === 0) {
      alert("Please register a shop first.");
      return;
    }

    if (
      !form.name.trim() ||
      !form.sku.trim() ||
      form.price === "" ||
      form.stock === "" ||
      !form.shopId
    ) {
      alert("Please fill all product details and select a shop.");
      return;
    }

    if (
      !Number.isFinite(Number(form.price)) ||
      !Number.isFinite(Number(form.stock)) ||
      Number(form.price) < 0 ||
      Number(form.stock) < 0
    ) {
      alert("Please enter valid price and stock values.");
      return;
    }

    const selectedShop = shops.find(
      (shop) => String(getShopId(shop)) === String(form.shopId)
    );

    if (!selectedShop) {
      alert("Selected shop was not found. Please select a valid shop.");
      return;
    }

    const existingProduct =
      editingId !== null
        ? products.find(
            (product) =>
              String(product.id ?? product._id) === String(editingId)
          )
        : null;

    const productData = {
      ...(existingProduct || {}),
      id: existingProduct?.id ?? editingId ?? Date.now(),
      name: form.name.trim(),
      sku: form.sku.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),

      // Save selected shop ID and shop name with product.
      shopId: getShopId(selectedShop),
      shopName: getShopName(selectedShop),

      createdAt:
        existingProduct?.createdAt ||
        existingProduct?.dateAdded ||
        new Date().toISOString(),

      updatedAt: new Date().toISOString(),
    };

    if (editingId !== null) {
      setProducts((previous) =>
        previous.map((product) =>
          String(product.id ?? product._id) === String(editingId)
            ? productData
            : product
        )
      );
    } else {
      // New products are added at the beginning.
      setProducts((previous) => [productData, ...previous]);
    }

    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    setProducts((previous) =>
      previous.filter(
        (product) =>
          String(product.id ?? product._id) !== String(id)
      )
    );
  };

  return (
    <div className="w-full min-w-0">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Inventory
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage your products and stock
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
        >
          <Plus size={19} />
          Add Product
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Products</p>

              <h3 className="mt-2 text-2xl font-bold text-gray-800">
                {totalProducts}
              </h3>
            </div>

            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <Package size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Stock</p>

              <h3 className="mt-2 text-2xl font-bold text-gray-800">
                {totalStock}
              </h3>
            </div>

            <div className="rounded-xl bg-green-100 p-3 text-green-600">
              <Package size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Low Stock Products
              </p>

              <h3 className="mt-2 text-2xl font-bold text-gray-800">
                {lowStock}
              </h3>
            </div>

            <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
              <AlertTriangle size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-gray-800">
              Product List
            </h3>

            <p className="text-sm text-gray-500">
              View and manage all your products
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {/* Search */}
            <div className="relative w-full sm:w-60">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search product, shop or SKU..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">
                  Product Name
                </th>

                <th className="px-5 py-4 font-semibold">
                  Shop Name
                </th>

                <th className="px-5 py-4 font-semibold">
                  SKU
                </th>

                <th className="px-5 py-4 font-semibold">
                  Category
                </th>

                <th className="px-5 py-4 font-semibold">
                  Price
                </th>

                <th className="px-5 py-4 font-semibold">
                  Stock
                </th>

                <th className="px-5 py-4 text-center font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {displayedProducts.map((product) => (
                <tr
                  key={product.id ?? product._id}
                  className="hover:bg-gray-50"
                >
                  <td className="px-5 py-4 font-medium text-gray-800">
                    {product.name}
                  </td>

                  <td className="px-5 py-4 font-medium text-blue-700">
                    {product.shopName || "Shop not assigned"}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {product.sku}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {product.category}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        Number(product.stock) <= 10
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                        title="Edit product"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleDelete(product.id ?? product._id)
                        }
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        title="Delete product"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {displayedProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
          Showing {displayedProducts.length} of{" "}
          {filteredProducts.length} matching products

          {!search.trim() && categoryFilter === "All" && (
            <span> (Latest 5 products)</span>
          )}
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  {editingId !== null
                    ? "Edit Product"
                    : "Add New Product"}
                </h3>

                <p className="text-sm text-gray-500">
                  Enter product information below
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              {/* Select Shop */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Select Shop *
                </label>

                <select
                  name="shopId"
                  value={form.shopId}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="">Select a shop</option>

                  {shops.map((shop, index) => (
                    <option
                      key={getShopId(shop) || index}
                      value={String(getShopId(shop))}
                    >
                      {getShopName(shop) || "Unnamed Shop"}
                    </option>
                  ))}
                </select>

                {shops.length === 0 && (
                  <p className="mt-1 text-xs text-red-600">
                    Register a shop in Shop Management first.
                  </p>
                )}
              </div>

              {/* Product Name */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* SKU */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  SKU
                </label>

                <input
                  type="text"
                  name="sku"
                  value={form.sku}
                  onChange={handleChange}
                  placeholder="Enter SKU"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="Grocery">Grocery</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Stationery">Stationery</option>
                  <option value="Home & Kitchen">
                    Home & Kitchen
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Price and Stock */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Price (₹)
                  </label>

                  <input
                    type="number"
                    name="price"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Stock Quantity
                  </label>

                  <input
                    type="number"
                    name="stock"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={handleChange}
                    placeholder="Enter stock"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  {editingId !== null
                    ? "Update Product"
                    : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}