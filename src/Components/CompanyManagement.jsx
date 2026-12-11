
import { useState } from "react";
import { Search, Building2, ChevronDown, Store } from "lucide-react";

function CompanyManagement({ companies = [], shops = [] }) {
  const [search, setSearch] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const filteredCompanies = companies.filter((company) => {
    const term = search.trim().toLowerCase();

    return (
      (company.companyName || "").toLowerCase().includes(term) ||
      (company.ownerName || "").toLowerCase().includes(term)
    );
  });

  const visibleCompanies = search.trim()
    ? filteredCompanies
    : filteredCompanies.slice(0, 5);

  const companyShops = selectedCompany
    ? shops.filter((shop) => {
        const shopCompanyId = String(shop.companyId ?? "");
        const selectedCompanyId = String(selectedCompany.id ?? "");

        if (shopCompanyId && selectedCompanyId) {
          return shopCompanyId === selectedCompanyId;
        }

        return (
          (shop.companyName || "").trim().toLowerCase() ===
          (selectedCompany.companyName || "").trim().toLowerCase()
        );
      })
    : [];

  const getCompanyId = (company, index) =>
    company.id ?? company._id ?? index;

  const handleSelect = (company) => {
    setSelectedCompany(company);
    setSearch(company.companyName || "");
    setDropdownOpen(false);
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleDateString("en-IN");
  };

  return (
    <div>
      {/* PAGE HEADING */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          All Registered Companies Details
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Search and select a company to view its details and registered shops.
        </p>
      </div>

      {/* SEARCHABLE COMPANY DROPDOWN */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Select Company
        </label>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            placeholder="Search company name or owner name..."
            onFocus={() => setDropdownOpen(true)}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedCompany(null);
              setDropdownOpen(true);
            }}
            className="w-full rounded-lg border py-3 pl-10 pr-12 text-sm outline-none focus:border-orange-400"
          />

          <button
            type="button"
            aria-label="Toggle company dropdown"
            onClick={() => setDropdownOpen((open) => !open)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:bg-slate-100"
          >
            <ChevronDown
              size={20}
              className={`transition-transform ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <>
              <button
                type="button"
                aria-label="Close company dropdown"
                className="fixed inset-0 z-10 cursor-default"
                onClick={() => setDropdownOpen(false)}
              />

              <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-64 overflow-y-auto rounded-lg border bg-white shadow-lg">
                {visibleCompanies.length > 0 ? (
                  visibleCompanies.map((company, index) => (
                    <button
                      type="button"
                      key={getCompanyId(company, index)}
                      onClick={() => handleSelect(company)}
                      className="w-full border-b px-4 py-3 text-left text-sm last:border-b-0 hover:bg-orange-50"
                    >
                      <span className="block font-semibold text-slate-800">
                        {company.companyName || "Unnamed Company"}
                      </span>

                      <span className="mt-1 block text-xs text-slate-500">
                        Owner: {company.ownerName || "-"}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="p-4 text-sm text-slate-500">
                    No company found.
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        <p className="mt-2 text-xs text-slate-400">
          {search.trim()
            ? `${filteredCompanies.length} matching companies found`
            : `Showing first 5 of ${companies.length} companies. Search to find others.`}
        </p>
      </div>

      {/* SELECTED COMPANY DETAILS */}
      {selectedCompany && (
        <>
          <div className="mt-6 rounded-xl border bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b pb-4">
              <div className="rounded-lg bg-orange-50 p-3">
                <Building2 size={22} className="text-orange-500" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedCompany.companyName || "-"}
                </h3>

                <p className="text-xs text-slate-500">
                  Company Details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Owner Name", selectedCompany.ownerName],
                ["Phone", selectedCompany.phone],
                ["Email", selectedCompany.email],
                ["Address", selectedCompany.address],
                ["GST Number", selectedCompany.gst],
                ["Status", selectedCompany.status],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="mb-1 text-xs text-slate-500">
                    {label}
                  </p>

                  <p className="break-words text-sm font-semibold text-slate-800">
                    {value || "-"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* COMPANY SHOPS */}
          <div className="mt-6 rounded-xl border bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-3 border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-orange-50 p-3">
                  <Store size={22} className="text-orange-500" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Registered Shops
                  </h3>

                  <p className="text-xs text-slate-500">
                    Shops registered under this company
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-600">
                {companyShops.length} Shops
              </span>
            </div>

            {companyShops.length > 0 ? (
              <div className="space-y-4">
                {companyShops.map((shop, index) => (
                  <div
                    key={shop.id ?? shop._id ?? index}
                    className="rounded-lg border border-slate-200 p-4"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-slate-800">
                        {shop.shopName || shop.name || "Unnamed Shop"}
                      </h4>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          shop.status === "Active"
                            ? "bg-green-50 text-green-600"
                            : shop.status === "Inactive"
                            ? "bg-red-50 text-red-600"
                            : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {shop.status || "Pending"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        ["Owner Name", shop.owner || shop.ownerName],
                        ["Email", shop.email],
                        ["Phone", shop.phone],
                        ["Address", shop.address],
                        ["GST Number", shop.gst],
                        [
                          "Registration Date",
                          formatDate(shop.registrationDate || shop.createdAt),
                        ],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <p className="mb-1 text-xs text-slate-500">
                            {label}
                          </p>

                          <p className="break-words text-sm font-semibold text-slate-800">
                            {value || "-"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-sm text-slate-500">
                No shops registered under this company.
              </p>
            )}
          </div>
        </>
      )}

      {/* NO COMPANIES MESSAGE */}
      {companies.length === 0 && (
        <div className="mt-6 rounded-xl border bg-white p-6 text-center text-sm text-slate-500">
          No registered companies available.
        </div>
      )}
    </div>
  );
}

export default CompanyManagement;
