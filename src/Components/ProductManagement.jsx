import React, { useEffect, useMemo, useRef, useState } from "react";

import {
  Package,
  FolderTree,
  Layers,
  Tag,
  Ruler,
  SlidersHorizontal,
  ChevronDown,
  Check,
  Search,
  Plus,
  X,
} from "lucide-react";
import "./ProductManagement.css";

const NAV_TABS = [
  { id: "product", label: "Product", icon: Package },
  { id: "category", label: "Category", icon: FolderTree },
  { id: "subcategory", label: "Subcategory", icon: Layers },
  { id: "brand", label: "Brand", icon: Tag },
  { id: "unit", label: "Unit", icon: Ruler },
  { id: "variants", label: "Variants", icon: SlidersHorizontal },
];

const INITIAL_CATEGORIES = [];
const INITIAL_SUBCATEGORIES = [];


const BRAND_OPTIONS = [
  "SmartTech",
  "FreshBasket",
  "UrbanWear",
  "HomeEase",
  "PureCare",
];

const INITIAL_PRODUCTS = [
  {
    id: "PRD-101",
    name: "Wireless Barcode Scanner",
    category: "Electronics",
    subcategory: "POS Hardware",
    brand: "SmartTech",
    unit: "Piece",
    variants: "Black, USB-C",
    stock: 42,
    price: "₹3,499",
    status: "Active",
  },
  {
    id: "PRD-102",
    name: "Organic Basmati Rice",
    category: "Groceries",
    subcategory: "Grains",
    brand: "FreshBasket",
    unit: "Kg",
    variants: "5kg, 10kg",
    stock: 128,
    price: "₹890",
    status: "Active",
  },
  {
    id: "PRD-103",
    name: "Cotton Crew T-Shirt",
    category: "Apparel",
    subcategory: "Menswear",
    brand: "UrbanWear",
    unit: "Piece",
    variants: "S, M, L, XL",
    stock: 19,
    price: "₹599",
    status: "Low Stock",
  },
  {
    id: "PRD-104",
    name: "Stainless Steel Kettle",
    category: "Home & Kitchen",
    subcategory: "Appliances",
    brand: "HomeEase",
    unit: "Piece",
    variants: "1.5L, 2.0L",
    stock: 54,
    price: "₹1,299",
    status: "Active",
  },
  {
    id: "PRD-105",
    name: "Herbal Face Wash",
    category: "Personal Care",
    subcategory: "Skincare",
    brand: "PureCare",
    unit: "Bottle",
    variants: "100ml, 200ml",
    stock: 0,
    price: "₹249",
    status: "Out of Stock",
  },
];

const CATEGORIES_DATA = [
  { id: "CAT-01", name: "Electronics", subcategories: 6, products: 48, status: "Active" },
  { id: "CAT-02", name: "Groceries", subcategories: 12, products: 210, status: "Active" },
  { id: "CAT-03", name: "Apparel", subcategories: 8, products: 95, status: "Active" },
  { id: "CAT-04", name: "Home & Kitchen", subcategories: 7, products: 64, status: "Active" },
  { id: "CAT-05", name: "Personal Care", subcategories: 5, products: 72, status: "Active" },
];

const SUBCATEGORIES_DATA = [
  { id: "SUB-01", name: "POS Hardware", category: "Electronics", brand: "SmartTech", items: 14 },
  { id: "SUB-02", name: "Grains", category: "Groceries", brand: "FreshBasket", items: 52 },
  { id: "SUB-03", name: "Menswear", category: "Apparel", brand: "UrbanWear", items: 38 },
  { id: "SUB-04", name: "Appliances", category: "Home & Kitchen", brand: "HomeEase", items: 27 },
  { id: "SUB-05", name: "Skincare", category: "Personal Care", brand: "PureCare", items: 31 },
];

const BRANDS_DATA = [
  { id: "BRD-01", name: "SmartTech", category: "Electronics", products: 24, origin: "India" },
  { id: "BRD-02", name: "FreshBasket", category: "Groceries", products: 110, origin: "India" },
  { id: "BRD-03", name: "UrbanWear", category: "Apparel", products: 62, origin: "India" },
  { id: "BRD-04", name: "HomeEase", category: "Home & Kitchen", products: 41, origin: "India" },
  { id: "BRD-05", name: "PureCare", category: "Personal Care", products: 35, origin: "India" },
];

const UNITS_DATA = [
  { id: "UNT-01", name: "Piece", shortCode: "pcs", precision: "0", category: "Electronics", brand: "SmartTech" },
  { id: "UNT-02", name: "Kilogram", shortCode: "kg", precision: "2", category: "Groceries", brand: "FreshBasket" },
  { id: "UNT-03", name: "Bottle", shortCode: "btl", precision: "0", category: "Personal Care", brand: "PureCare" },
  { id: "UNT-04", name: "Box", shortCode: "box", precision: "0", category: "Home & Kitchen", brand: "HomeEase" },
];

const VARIANTS_DATA = [
  { id: "VAR-01", attribute: "Size", values: "S, M, L, XL", category: "Apparel", brand: "UrbanWear" },
  { id: "VAR-02", attribute: "Capacity", values: "1.5L, 2.0L", category: "Home & Kitchen", brand: "HomeEase" },
  { id: "VAR-03", attribute: "Pack Weight", values: "5kg, 10kg", category: "Groceries", brand: "FreshBasket" },
  { id: "VAR-04", attribute: "Connectivity", values: "USB-C, Wireless", category: "Electronics", brand: "SmartTech" },
];

function MultiSelectDropdown({
  label,
  options,
  selected,
  onToggle,
  onClear,
  isOpen,
  onOpenToggle,
  dropdownRef,
}) {
  const buttonText =
    selected.length === 0
      ? label
      : selected.length === 1
      ? `${label}: ${selected[0]}`
      : `${label} (${selected.length})`;

  return (
    <div className="pm-multiselect" ref={dropdownRef}>
      <button
        type="button"
        onClick={onOpenToggle}
        aria-expanded={isOpen}
        className={`pm-multiselect-btn ${selected.length > 0 ? "has-selection" : ""}`}
      >
        <span>{buttonText}</span>
        <ChevronDown size={14} className={isOpen ? "rotated" : ""} />
      </button>

      {isOpen && (
        <div className="pm-multiselect-menu" role="listbox" aria-label={label}>
          <div className="pm-multiselect-header">
            <span>Select {label}</span>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="pm-multiselect-clear"
              >
                Clear
              </button>
            )}
          </div>

          <div className="pm-multiselect-list">
            {options.map((option) => {
              const checked = selected.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={checked}
                  onClick={() => onToggle(option)}
                  className={`pm-multiselect-option ${checked ? "is-checked" : ""}`}
                >
                  <span className={`pm-checkbox ${checked ? "is-checked" : ""}`}>
                    {checked && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductManagement({ initialTab = "product" }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [subcategories, setSubcategories] = useState(INITIAL_SUBCATEGORIES);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!isAddModalOpen) return;
    document.querySelectorAll(".pm-modal-form label").forEach((label) => {
      if (label.querySelector(".pm-req-star")) return;
      const text = label.textContent || "";
      if (!text.trim().endsWith("*")) return;
      const lastNode = label.lastChild;
      if (lastNode && lastNode.nodeType === Node.TEXT_NODE) {
        const idx = lastNode.textContent.lastIndexOf("*");
        if (idx !== -1) {
          lastNode.textContent = lastNode.textContent.slice(0, idx);
          const span = document.createElement("span");
          span.className = "pm-req-star";
          span.textContent = "*";
          label.appendChild(span);
        }
      }
    });
  }, [isAddModalOpen, activeTab]);

  const [productForm, setProductForm] = useState({
    id: "",
    name: "",
    category: "",
    subcategory: "",
    brand: BRAND_OPTIONS[0],
    unit: "Piece",
    variants: "",
    stock: "",
    price: "",
    status: "Active",
  });
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    shortName: "",
    status: "Active",
  });
  const [subcategoryForm, setSubcategoryForm] = useState({
    category: "",
    name: "",
    brand: BRAND_OPTIONS[0],
    items: "0",
  });
    const [brands, setBrands] = useState(BRANDS_DATA);
  const [brandForm, setBrandForm] = useState({
    name: "",
    code: "",
    logo: null,
    logoPreview: "",
    description: "",
    category: "",
    manufacturer: "",
    website: "",
    contactPerson: "",
    contactNumber: "",
    email: "",
    status: "Active",
  });


  const categoryOptions = useMemo(
    () => Array.from(new Set(categories.map((c) => c.name).filter(Boolean))),
    [categories]
  );

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);



  const categoryRef = useRef(null);
  const brandRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const clickedCategory = categoryRef.current?.contains(event.target);
      const clickedBrand = brandRef.current?.contains(event.target);
      if (!clickedCategory && !clickedBrand) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const toggleSelection = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const matchesFilters = (category, brand, textParts = []) => {
    const categoryMatch =
      selectedCategories.length === 0 || selectedCategories.includes(category);
    const brandMatch =
      selectedBrands.length === 0 || selectedBrands.includes(brand);
    const query = searchQuery.trim().toLowerCase();
    const searchMatch =
      !query ||
      [category, brand, ...textParts].some((part) =>
        String(part).toLowerCase().includes(query)
      );
    return categoryMatch && brandMatch && searchMatch;
  };
const filteredProducts = useMemo(
    () =>
      products.filter((row) =>
        matchesFilters(row.category, row.brand, [row.id, row.name, row.subcategory])
      ),
    [products, selectedCategories, selectedBrands, searchQuery]
  );


    const filteredCategories = useMemo(
    () =>
      categories.filter((row) => {
        const catOk =
          selectedCategories.length === 0 || selectedCategories.includes(row.name);
        const q = searchQuery.trim().toLowerCase();
        const searchOk =
          !q ||
          row.name.toLowerCase().includes(q) ||
          String(row.shortName || "").toLowerCase().includes(q);
        return catOk && searchOk;
      }),
    [categories, selectedCategories, searchQuery]
  );

  const filteredSubcategories = useMemo(
    () =>
      subcategories.filter((row) =>
        matchesFilters(row.category, row.brand, [row.id, row.name])
      ),
    [subcategories, selectedCategories, selectedBrands, searchQuery]
  );


    const filteredBrands = useMemo(
    () =>
      brands.filter((row) => {
        const brandOk =
          selectedBrands.length === 0 || selectedBrands.includes(row.name);
        const catOk =
          selectedCategories.length === 0 ||
          selectedCategories.includes(row.category);
        const q = searchQuery.trim().toLowerCase();
        const searchOk =
          !q ||
          row.name.toLowerCase().includes(q) ||
          String(row.code || "").toLowerCase().includes(q);
        return brandOk && catOk && searchOk;
      }),
    [brands, selectedCategories, selectedBrands, searchQuery]
  );


  const filteredUnits = useMemo(
    () =>
      UNITS_DATA.filter((row) =>
        matchesFilters(row.category, row.brand, [row.id, row.name, row.shortCode])
      ),
    [selectedCategories, selectedBrands, searchQuery]
  );

  const filteredVariants = useMemo(
    () =>
      VARIANTS_DATA.filter((row) =>
        matchesFilters(row.category, row.brand, [row.id, row.attribute, row.values])
      ),
    [selectedCategories, selectedBrands, searchQuery]
  );

  const hasActiveFilters =
    selectedCategories.length > 0 || selectedBrands.length > 0 || searchQuery.trim() !== "";
const clearAllFilters = () => {
  setSelectedCategories([]);
  setSelectedBrands([]);
  setSearchQuery("");
};

    const openAddModal = () => {
    setFormError("");
    if (activeTab === "product") {
      setProductForm({
        id: `PRD-${101 + products.length}`,
        name: "",
        category: categoryOptions[0] || "",
        subcategory: "",
        brand: BRAND_OPTIONS[0],
        unit: "Piece",
        variants: "",
        stock: "",
        price: "",
        status: "Active",
      });
        } else if (activeTab === "category") {
      setCategoryForm({ name: "", shortName: "", status: "Active" });
    } else if (activeTab === "subcategory") {
      setSubcategoryForm({
        category: categoryOptions[0] || "",
        name: "",
        brand: BRAND_OPTIONS[0],
        items: "0",
      });
    } else if (activeTab === "brand") {
      setBrandForm({
        name: "",
        code: "",
        logo: null,
        logoPreview: "",
        description: "",
        category: categoryOptions[0] || "",
        manufacturer: "",
        website: "",
        contactPerson: "",
        contactNumber: "",
        email: "",
        status: "Active",
      });
    }

    setIsAddModalOpen(true);
  };


   const closeAddModal = () => {
    setIsAddModalOpen(false);
    setFormError("");
  };


  const handleProductChange = (e) => {
    const { name, value } = e.target;
    setProductForm((prev) => ({ ...prev, [name]: value }));
  };

    const handleAddProductSubmit = (e) => {
    e.preventDefault();

    if (activeTab === "category") {
      if (!categoryForm.name.trim()) {
        setFormError("Category Name is required.");
        return;
      }
      setCategories((prev) => [
        {
          id: `CAT-${String(prev.length + 1).padStart(2, "0")}`,
          name: categoryForm.name.trim(),
          shortName:
            categoryForm.shortName.trim() ||
            categoryForm.name.trim().slice(0, 3).toLowerCase(),
          subcategories: 0,
          products: 0,
          status: categoryForm.status,
        },
        ...prev,
      ]);
      closeAddModal();
      return;
    }

    if (activeTab === "subcategory") {
      if (!subcategoryForm.category.trim() || !subcategoryForm.name.trim()) {
        setFormError("Parent Category and Subcategory Name are required.");
        return;
      }
            setSubcategories((prev) => [
        {
          id: `SUB-${String(prev.length + 1).padStart(2, "0")}`,
          name: subcategoryForm.name.trim(),
          category: subcategoryForm.category.trim(),
          brand: subcategoryForm.brand,
          items: Number(subcategoryForm.items || 0),
        },
        ...prev,
      ]);
      closeAddModal();
      return;
    }

        if (activeTab === "brand") {
      const name = brandForm.name.trim();
      const code = brandForm.code.trim();
      const category = brandForm.category.trim();
      const status = brandForm.status.trim();

      if (!name || !code || !category || !status) {
        setFormError(
          "Brand Name, Brand Code, Brand Category, and Status are required."
        );
        return;
      }

      const duplicateCode = brands.some(
        (b) => String(b.code || b.id || "").toLowerCase() === code.toLowerCase()
      );
      if (duplicateCode) {
        setFormError("A brand with this Brand Code already exists.");
        return;
      }

      const email = brandForm.email.trim();
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFormError("Please enter a valid email address.");
        return;
      }

      const website = brandForm.website.trim();
      if (website) {
        try {
          const parsed = new URL(website);
          if (!["http:", "https:"].includes(parsed.protocol)) {
            setFormError("Website URL must start with http:// or https://.");
            return;
          }
        } catch {
          setFormError("Please enter a valid Website URL.");
          return;
        }
      }

      setBrands((prev) => [

        {
          id: brandForm.code.trim(),
          name: brandForm.name.trim(),
          code: brandForm.code.trim(),
          logoPreview: brandForm.logoPreview,
          description: brandForm.description.trim(),
          category: brandForm.category.trim(),
          manufacturer: brandForm.manufacturer.trim(),
          website: brandForm.website.trim(),
          contactPerson: brandForm.contactPerson.trim(),
          contactNumber: brandForm.contactNumber.trim(),
          email: brandForm.email.trim(),
          products: 0,
          origin: brandForm.manufacturer.trim() || "-",
          status: brandForm.status,
        },
        ...prev,
      ]);
      closeAddModal();
      return;
    }

    if (!productForm.id.trim() || !productForm.name.trim() || !productForm.price.trim()) {

      setFormError("SKU, Product Name, and Price are required.");
      return;
    }

    const numericStock = Number(productForm.stock || 0);
    const formattedPrice = productForm.price.trim().startsWith("₹")
      ? productForm.price.trim()
      : `₹${productForm.price.trim()}`;

    const newProduct = {
      id: productForm.id.trim(),
      name: productForm.name.trim(),
      category: productForm.category || "-",
      subcategory: productForm.subcategory.trim() || "-",
      brand: productForm.brand,
      unit: productForm.unit.trim() || "Piece",
      variants: productForm.variants.trim() || "-",
      stock: Number.isNaN(numericStock) ? 0 : numericStock,
      price: formattedPrice,
      status: productForm.status,
    };

    setProducts((prev) => [newProduct, ...prev]);
    closeAddModal();
  };


  return (
    <div className="pm-page">
      {/* Top Title Header (matches Payment Management header style) */}
      <div className="pm-header">
        <div>
          <h1 className="pm-title">Product Management</h1>
          <p className="pm-subtitle">
            Manage products, categories, subcategories, brands, units, and variants.
          </p>
        </div>

        
      </div>

      {/* Navbar Box: Left tabs + Right multi-select Category & Brand filters */}
      <nav className="pm-navbar-box" aria-label="Product Management Navigation">
        <div className="pm-tabs">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
                                                        <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pm-tab-btn ${isActive ? "is-active" : ""}`}
              >



                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="pm-filters">
                    <MultiSelectDropdown
            label="Category"
            options={categoryOptions}

            selected={selectedCategories}
            onToggle={(val) => toggleSelection(setSelectedCategories, val)}
            onClear={() => setSelectedCategories([])}
            isOpen={openDropdown === "category"}
            onOpenToggle={() =>
              setOpenDropdown((prev) => (prev === "category" ? null : "category"))
            }
            dropdownRef={categoryRef}
          />

          <MultiSelectDropdown
            label="Brand"
            options={BRAND_OPTIONS}
            selected={selectedBrands}
            onToggle={(val) => toggleSelection(setSelectedBrands, val)}
            onClear={() => setSelectedBrands([])}
            isOpen={openDropdown === "brand"}
            onOpenToggle={() =>
              setOpenDropdown((prev) => (prev === "brand" ? null : "brand"))
            }
            dropdownRef={brandRef}
          />
        </div>
      </nav>

      {/* Active Filter Chips + Search Bar */}
      <div className="pm-toolbar">
        <div className="pm-chips">
          {selectedCategories.map((cat) => (
            <span key={`cat-${cat}`} className="pm-chip pm-chip--category">
              Category: {cat}
              <button
                type="button"
                aria-label={`Remove ${cat}`}
                onClick={() => toggleSelection(setSelectedCategories, cat)}
              >
                <X size={12} />
              </button>
            </span>
          ))}

          {selectedBrands.map((brand) => (
            <span key={`brand-${brand}`} className="pm-chip pm-chip--brand">
              Brand: {brand}
              <button
                type="button"
                aria-label={`Remove ${brand}`}
                onClick={() => toggleSelection(setSelectedBrands, brand)}
              >
                <X size={12} />
              </button>
            </span>
          ))}

          {hasActiveFilters && (
            <button type="button" onClick={clearAllFilters} className="pm-reset-link">
              Reset filters
            </button>
          )}
          
        </div>
        

       <div className="pm-toolbar-right">
          <button
            type="button"
            className="pm-primary-btn"
            onClick={openAddModal}
          >
            <Plus size={16} />
            <span>Add {NAV_TABS.find((t) => t.id === activeTab)?.label}</span>
          </button>

          <div className="pm-search-box">
            <Search size={15} className="pm-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab}...`}
              className="pm-search-input"
            />
          </div>
        </div>
        
        
        
      </div>

      {/* Section Content Table */}
      <div className="pm-card">
        {activeTab === "product" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Subcategory</th>
                  <th>Brand</th>
                  <th>Unit</th>
                  <th>Variants</th>
                  <th>Stock</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="pm-empty">
                      No products match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td>{row.category}</td>
                      <td>{row.subcategory}</td>
                      <td>{row.brand}</td>
                      <td>{row.unit}</td>
                      <td>{row.variants}</td>
                      <td>{row.stock}</td>
                      <td className="pm-strong">{row.price}</td>
                      <td>
                        <span
                          className={`pm-status ${
                            row.status === "Active"
                              ? "is-active"
                              : row.status === "Low Stock"
                              ? "is-warning"
                              : "is-danger"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "category" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category</th>
                  <th>Subcategories</th>
                  <th>Products</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.length === 0 ? (
                  <tr>
                                        <td colSpan={5} className="pm-empty">
                      {categories.length === 0
                        ? 'No categories yet. Click "Add Category" to create one.'
                        : "No categories match the selected filters."}
                    </td>

                  </tr>
                ) : (
                  filteredCategories.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td>{row.subcategories}</td>
                      <td>{row.products}</td>
                      <td>
                        <span className="pm-status is-active">{row.status}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "subcategory" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Subcategory</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Items</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubcategories.length === 0 ? (
                  <tr>
                                        <td colSpan={5} className="pm-empty">
                      {subcategories.length === 0
                        ? 'No subcategories yet. Click "Add Subcategory" to create one.'
                        : "No subcategories match the selected filters."}
                    </td>

                  </tr>
                ) : (
                  filteredSubcategories.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td>{row.category}</td>
                      <td>{row.brand}</td>
                      <td>{row.items}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "brand" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Brand</th>
                  <th>Primary Category</th>
                  <th>Products</th>
                  <th>Origin</th>
                </tr>
              </thead>
              <tbody>
                {filteredBrands.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="pm-empty">
                      No brands match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredBrands.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td>{row.category}</td>
                      <td>{row.products}</td>
                      <td>{row.origin}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "unit" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Unit Name</th>
                  <th>Code</th>
                  <th>Decimals</th>
                  <th>Category</th>
                  <th>Brand</th>
                </tr>
              </thead>
              <tbody>
                {filteredUnits.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="pm-empty">
                      No units match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredUnits.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td className="pm-mono">{row.shortCode}</td>
                      <td>{row.precision}</td>
                      <td>{row.category}</td>
                      <td>{row.brand}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "variants" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Attribute</th>
                  <th>Values</th>
                  <th>Category</th>
                  <th>Brand</th>
                </tr>
              </thead>
              <tbody>
                {filteredVariants.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="pm-empty">
                      No variants match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredVariants.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.attribute}</td>
                      <td>{row.values}</td>
                      <td>{row.category}</td>
                      <td>{row.brand}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {isAddModalOpen && (
        <div className="pm-modal-overlay" onClick={closeAddModal}>
          <div
            className="pm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-product-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pm-modal-header">
              <button
                type="button"
                className="pm-modal-close"
                onClick={closeAddModal}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
              <div>
                
                                                <h2 id="add-product-title" className="pm-modal-title">
                  {activeTab === "category"
                    ? "Add New Category"
                    : activeTab === "subcategory"
                    ? "Add New Subcategory"
                    : activeTab === "brand"
                    ? "Add New Brand"
                    : "Add New Product"}
                </h2>
                <p className="pm-modal-subtitle">
                  {activeTab === "category"
                    ? "Create a category for products and subcategories."
                    : activeTab === "subcategory"
                    ? "Link a subcategory to a parent category."
                    : activeTab === "brand"
                    ? "Enter brand details and contact information."
                    : "Enter product details to add it to your inventory."}
                </p>

              </div>
              
            </div>

                        <form className="pm-modal-form" onSubmit={handleAddProductSubmit}>
              {formError && <div className="pm-form-error">{formError}</div>}

              {activeTab === "product" && (
                <div className="pm-form-grid">
                  <div className="pm-form-group">
                    <label htmlFor="pm-sku">SKU *</label>
                    <input
                      id="pm-sku"
                      name="id"
                      type="text"
                      placeholder="e.g. PRD-106"
                      value={productForm.id}
                      onChange={handleProductChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-name">Product Name *</label>
                    <input
                      id="pm-name"
                      name="name"
                      type="text"
                      placeholder="Enter product name"
                      value={productForm.name}
                      onChange={handleProductChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-category">Category</label>
                    <select
                      id="pm-category"
                      name="category"
                      value={productForm.category}
                      onChange={handleProductChange}
                    >
                      <option value="">
                        {categoryOptions.length === 0
                          ? "Add a category first"
                          : "Select category"}
                      </option>
                      {categoryOptions.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-subcategory">Subcategory</label>
                    <input
                      id="pm-subcategory"
                      name="subcategory"
                      type="text"
                      placeholder="e.g. Grains"
                      value={productForm.subcategory}
                      onChange={handleProductChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand">Brand</label>
                    <select
                      id="pm-brand"
                      name="brand"
                      value={productForm.brand}
                      onChange={handleProductChange}
                    >
                      {BRAND_OPTIONS.map((brand) => (
                        <option key={brand} value={brand}>
                          {brand}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-unit">Unit</label>
                    <input
                      id="pm-unit"
                      name="unit"
                      type="text"
                      placeholder="Piece, Kg, Bottle..."
                      value={productForm.unit}
                      onChange={handleProductChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-variants">Variants</label>
                    <input
                      id="pm-variants"
                      name="variants"
                      type="text"
                      placeholder="e.g. 5kg, 10kg or S, M, L"
                      value={productForm.variants}
                      onChange={handleProductChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-stock">Stock</label>
                    <input
                      id="pm-stock"
                      name="stock"
                      type="number"
                      min="0"
                      placeholder="0"
                      value={productForm.stock}
                      onChange={handleProductChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-price">Price (₹) *</label>
                    <input
                      id="pm-price"
                      name="price"
                      type="text"
                      placeholder="e.g. 499"
                      value={productForm.price}
                      onChange={handleProductChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-status">Status</label>
                    <select
                      id="pm-status"
                      name="status"
                      value={productForm.status}
                      onChange={handleProductChange}
                    >
                      <option value="Active">Active</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === "category" && (
                <div className="pm-form-grid">
                  <div className="pm-form-group">
                    <label htmlFor="pm-cat-name">Category Name *</label>
                    <input
                      id="pm-cat-name"
                      type="text"
                      placeholder="e.g. Beverages"
                      value={categoryForm.name}
                      onChange={(e) =>
                        setCategoryForm((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-cat-short">Short Name</label>
                    <input
                      id="pm-cat-short"
                      type="text"
                      placeholder="e.g. bev"
                      value={categoryForm.shortName}
                      onChange={(e) =>
                        setCategoryForm((p) => ({ ...p, shortName: e.target.value }))
                      }
                    />
                  </div>
                </div>
              )}

                            {activeTab === "subcategory" && (
                <div className="pm-form-grid">
                  <div className="pm-form-group">
                    <label htmlFor="pm-sub-cat">Parent Category *</label>
                    <select
                      id="pm-sub-cat"
                      value={subcategoryForm.category}
                      onChange={(e) =>
                        setSubcategoryForm((p) => ({ ...p, category: e.target.value }))
                      }
                    >
                      <option value="">
                        {categoryOptions.length === 0
                          ? "Add a category first"
                          : "Select category"}
                      </option>
                      {categoryOptions.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-sub-name">Subcategory Name *</label>
                    <input
                      id="pm-sub-name"
                      type="text"
                      placeholder="Enter subcategory name"
                      value={subcategoryForm.name}
                      onChange={(e) =>
                        setSubcategoryForm((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>
                </div>
              )}


                            {activeTab === "brand" && (
                <div className="pm-form-grid">
                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-name">Brand Name *</label>
                    <input
                      id="pm-brand-name"
                      type="text"
                      placeholder="Enter brand name"
                      value={brandForm.name}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-code">Brand Code *</label>
                    <input
                      id="pm-brand-code"
                      type="text"
                      placeholder="e.g. BRD-06"
                      value={brandForm.code}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, code: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-logo">Brand Logo</label>
                    <input
                      id="pm-brand-logo"
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setBrandForm((p) => ({
                          ...p,
                          logo: file,
                          logoPreview: file ? URL.createObjectURL(file) : "",
                        }));
                      }}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-category">Brand Category *</label>
                    <select
                      id="pm-brand-category"
                      value={brandForm.category}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, category: e.target.value }))
                      }
                    >
                      <option value="">
                        {categoryOptions.length === 0
                          ? "Add a category first"
                          : "Select category"}
                      </option>
                      {categoryOptions.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-desc">Brand Description</label>
                    <textarea
                      id="pm-brand-desc"
                      rows={2}
                      placeholder="Enter brand description"
                      value={brandForm.description}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, description: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-manufacturer">Manufacturer Name</label>
                    <input
                      id="pm-brand-manufacturer"
                      type="text"
                      placeholder="Enter manufacturer name"
                      value={brandForm.manufacturer}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, manufacturer: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-website">Website URL</label>
                    <input
                      id="pm-brand-website"
                      type="url"
                      placeholder="https://example.com"
                      value={brandForm.website}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, website: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-contact-person">Contact Person</label>
                    <input
                      id="pm-brand-contact-person"
                      type="text"
                      placeholder="Enter contact person name"
                      value={brandForm.contactPerson}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, contactPerson: e.target.value }))
                      }
                    />
                  </div>

                                                      <div className="pm-form-group">
                    <label htmlFor="pm-brand-contact-number">Contact Number</label>
                    <input
                      id="pm-brand-contact-number"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="\d{10}"
                      title="Contact Number must be 10 digits."
                      placeholder="Enter 10-digit contact number"
                      value={brandForm.contactNumber}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setBrandForm((p) => ({ ...p, contactNumber: digitsOnly }));
                        e.target.setCustomValidity(
                          digitsOnly.length > 0 && digitsOnly.length < 10
                            ? "Contact Number must be 10 digits."
                            : ""
                        );
                      }}
                    />
                  </div>



                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-email">Email Address</label>
                    <input
                      id="pm-brand-email"
                      type="email"
                      placeholder="name@example.com"
                      value={brandForm.email}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, email: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-status">Status *</label>
                    <select
                      id="pm-brand-status"
                      value={brandForm.status}
                      onChange={(e) =>
                        setBrandForm((p) => ({ ...p, status: e.target.value }))
                      }
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="pm-modal-footer">
                <button
                  type="button"
                  className="pm-secondary-btn"
                  onClick={closeAddModal}
                >
                  Cancel
                </button>
                <button type="submit" className="pm-primary-btn">
                  Save {NAV_TABS.find((t) => t.id === activeTab)?.label}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}
    </div>
  );
}