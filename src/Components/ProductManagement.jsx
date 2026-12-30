import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Package,
  FolderTree,
  Layers,
  Tag,
  Ruler,
  SlidersHorizontal,
  Search,
  Plus,
  MoreVertical,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import "./ProductManagement.css";

const STORAGE_KEYS = {
  products: "smartshop_pm_products_v1",
  categories: "smartshop_pm_categories_v1",
  subcategories: "smartshop_pm_subcategories_v1",
  brands: "smartshop_pm_brands_v1",
  units: "smartshop_pm_units_v1",
  variants: "smartshop_pm_variants_v1",
};

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

const readStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
};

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
const INITIAL_BRANDS = [];
const INITIAL_PRODUCTS = [];
const INITIAL_UNITS = [];
const INITIAL_VARIANTS = [];

const BRAND_OPTIONS = [
  "SmartTech",
  "FreshBasket",
  "UrbanWear",
  "HomeEase",
  "PureCare",
];

const UNIT_OPTIONS = [
  "Piece (pcs)",
  "Kilogram (kg)",
  "Gram (g)",
  "Litre (L)",
  "Millilitre (ml)",
  "Bottle (btl)",
  "Box (box)",
  "Pack (pk)",
];

const SIZE_OPTIONS = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "500g",
  "1kg",
  "5kg",
  "10kg",
  "1.5L",
  "2.0L",
];

const EMPTY_PRODUCT_FORM = {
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
};

const EMPTY_CATEGORY_FORM = {
  name: "",
  shortName: "",
  status: "Active",
};

const EMPTY_SUBCATEGORY_FORM = {
  category: "",
  name: "",
  brand: BRAND_OPTIONS[0],
  items: "0",
  status: "Active",
};

const EMPTY_BRAND_FORM = {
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
};

const EMPTY_UNIT_FORM = {
  name: "",
  symbol: "",
  category: "",
  description: "",
  allowDecimal: true,
  status: "Active",
};

const EMPTY_VARIANT_FORM = {
  variantName: "",
  sku: "",
  brand: BRAND_OPTIONS[0],
  category: "",
  productName: "",
  size: "",
  color: "#0f172a",
  weight: "",
  unit: UNIT_OPTIONS[0],
  material: "",
  modelNumber: "",
  barcode: "",
  description: "",
  status: "Active",
};

export default function ProductManagement({ initialTab = "product" }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchQuery, setSearchQuery] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [categories, setCategories] = useState(() =>
    readStorage(STORAGE_KEYS.categories, INITIAL_CATEGORIES)
  );
  const [subcategories, setSubcategories] = useState(() =>
    readStorage(STORAGE_KEYS.subcategories, INITIAL_SUBCATEGORIES)
  );
  const [brands, setBrands] = useState(() =>
    readStorage(STORAGE_KEYS.brands, INITIAL_BRANDS)
  );
  const [units, setUnits] = useState(() =>
    readStorage(STORAGE_KEYS.units, INITIAL_UNITS)
  );
  const [variants, setVariants] = useState(() =>
    readStorage(STORAGE_KEYS.variants, INITIAL_VARIANTS)
  );
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isVariantModalOpen, setIsVariantModalOpen] = useState(false);
  const [variantForm, setVariantForm] = useState(EMPTY_VARIANT_FORM);
  const [variantFormError, setVariantFormError] = useState("");

  const [editingRow, setEditingRow] = useState(null);
  const [openMenuRow, setOpenMenuRow] = useState(null);
  const [formError, setFormError] = useState("");

  const menuPortalRef = useRef(null);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.products, products);
  }, [products]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.categories, categories);
  }, [categories]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.subcategories, subcategories);
  }, [subcategories]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.brands, brands);
  }, [brands]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.units, units);
  }, [units]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.variants, variants);
  }, [variants]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery, pageSize]);

  useEffect(() => {
    if (!isAddModalOpen && !isVariantModalOpen) return;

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
  }, [isAddModalOpen, isVariantModalOpen, activeTab]);

  useEffect(() => {
    if (!openMenuRow) return;

    const handlePointerDown = (event) => {
      const clickedPortal = menuPortalRef.current?.contains(event.target);
      const clickedTrigger = event.target.closest?.(".pm-menu-btn");
      if (!clickedPortal && !clickedTrigger) {
        setOpenMenuRow(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpenMenuRow(null);
    };

    const handleScrollOrResize = () => setOpenMenuRow(null);

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [openMenuRow]);

  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [categoryForm, setCategoryForm] = useState(EMPTY_CATEGORY_FORM);
  const [subcategoryForm, setSubcategoryForm] = useState(EMPTY_SUBCATEGORY_FORM);
  const [brandForm, setBrandForm] = useState(EMPTY_BRAND_FORM);
  const [unitForm, setUnitForm] = useState(EMPTY_UNIT_FORM);

  const categoryOptions = useMemo(
    () => Array.from(new Set(categories.map((c) => c.name).filter(Boolean))),
    [categories]
  );

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const matchesSearch = (textParts = []) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return textParts.some((part) => String(part).toLowerCase().includes(query));
  };

  const filteredProducts = useMemo(
    () =>
      products.filter((row) =>
        matchesSearch([row.id, row.name, row.category, row.subcategory, row.brand])
      ),
    [products, searchQuery]
  );

  const filteredCategories = useMemo(
    () => categories.filter((row) => matchesSearch([row.name, row.shortName])),
    [categories, searchQuery]
  );

  const filteredSubcategories = useMemo(
    () =>
      subcategories.filter((row) =>
        matchesSearch([row.id, row.category, row.name, row.brand])
      ),
    [subcategories, searchQuery]
  );

  const filteredBrands = useMemo(
    () =>
      brands.filter((row) => matchesSearch([row.name, row.code, row.category])),
    [brands, searchQuery]
  );

  const filteredUnits = useMemo(
    () =>
      units.filter((row) =>
        matchesSearch([row.id, row.name, row.shortCode, row.category, row.description])
      ),
    [units, searchQuery]
  );

  const filteredVariants = useMemo(
    () =>
      variants.filter((row) =>
        matchesSearch([
          row.id,
          row.variantName,
          row.sku,
          row.category,
          row.brand,
          row.productName,
        ])
      ),
    [variants, searchQuery]
  );

  const handleToggleStatus = (tab, id) => {
    const flip = (items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Inactive" ? "Active" : "Inactive" }
          : item
      );

    if (tab === "category") setCategories(flip);
    else if (tab === "subcategory") setSubcategories(flip);
    else if (tab === "brand") setBrands(flip);
    else if (tab === "unit") setUnits(flip);
    else if (tab === "product") setProducts(flip);
    else if (tab === "variants") setVariants(flip);
  };

  const handleOpenRowMenu = (e, tab, id, status = "Active") => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOpenMenuRow((prev) =>
      prev?.tab === tab && prev?.id === id
        ? null
        : {
            tab,
            id,
            status,
            top: rect.bottom + 6,
            left: Math.max(12, rect.right - 148),
          }
    );
  };

  const handleEditRow = (tab, id) => {
    const list =
      tab === "category"
        ? categories
        : tab === "subcategory"
        ? subcategories
        : tab === "brand"
        ? brands
        : tab === "unit"
        ? units
        : tab === "variants"
        ? variants
        : products;

    const target = list.find((item) => item.id === id);
    if (!target) return;

    setFormError("");
    setEditingRow({ tab, id });
    setActiveTab(tab);

    if (tab === "category") {
      setCategoryForm({
        name: target.name || "",
        shortName: target.shortName || "",
        status: target.status || "Active",
      });
    } else if (tab === "subcategory") {
      setSubcategoryForm({
        category: target.category || "",
        name: target.name || "",
        brand: target.brand || BRAND_OPTIONS[0],
        items: String(target.items ?? 0),
        status: target.status || "Active",
      });
    } else if (tab === "brand") {
      setBrandForm({
        ...EMPTY_BRAND_FORM,
        name: target.name || "",
        code: target.code || target.id || "",
        logoPreview: target.logoPreview || "",
        category: target.category || "",
        description: target.description || "",
        manufacturer: target.manufacturer || "",
        website: target.website || "",
        contactPerson: target.contactPerson || "",
        contactNumber: target.contactNumber || "",
        email: target.email || "",
        status: target.status || "Active",
      });
    } else if (tab === "unit") {
      setUnitForm({
        name: target.name || "",
        symbol: target.shortCode || "",
        category: target.category || "",
        description: target.description || "",
        allowDecimal:
          typeof target.allowDecimal === "boolean"
            ? target.allowDecimal
            : target.precision === "Yes",
        status: target.status || "Active",
      });
    } else if (tab === "variants") {
      setVariantFormError("");
      setVariantForm({
        ...EMPTY_VARIANT_FORM,
        ...target,
      });
      setIsVariantModalOpen(true);
      return;
    } else if (tab === "product") {
      setProductForm({
        id: target.id || "",
        name: target.name || "",
        category: target.category || "",
        subcategory: target.subcategory || "",
        brand: target.brand || BRAND_OPTIONS[0],
        unit: target.unit || "Piece",
        variants: target.variants || "",
        stock: String(target.stock ?? 0),
        price: String(target.price || "").replace(/^₹/, ""),
        status: target.status || "Active",
      });
    }

    setIsAddModalOpen(true);
  };

  const handleDeleteRow = (tab, id) => {
    if (tab === "category") {
      setCategories((prev) => prev.filter((item) => item.id !== id));
    } else if (tab === "subcategory") {
      setSubcategories((prev) => prev.filter((item) => item.id !== id));
    } else if (tab === "brand") {
      setBrands((prev) => prev.filter((item) => item.id !== id));
    } else if (tab === "unit") {
      setUnits((prev) => prev.filter((item) => item.id !== id));
    } else if (tab === "variants") {
      setVariants((prev) => prev.filter((item) => item.id !== id));
    } else if (tab === "product") {
      setProducts((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const tableConfig = useMemo(() => {
    if (activeTab === "category") {
      return {
        columns: ["CATEGORY", "SHORT NAME", "STATUS", "ACTIONS"],
        rows: filteredCategories.map((row) => ({
          key: row.id,
          id: row.id,
          cells: [row.name, row.shortName || "-"],
          status: row.status || "Active",
          canDelete: true,
        })),
      };
    }

    if (activeTab === "subcategory") {
      return {
        columns: ["CATEGORY", "SUBCATEGORY NAME", "STATUS", "ACTIONS"],
        rows: filteredSubcategories.map((row) => ({
          key: row.id,
          id: row.id,
          cells: [row.category, row.name],
          status: row.status || "Active",
          canDelete: true,
        })),
      };
    }

    if (activeTab === "brand") {
      return {
        columns: ["BRAND NAME", "CATEGORY", "STATUS", "ACTIONS"],
        rows: filteredBrands.map((row) => ({
          key: row.id,
          id: row.id,
          cells: [row.name, row.category || "-"],
          status: row.status || "Active",
          canDelete: true,
        })),
      };
    }

    if (activeTab === "unit") {
      return {
        columns: [
          "ID",
          "UNIT NAME",
          "CODE",
          "DECIMALS",
          "CATEGORY",
          "STATUS",
          "ACTIONS",
        ],
        rows: filteredUnits.map((row) => ({
          key: row.id,
          id: row.id,
          cells: [
            row.id,
            row.name,
            row.shortCode,
            row.allowDecimal ? "Yes" : "No",
            row.category || "-",
          ],
          status: row.status || "Active",
          canDelete: true,
        })),
      };
    }

    if (activeTab === "variants") {
      return {
        columns: ["SKU", "VARIANT NAME", "CATEGORY", "STATUS", "ACTIONS"],
        rows: filteredVariants.map((row) => ({
          key: row.id,
          id: row.id,
          cells: [row.sku || row.id, row.variantName, row.category || "-"],
          status: row.status || "Active",
          canDelete: true,
        })),
      };
    }

    return {
      columns: ["SKU", "PRODUCT NAME", "STATUS", "ACTIONS"],
      rows: filteredProducts.map((row) => ({
        key: row.id,
        id: row.id,
        cells: [row.id, row.name],
        status: row.status || "Active",
        canDelete: true,
      })),
    };
  }, [
    activeTab,
    filteredCategories,
    filteredSubcategories,
    filteredBrands,
    filteredUnits,
    filteredVariants,
    filteredProducts,
  ]);

  const totalRows = tableConfig.rows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedRows = useMemo(
    () => tableConfig.rows.slice(startIndex, startIndex + pageSize),
    [tableConfig.rows, startIndex, pageSize]
  );

  const openAddModal = () => {
    setFormError("");
    setEditingRow(null);
    if (activeTab === "product") {
      setProductForm({
        ...EMPTY_PRODUCT_FORM,
        id: `PRD-${101 + products.length}`,
        category: categoryOptions[0] || "",
      });
    } else if (activeTab === "category") {
      setCategoryForm(EMPTY_CATEGORY_FORM);
    } else if (activeTab === "subcategory") {
      setSubcategoryForm({
        ...EMPTY_SUBCATEGORY_FORM,
        category: categoryOptions[0] || "",
      });
    } else if (activeTab === "brand") {
      setBrandForm({
        ...EMPTY_BRAND_FORM,
        category: categoryOptions[0] || "",
      });
    } else if (activeTab === "unit") {
      setUnitForm({
        ...EMPTY_UNIT_FORM,
        category: categoryOptions[0] || "",
      });
    } else if (activeTab === "variants") {
      setVariantFormError("");
      setVariantForm({
        ...EMPTY_VARIANT_FORM,
        category: categoryOptions[0] || "",
        productName: products[0]?.name || "",
      });
      setIsVariantModalOpen(true);
      return;
    }
    setIsAddModalOpen(true);
  };

  const closeVariantModal = () => {
    setIsVariantModalOpen(false);
    setEditingRow(null);
    setVariantFormError("");
  };

  const handleVariantChange = (e) => {
    const { name, value } = e.target;
    setVariantForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddVariantSubmit = (e) => {
    e.preventDefault();

    if (
      !variantForm.variantName.trim() ||
      !variantForm.sku.trim() ||
      !variantForm.brand ||
      !variantForm.category ||
      !variantForm.productName
    ) {
      setVariantFormError(
        "Variant Name, SKU, Brand, Product Category, and Product Name are required."
      );
      return;
    }

    const isEditing = editingRow?.tab === "variants";
    const existing = isEditing
      ? variants.find((item) => item.id === editingRow.id)
      : null;

    const payload = {
      id: isEditing ? editingRow.id : `VAR-${101 + variants.length}`,
      variantName: variantForm.variantName.trim(),
      sku: variantForm.sku.trim(),
      brand: variantForm.brand,
      category: variantForm.category,
      productName: variantForm.productName,
      size: variantForm.size.trim() || "-",
      color: variantForm.color || "",
      weight: variantForm.weight.trim() || "-",
      unit: variantForm.unit || "-",
      material: variantForm.material.trim() || "-",
      modelNumber: variantForm.modelNumber.trim() || "-",
      barcode: variantForm.barcode.trim() || "-",
      description: variantForm.description.trim() || "-",
      status: variantForm.status || existing?.status || "Active",
    };

    if (isEditing) {
      setVariants((prev) =>
        prev.map((item) => (item.id === editingRow.id ? payload : item))
      );
    } else {
      setVariants((prev) => [payload, ...prev]);
    }
    closeVariantModal();
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setEditingRow(null);
    setFormError("");
  };

  const handleProductChange = (e) => {
    const { name, value } = e.target;
    setProductForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProductSubmit = (e) => {
    e.preventDefault();
    const isEditing = editingRow?.tab === activeTab;

    if (activeTab === "category") {
      if (!categoryForm.name.trim()) {
        setFormError("Category Name is required.");
        return;
      }
      if (isEditing) {
        setCategories((prev) =>
          prev.map((item) =>
            item.id === editingRow.id
              ? {
                  ...item,
                  name: categoryForm.name.trim(),
                  shortName:
                    categoryForm.shortName.trim() ||
                    categoryForm.name.trim().slice(0, 3).toLowerCase(),
                  status: categoryForm.status || "Active",
                }
              : item
          )
        );
      } else {
        setCategories((prev) => [
          {
            id: `CAT-${String(prev.length + 1).padStart(2, "0")}`,
            name: categoryForm.name.trim(),
            shortName:
              categoryForm.shortName.trim() ||
              categoryForm.name.trim().slice(0, 3).toLowerCase(),
            subcategories: 0,
            products: 0,
            status: categoryForm.status || "Active",
          },
          ...prev,
        ]);
      }
      closeAddModal();
      return;
    }

    if (activeTab === "subcategory") {
      if (!subcategoryForm.category.trim() || !subcategoryForm.name.trim()) {
        setFormError("Parent Category and Subcategory Name are required.");
        return;
      }
      if (isEditing) {
        setSubcategories((prev) =>
          prev.map((item) =>
            item.id === editingRow.id
              ? {
                  ...item,
                  name: subcategoryForm.name.trim(),
                  category: subcategoryForm.category.trim(),
                  brand: subcategoryForm.brand,
                  items: Number(subcategoryForm.items || 0),
                  status: subcategoryForm.status || "Active",
                }
              : item
          )
        );
      } else {
        setSubcategories((prev) => [
          {
            id: `SUB-${String(prev.length + 1).padStart(2, "0")}`,
            name: subcategoryForm.name.trim(),
            category: subcategoryForm.category.trim(),
            brand: subcategoryForm.brand,
            items: Number(subcategoryForm.items || 0),
            status: subcategoryForm.status || "Active",
          },
          ...prev,
        ]);
      }
      closeAddModal();
      return;
    }

    if (activeTab === "brand") {
      const name = brandForm.name.trim();
      const code = brandForm.code.trim();
      const category = brandForm.category.trim();
      const existingBrand = isEditing
        ? brands.find((item) => item.id === editingRow.id)
        : null;
      const status =
        brandForm.status?.trim() || existingBrand?.status || "Active";

      if (!name || !code || !category) {
        setFormError(
          "Brand Name, Brand Code, and Brand Category are required."
        );
        return;
      }

      const duplicateCode = brands.some(
        (b) =>
          (!isEditing || b.id !== editingRow.id) &&
          String(b.code || b.id || "").toLowerCase() === code.toLowerCase()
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

      const brandPayload = {
        id: code,
        name,
        code,
        logoPreview: brandForm.logoPreview,
        description: brandForm.description.trim(),
        category,
        manufacturer: brandForm.manufacturer.trim(),
        website,
        contactPerson: brandForm.contactPerson.trim(),
        contactNumber: String(brandForm.contactNumber || "").trim(),
        email,
        origin: brandForm.manufacturer.trim() || "-",
        status,
      };

      if (isEditing) {
        setBrands((prev) =>
          prev.map((item) =>
            item.id === editingRow.id ? { ...item, ...brandPayload } : item
          )
        );
      } else {
        setBrands((prev) => [{ ...brandPayload, products: 0 }, ...prev]);
      }
      closeAddModal();
      return;
    }

    if (activeTab === "unit") {
      const name = unitForm.name.trim();
      const shortCode = unitForm.symbol.trim().toUpperCase();
      const category = unitForm.category.trim();
      const existingUnit = isEditing
        ? units.find((item) => item.id === editingRow.id)
        : null;
      const status =
        unitForm.status?.trim() || existingUnit?.status || "Active";

      if (!name || !shortCode || !category) {
        setFormError(
          "Unit Name, Short Name / Symbol, and Unit Category are required."
        );
        return;
      }

      const duplicateCode = units.some(
        (u) =>
          (!isEditing || u.id !== editingRow.id) &&
          String(u.shortCode || "").toLowerCase() === shortCode.toLowerCase()
      );
      if (duplicateCode) {
        setFormError("A unit with this Short Name / Symbol already exists.");
        return;
      }

      const unitPayload = {
        id: isEditing
          ? editingRow.id
          : `UNT-${String(units.length + 1).padStart(2, "0")}`,
        name,
        shortCode,
        category,
        description: unitForm.description.trim(),
        allowDecimal: Boolean(unitForm.allowDecimal),
        precision: unitForm.allowDecimal ? "Yes" : "No",
        status,
      };

      if (isEditing) {
        setUnits((prev) =>
          prev.map((item) => (item.id === editingRow.id ? unitPayload : item))
        );
      } else {
        setUnits((prev) => [unitPayload, ...prev]);
      }
      closeAddModal();
      return;
    }

    if (
      !productForm.id.trim() ||
      !productForm.name.trim() ||
      !productForm.price.trim()
    ) {
      setFormError("SKU, Product Name, and Price are required.");
      return;
    }

    const numericStock = Number(productForm.stock || 0);
    const formattedPrice = productForm.price.trim().startsWith("₹")
      ? productForm.price.trim()
      : `₹${productForm.price.trim()}`;

    const productPayload = {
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

    if (isEditing) {
      setProducts((prev) =>
        prev.map((item) => (item.id === editingRow.id ? productPayload : item))
      );
    } else {
      setProducts((prev) => [productPayload, ...prev]);
    }
    closeAddModal();
  };

  return (
    <div className="pm-page">
      {/* Top Title Header */}
      <div className="pm-header">
        <div>
          <h1 className="pm-title">Product Management</h1>
          <p className="pm-subtitle">
            Manage products, categories, subcategories, brands, units, and variants.
          </p>
        </div>
      </div>

      {/* Navbar Box: Tabs */}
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
      </nav>

      {/* Action Bar Below Nav */}
      <div className="pm-action-bar">
        <button
          type="button"
          className="pm-primary-btn"
          onClick={openAddModal}
        >
          <Plus size={16} />
          <span>Add {NAV_TABS.find((t) => t.id === activeTab)?.label}</span>
        </button>
      </div>

      {/* Unified Compact Section Content Table */}
      <div className="pm-card pm-card--compact" data-tab={activeTab}>
        <div className="pm-table-top">
          <label className="pm-page-size">
            <span>Show</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              aria-label="Rows per page"
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span>entries</span>
          </label>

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

        <div className="pm-table-wrap pm-table-wrap--compact">
          <table className="pm-table pm-table--compact">
            <thead>
              <tr>
                {tableConfig.columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedRows.length === 0 ? (
                <tr>
                  <td colSpan={tableConfig.columns.length} className="pm-empty">
                    {activeTab === "product" && products.length === 0
                      ? 'No products yet. Click "Add Product" to create one.'
                      : activeTab === "category" && categories.length === 0
                      ? 'No categories yet. Click "Add Category" to create one.'
                      : activeTab === "subcategory" && subcategories.length === 0
                      ? 'No subcategories yet. Click "Add Subcategory" to create one.'
                      : activeTab === "brand" && brands.length === 0
                      ? 'No brands yet. Click "Add Brand" to create one.'
                      : activeTab === "unit" && units.length === 0
                      ? 'No units yet. Click "Add Unit" to create one.'
                      : activeTab === "variants" && variants.length === 0
                      ? 'No variants yet. Click "Add Variants" to create one.'
                      : `No ${activeTab} records match the search query.`}
                  </td>
                </tr>
              ) : (
                paginatedRows.map((row) => (
                  <tr key={row.key}>
                    {row.cells.map((cell, idx) => {
                      const isMono =
                        idx === 0 &&
                        (activeTab === "product" ||
                          activeTab === "unit" ||
                          activeTab === "variants");

                      const isBold =
                        (activeTab === "product" && idx === 1) ||
                        (activeTab === "category" && idx === 0) ||
                        (activeTab === "subcategory" && idx === 1) ||
                        (activeTab === "brand" && idx === 0) ||
                        (activeTab === "unit" && idx === 1) ||
                        (activeTab === "variants" && idx === 1);

                      const cellClass = isBold
                        ? "pm-strong"
                        : isMono
                        ? "pm-mono"
                        : undefined;

                      return (
                        <td key={idx} className={cellClass}>
                          {cell}
                        </td>
                      );
                    })}
                    <td>
                      {row.status ? (
                        <div className="pm-status-group">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={row.status !== "Inactive"}
                            className={`pm-switch ${
                              row.status !== "Inactive" ? "is-active" : ""
                            }`}
                            onClick={() => handleToggleStatus(activeTab, row.id)}
                          >
                            <span className="pm-switch-thumb" />
                          </button>
                          <span
                            className={`pm-status-label ${
                              row.status === "Active"
                                ? "is-active"
                                : row.status === "Low Stock"
                                ? "is-warning"
                                : row.status === "Out of Stock"
                                ? "is-danger"
                                : ""
                            }`}
                          >
                            {row.status}
                          </span>
                        </div>
                      ) : (
                        row.trailingCell
                      )}
                    </td>
                    {row.canDelete && (
                      <td className="pm-td--actions">
                        <button
                          type="button"
                          className="pm-menu-btn"
                          aria-label="Row actions"
                          aria-expanded={
                            openMenuRow?.tab === activeTab &&
                            openMenuRow?.id === row.id
                          }
                          onClick={(e) =>
                            handleOpenRowMenu(e, activeTab, row.id, row.status)
                          }
                        >
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Pagination */}
        <div className="pm-pagination">
          <span className="pm-pagination-info">
            {totalRows === 0
              ? "Showing 0 entries"
              : `Showing ${startIndex + 1}–${Math.min(
                  startIndex + pageSize,
                  totalRows
                )} of ${totalRows} entries`}
          </span>

          <div className="pm-pagination-controls">
            <button
              type="button"
              className="pm-page-btn"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                className={`pm-page-btn ${page === safePage ? "is-active" : ""}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              className="pm-page-btn"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {openMenuRow &&
        createPortal(
          <div
            ref={menuPortalRef}
            className="pm-menu-portal"
            role="menu"
            style={{
              top: `${openMenuRow.top}px`,
              left: `${openMenuRow.left}px`,
              width: "148px",
            }}
          >
            <button
              type="button"
              role="menuitem"
              className="pm-menu-item"
              disabled={openMenuRow.status === "Inactive"}
              onClick={() => {
                const { tab, id } = openMenuRow;
                setOpenMenuRow(null);
                handleEditRow(tab, id);
              }}
            >
              <Pencil size={14} />
              <span>Edit</span>
            </button>
            <button
              type="button"
              role="menuitem"
              className="pm-menu-item pm-menu-item--danger"
              disabled={openMenuRow.status === "Inactive"}
              onClick={() => {
                const { tab, id } = openMenuRow;
                setOpenMenuRow(null);
                handleDeleteRow(tab, id);
              }}
            >
              <Trash2 size={14} />
              <span>Delete</span>
            </button>
          </div>,
          document.body
        )}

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
                  {editingRow?.tab === activeTab
                    ? activeTab === "category"
                      ? "Edit Category"
                      : activeTab === "subcategory"
                      ? "Edit Subcategory"
                      : activeTab === "brand"
                      ? "Edit Brand"
                      : activeTab === "unit"
                      ? "Edit Unit"
                      : "Edit Product"
                    : activeTab === "category"
                    ? "Add New Category"
                    : activeTab === "subcategory"
                    ? "Add New Subcategory"
                    : activeTab === "brand"
                    ? "Add New Brand"
                    : activeTab === "unit"
                    ? "Add New Unit"
                    : "Add New Product"}
                </h2>
                <p className="pm-modal-subtitle">
                  {activeTab === "category"
                    ? "Create a category for products and subcategories."
                    : activeTab === "subcategory"
                    ? "Link a subcategory to a parent category."
                    : activeTab === "brand"
                    ? "Enter brand details and contact information."
                    : activeTab === "unit"
                    ? "Configure measurement unit details."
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
                        setCategoryForm((p) => ({
                          ...p,
                          shortName: e.target.value,
                        }))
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
                        setSubcategoryForm((p) => ({
                          ...p,
                          category: e.target.value,
                        }))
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
                        setSubcategoryForm((p) => ({
                          ...p,
                          name: e.target.value,
                        }))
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
                        const maxBytes = 2 * 1024 * 1024;
                        if (file && file.size > maxBytes) {
                          setFormError("Brand Logo must be 2MB or smaller.");
                          e.target.value = "";
                          setBrandForm((p) => ({
                            ...p,
                            logo: null,
                            logoPreview: "",
                          }));
                          return;
                        }
                        setFormError("");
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
                        setBrandForm((p) => ({
                          ...p,
                          category: e.target.value,
                        }))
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
                        setBrandForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-manufacturer">
                      Manufacturer Name
                    </label>
                    <input
                      id="pm-brand-manufacturer"
                      type="text"
                      placeholder="Enter manufacturer name"
                      value={brandForm.manufacturer}
                      onChange={(e) =>
                        setBrandForm((p) => ({
                          ...p,
                          manufacturer: e.target.value,
                        }))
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
                    <label htmlFor="pm-brand-contact-person">
                      Contact Person
                    </label>
                    <input
                      id="pm-brand-contact-person"
                      type="text"
                      placeholder="Enter contact person name"
                      value={brandForm.contactPerson}
                      onChange={(e) =>
                        setBrandForm((p) => ({
                          ...p,
                          contactPerson: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-brand-contact-number">
                      Contact Number
                    </label>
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
                        const digitsOnly = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);
                        setBrandForm((p) => ({
                          ...p,
                          contactNumber: digitsOnly,
                        }));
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
                </div>
              )}

              {activeTab === "unit" && (
                <div className="pm-form-grid">
                  <div className="pm-form-group">
                    <label htmlFor="pm-unit-name">Unit Name *</label>
                    <input
                      id="pm-unit-name"
                      type="text"
                      placeholder="e.g. Kilogram"
                      value={unitForm.name}
                      onChange={(e) =>
                        setUnitForm((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="pm-unit-symbol">Short Name / Symbol *</label>
                    <input
                      id="pm-unit-symbol"
                      type="text"
                      placeholder="e.g. KG"
                      value={unitForm.symbol}
                      onChange={(e) =>
                        setUnitForm((p) => ({ ...p, symbol: e.target.value }))
                      }
                    />
                  </div>

                  <div className="pm-form-group pm-form-group--full">
                    <label htmlFor="pm-unit-category">Unit Category *</label>
                    <select
                      id="pm-unit-category"
                      value={unitForm.category}
                      onChange={(e) =>
                        setUnitForm((p) => ({ ...p, category: e.target.value }))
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

                  <div className="pm-form-group pm-form-group--full">
                    <label htmlFor="pm-unit-desc">Description</label>
                    <textarea
                      id="pm-unit-desc"
                      rows={3}
                      placeholder="Enter unit description"
                      value={unitForm.description}
                      onChange={(e) =>
                        setUnitForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="pm-form-group pm-form-group--full">
                    <span className="pm-radio-label">Decimal Allowed?</span>
                    <div
                      className="pm-radio-group"
                      role="radiogroup"
                      aria-label="Decimal Allowed?"
                    >
                      <label className="pm-radio-option">
                        <input
                          type="radio"
                          name="pm-unit-decimal"
                          checked={unitForm.allowDecimal}
                          onChange={() =>
                            setUnitForm((p) => ({ ...p, allowDecimal: true }))
                          }
                        />
                        <span>Yes</span>
                      </label>
                      <label className="pm-radio-option">
                        <input
                          type="radio"
                          name="pm-unit-decimal"
                          checked={!unitForm.allowDecimal}
                          onChange={() =>
                            setUnitForm((p) => ({ ...p, allowDecimal: false }))
                          }
                        />
                        <span>No</span>
                      </label>
                    </div>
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
                  {editingRow?.tab === activeTab ? "Update" : "Save"}{" "}
                  {NAV_TABS.find((t) => t.id === activeTab)?.label}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isVariantModalOpen && (
        <div className="pm-modal-overlay" onClick={closeVariantModal}>
          <div
            className="pm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-variant-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pm-modal-header">
              <button
                type="button"
                className="pm-modal-close"
                onClick={closeVariantModal}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
              <div>
                <h2 id="add-variant-title" className="pm-modal-title">
                  {editingRow?.tab === "variants"
                    ? "Edit Variant"
                    : "Add New Variant"}
                </h2>
                <p className="pm-modal-subtitle">
                  Enter variant specifications to link it with a product.
                </p>
              </div>
            </div>

            <form className="pm-modal-form" onSubmit={handleAddVariantSubmit}>
              <div className="pm-form-scroll">
                {variantFormError && (
                  <div className="pm-form-error">{variantFormError}</div>
                )}

                <div className="pm-form-grid">
                  <div className="pm-form-group">
                    <label htmlFor="var-name">Variant Name *</label>
                    <input
                      id="var-name"
                      name="variantName"
                      type="text"
                      placeholder="e.g. Cotton T-Shirt - Navy L"
                      value={variantForm.variantName}
                      onChange={handleVariantChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-sku">Variant Code / SKU *</label>
                    <input
                      id="var-sku"
                      name="sku"
                      type="text"
                      placeholder="e.g. UW-TS-NVY-L"
                      value={variantForm.sku}
                      onChange={handleVariantChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-brand">Brand *</label>
                    <select
                      id="var-brand"
                      name="brand"
                      value={variantForm.brand}
                      onChange={handleVariantChange}
                    >
                      {BRAND_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-category">Product Category *</label>
                    <select
                      id="var-category"
                      name="category"
                      value={variantForm.category}
                      onChange={handleVariantChange}
                    >
                      <option value="">
                        {categoryOptions.length === 0
                          ? "Add a category first"
                          : "Select category"}
                      </option>
                      {categoryOptions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-product">Product Name *</label>
                    <select
                      id="var-product"
                      name="productName"
                      value={variantForm.productName}
                      onChange={handleVariantChange}
                    >
                      <option value="">
                        {products.length === 0
                          ? "Add a product first"
                          : "Select product"}
                      </option>
                      {products.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pm-section-title"></div>
                <div className="pm-form-grid">
                  <div className="pm-form-group">
                    <label htmlFor="var-size">Size</label>
                    <input
                      id="var-size"
                      name="size"
                      list="pm-size-options"
                      type="text"
                      placeholder="Type or select size"
                      value={variantForm.size}
                      onChange={handleVariantChange}
                    />
                    <datalist id="pm-size-options">
                      {SIZE_OPTIONS.map((s) => (
                        <option key={s} value={s} />
                      ))}
                    </datalist>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-color">Colour</label>
                    <div className="pm-color-picker-wrap">
                      <input
                        id="var-color"
                        name="color"
                        type="color"
                        value={variantForm.color}
                        onChange={handleVariantChange}
                        className="pm-color-input"
                      />
                      <span className="pm-mono">{variantForm.color}</span>
                    </div>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-weight">Weight</label>
                    <input
                      id="var-weight"
                      name="weight"
                      type="number"
                      step="any"
                      min="0"
                      placeholder="e.g. 0.5"
                      value={variantForm.weight}
                      onChange={handleVariantChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-unit">Unit of Measurement</label>
                    <select
                      id="var-unit"
                      name="unit"
                      value={variantForm.unit}
                      onChange={handleVariantChange}
                    >
                      {UNIT_OPTIONS.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-material">Material</label>
                    <input
                      id="var-material"
                      name="material"
                      type="text"
                      placeholder="e.g. 100% Cotton"
                      value={variantForm.material}
                      onChange={handleVariantChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-model">Model Number</label>
                    <input
                      id="var-model"
                      name="modelNumber"
                      type="text"
                      placeholder="e.g. UW-2026-01"
                      value={variantForm.modelNumber}
                      onChange={handleVariantChange}
                    />
                  </div>

                  <div className="pm-form-group">
                    <label htmlFor="var-barcode">Barcode</label>
                    <input
                      id="var-barcode"
                      name="barcode"
                      type="text"
                      placeholder="Scan or enter barcode"
                      value={variantForm.barcode}
                      onChange={handleVariantChange}
                    />
                  </div>

                  <div className="pm-form-group pm-form-group--full">
                    <label htmlFor="var-desc">Description</label>
                    <textarea
                      id="var-desc"
                      name="description"
                      rows={3}
                      placeholder="Enter variant description..."
                      value={variantForm.description}
                      onChange={handleVariantChange}
                    />
                  </div>
                </div>
              </div>

              <div className="pm-modal-footer">
                <button
                  type="button"
                  className="pm-secondary-btn"
                  onClick={closeVariantModal}
                >
                  Cancel
                </button>
                <button type="submit" className="pm-primary-btn">
                  {editingRow?.tab === "variants"
                    ? "Update Variant"
                    : "Save Variant"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
