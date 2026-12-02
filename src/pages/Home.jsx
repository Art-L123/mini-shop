import { useState } from 'react';
import { useCategories, useProducts } from '../hooks/useShop.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useCart } from '../store/cart.js';
import FiltersPanel from '../components/FiltersPanel.jsx';
import ProductCard from '../components/ProductCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Spinner from '../components/Spinner.jsx';

export default function Home() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const [category, setCategory] = useState('все');
  const [sortBy, setSortBy] = useState('default');

  const { data: categories = [] } = useCategories();
  const { data: products = [], isLoading, isError, refetch } = useProducts({
    search: debouncedSearch,
    category,
    sortBy,
  });

  const add = useCart((s) => s.add);

  return (
    <div>
      <h2>Каталог</h2>

      <FiltersPanel
        search={search}
        onSearchChange={setSearch}
        categories={categories}
        category={category}
        onCategoryChange={setCategory}
        sortBy={sortBy}
        onSortByChange={setSortBy}
      />

      {isError ? (
        <EmptyState text="Не удалось загрузить товары. Проверьте интернет." onRetry={() => refetch()} />
      ) : isLoading ? (
        <Spinner />
      ) : products.length === 0 ? (
        <EmptyState text="Ничего не найдено. Измените поиск или фильтры." />
      ) : (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={add} />
          ))}
        </div>
      )}
    </div>
  );
}
