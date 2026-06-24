// This worker handles filtering and pagination logic off the main thread.
// It's useful when the transaction list grows large and the UI starts to
// lag when filtering or paginating.

self.addEventListener("message", (e) => {
  const { type, transactions, search, currentPage, itemsPerPage } = e.data;

  if (type === "filterAndPaginate") {
    const filtered = transactions.filter((t) => {
      const term = search.toLowerCase();
      return (
        t.customer_name.toLowerCase().includes(term) ||
        t.product_name.toLowerCase().includes(term)
      );
    });

    const start = (currentPage - 1) * itemsPerPage;
    const paginated = filtered.slice(start, start + itemsPerPage);

    self.postMessage({ filteredLength: filtered.length, paginated });
  }
});
