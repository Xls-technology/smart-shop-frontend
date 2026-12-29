
// import React, { useState } from "react";
// import "./Table.css";

// function Table({ columns, data }) {

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowPage, setRowPage] = useState(10);

//   // Sorting
//   const [sortBy, setSortBy] = useState(columns[0].key);
//   const [sortOrder, setSortOrder] = useState("asc");

//   // Sorting Logic
//   const sortedData = [...data].sort((a, b) => {

//     const valueA = a[sortBy] || "";
//     const valueB = b[sortBy] || "";

//     if (!isNaN(valueA) && !isNaN(valueB)) {
//       return sortOrder=="asc"?
//       Number(valueA)-Number(valueB) 
//       : Number(valueB)-Number(valueA);
//     }
//       return sortOrder =="asc" ?
//       String(valueA).localeCompare(String(valueB))
    
//       : String(valueB).localeCompare(String(valueA));
    

//   });

//   // Pagination Logic
//   const startIndex = (currentPage - 1) * rowPage;

//   const endIndex = startIndex + rowPage;

//   const visibleData = sortedData.slice(
//     startIndex,
//     endIndex
//   );

//   const totalPages = Math.ceil( sortedData.length / rowPage);

//   return (
//     <div>

//       {/* Table Controls */}
//       <div className="cm-table-controls">

//         {/* Rows Per Page */}
//         <div>
//           <label>Show Company</label>

//           <select
//             value={rowPage}
//             onChange={(e) => {
//               setRowPage(Number(e.target.value));
//               setCurrentPage(1);
//             }}
//           >
//             <option value="5">5</option>
//             <option value="10">10</option>
//             <option value="25">25</option>
//             <option value="50">50</option>
//             <option value="100">100</option>
//           </select>

//           {/* <span> entries</span> */}
//         </div>

//         {/* Sorting */}
//         <div>
//           <label>Sort By </label>

//           <select
//             value={sortBy}
//             onChange={(e) => {
//               setSortBy(e.target.value);
//               setCurrentPage(1);
//             }}
//           >
//              <option value="companyName">Company Name</option>
//       <option value="ownerName">Owner Name</option>
//       <option value="status">Status</option>
//        <option value="gstin">GSTIN</option>
//         <option value="shops">Shops</option>
//           </select>

//           <select
//             value={sortOrder}
//             onChange={(e) => setSortOrder(e.target.value)}
//           >
//             <option value="asc">A to Z</option>
//             <option value="desc">Z to A</option>
//           </select>
//         </div>
 
//       </div>

//       {/* Table */}
//       <div className="cm-table-wrap">

//         <table className="cm-table">

//           <thead>
//             <tr>
//               {columns.map((column) => (
//                 <th
//   key={column.key}
//   onClick={() => {
//     if (sortBy === column.key) {
//       setSortOrder(sortOrder === "asc" ? "desc" : "asc");
//     } else {
//       setSortBy(column.key);
//       setSortOrder("asc");
//     }

//     setCurrentPage(1);
//   }}
// >
//   {column.label}

//   <span className="sort-icon">
//     <span className={`sort-up ${
//       sortBy === column.key && sortOrder === "asc" ? "active" : ""
//     }`}>▲</span>

//     <span className={`sort-down ${
//       sortBy === column.key && sortOrder === "desc" ? "active" : ""
//     }`}>▼</span>
//   </span>
// </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody>

//             {visibleData.length === 0 ? (
//               <tr>
//                 <td colSpan={columns.length}>
//                   No companies found
//                 </td>
//               </tr>
//             ) : (
//               visibleData.map((item, index) => (
//                 <tr key={item.id || item._id || index}>

//                   {columns.map((column) => (
//                     <td key={column.key}>
//                       {item[column.key] ?? "-"}
//                     </td>
//                   ))}

//                 </tr>
//               ))
//             )}

//           </tbody>

//         </table>

//       </div>

//       {/* Pagination Buttons */}
//       {data.length > 0 && (
//         <div className="cm-pagination">

//           <span>
//             Showing {sortedData.length===0?0: startIndex+1} to{" "}
//             {Math.min(startIndex + rowPage, sortedData.length)}
//             {" "}of {sortedData.length} companies
//           </span>

//           <div className="cm-page-buttons">

//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage(currentPage - 1)}
//             >
//               Previous
//             </button>

//             <span>
//               Page {currentPage} of {totalPages}
//             </span>

//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage(currentPage + 1)}
//             >
//               Next
//             </button>

//           </div>

//         </div>
//       )}

//     </div>
//   );
// }

// export default Table;







import React, { useState } from "react";
import "./Table.css";

function Table({
  columns,
  data = [],
  onAddCompany,
  onViewCompany,
  onEditCompany,
  onDeleteCompany
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowPage, setRowPage] = useState(10);
  const [sortBy, setSortBy] = useState(columns[0]?.key || "");
  const [sortOrder, setSortOrder] = useState("asc");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilter, setShowFilter] = useState(false);

  // Search and Filter
  const filteredData = data.filter((item) => {
    const matchesSearch = columns.some((column) =>
      String(item[column.key] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sorting
  const sortedData = [...filteredData].sort((a, b) => {
    const valueA = a[sortBy] ?? "";
    const valueB = b[sortBy] ?? "";

    if (
      valueA !== "" &&
      valueB !== "" &&
      !isNaN(valueA) &&
      !isNaN(valueB)
    ) {
      return sortOrder === "asc"
        ? Number(valueA) - Number(valueB)
        : Number(valueB) - Number(valueA);
    }

    return sortOrder === "asc"
      ? String(valueA).localeCompare(String(valueB))
      : String(valueB).localeCompare(String(valueA));
  });

  // Pagination
  const totalPages = Math.ceil(sortedData.length / rowPage);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));
  const startIndex = (safePage - 1) * rowPage;

  const visibleData = sortedData.slice(
    startIndex,
    startIndex + rowPage
  );

  const handleSort = (key, order) => {
    setSortBy(key);
    setSortOrder(order);
    setCurrentPage(1);
  };

  const getInitials = (name = "") =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join("");

  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (safePage <= 3) return [1, 2, 3, "...", totalPages];

    if (safePage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 2,
        totalPages - 1,
        totalPages
      ];
    }

    return [
      1,
      "...",
      safePage,
      safePage + 1,
      "...",
      totalPages
    ];
  };

  return (
    <div className="cm-table-card">

      {/* Toolbar */}
      <div className="cm-table-toolbar">

        <div className="cm-table-title">
          <h3>All Companies</h3>

          <span className="cm-record-badge">
            {data.length} Records
          </span>
        </div>

        <div className="cm-table-actions">

          <div className="cm-search-box">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search company, owner, GST..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="cm-filter-wrapper">
            <button
              type="button"
              className="cm-filter-button"
              onClick={() => setShowFilter(!showFilter)}
            >
              <span>▽</span> Filter
            </button>

            {showFilter && (
              <select
                className="cm-filter-dropdown"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                  setShowFilter(false);
                }}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
            )}
          </div>

          <button
            type="button"
            className="cm-sort-button"
            onClick={() => {
              setSortOrder(sortOrder === "asc" ? "desc" : "asc");
              setCurrentPage(1);
            }}
          >
            ↕ Sort
          </button>

          {onAddCompany && (
            <button
              type="button"
              className="cm-add-company"
              onClick={onAddCompany}
            >
              + Add Company
            </button>
          )}

        </div>
      </div>

      {/* Table */}
      <div className="cm-table-scroll">
        <table className="cm-table">

          <thead>
            <tr>
              <th className="cm-number-column">#</th>

              {columns.map((column) => (
                <th key={column.key}>
                  <div className="cm-column-heading">
                    <span>{column.label}</span>

                    <span className="cm-sort-arrows">
                      <button
                        type="button"
                        className={
                          sortBy === column.key && sortOrder === "asc"
                            ? "selected"
                            : ""
                        }
                        onClick={() => handleSort(column.key, "asc")}
                        aria-label={`Sort ${column.label} ascending`}
                      >
                        ▲
                      </button>

                      <button
                        type="button"
                        className={
                          sortBy === column.key && sortOrder === "desc"
                            ? "selected"
                            : ""
                        }
                        onClick={() => handleSort(column.key, "desc")}
                        aria-label={`Sort ${column.label} descending`}
                      >
                        ▼
                      </button>
                    </span>
                  </div>
                </th>
              ))}

              <th className="cm-actions-heading">Actions</th>
            </tr>
          </thead>

          <tbody>
            {visibleData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 2}
                  className="cm-empty-row"
                >
                  No companies found
                </td>
              </tr>
            ) : (
              visibleData.map((item, index) => (
                <tr key={item.id || item._id || index}>

                  <td className="cm-number-column">
                    {String(startIndex + index + 1).padStart(2, "0")}
                  </td>

                  {columns.map((column) => (
                    <td key={column.key}>

                      {column.key === "companyName" ? (
                        <div className="cm-company-cell">
                          <span className="cm-company-avatar">
                            {getInitials(item.companyName)}
                          </span>

                          <span>{item.companyName || "-"}</span>
                        </div>
                      ) : column.key === "status" ? (
                        <span
                          className={`cm-status-badge ${
                            item.status?.toLowerCase() || "inactive"
                          }`}
                        >
                          <span className="cm-status-dot"></span>
                          {item.status || "Inactive"}
                        </span>
                      ) : column.key === "shopsCount" ? (
                        String(item.shopsCount ?? 0).padStart(2, "0")
                      ) : (
                        item[column.key] ?? "-"
                      )}

                    </td>
                  ))}

                  <td>
                    <div className="cm-row-actions">

                      <button
                        type="button"
                        className="cm-action-view"
                        title="View Company"
                        onClick={() => onViewCompany?.(item)}
                      >
                        ◉
                      </button>

                      <button
                        type="button"
                        className="cm-action-edit"
                        title="Edit Company"
                        onClick={() => onEditCompany?.(item)}
                      >
                        ✎
                      </button>

                      <button
                        type="button"
                        className="cm-action-delete"
                        title="Delete Company"
                        onClick={() => onDeleteCompany?.(item)}
                      >
                        ▤
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

      {/* Footer */}
      <div className="cm-table-footer">

        <div className="cm-table-info">
          Showing{" "}
          <strong>
            {sortedData.length === 0 ? 0 : startIndex + 1}
          </strong>
          {" "}to{" "}
          <strong>
            {Math.min(startIndex + rowPage, sortedData.length)}
          </strong>
          {" "}of <strong>{sortedData.length}</strong> companies
        </div>

        <div className="cm-pagination-area">

          <label>Rows per page:</label>

          <select
            value={rowPage}
            onChange={(e) => {
              setRowPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>

          <div className="cm-pagination-buttons">

            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage(safePage - 1)}
            >
              ‹
            </button>

            {getPageNumbers().map((page, index) => (
              <button
                type="button"
                key={`${page}-${index}`}
                disabled={page === "..."}
                className={safePage === page ? "active" : ""}
                onClick={() => {
                  if (page !== "...") setCurrentPage(page);
                }}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage >= totalPages || totalPages === 0}
              onClick={() => setCurrentPage(safePage + 1)}
            >
              ›
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Table;