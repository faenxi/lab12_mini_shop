import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ErrorState } from '../components/ErrorState';
import { FormField } from '../components/FormField';
import { useCategories, useCreateProduct } from '../hooks/useProducts';
import { productSchema, type ProductFormValues } from '../schemas/productSchema';

// Форма 2: створення товару (POST /products/add)
export default function AddProductPage() {
  const categories = useCategories();
  const createProduct = useCreateProduct();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({ resolver: zodResolver(productSchema) });

  const send = (values: ProductFormValues) => createProduct.mutate(values, { onSuccess: () => reset() });

  return (
    <div className="col-lg-6 p-0">
      <h1 className="h3 mb-3">Додати товар</h1>

      {createProduct.isSuccess && (
        <div className="alert alert-success" role="status">
          Товар «{createProduct.data.title}» створено (id: {createProduct.data.id}). DummyJSON не зберігає зміни на
          сервері, тому в каталозі він не з’явиться.
        </div>
      )}

      <form onSubmit={handleSubmit(send)} noValidate>
        <FormField id="title" label="Назва" error={errors.title?.message}>
          <input id="title" className="form-control" {...register('title')} />
        </FormField>
        <FormField id="description" label="Опис" error={errors.description?.message}>
          <textarea id="description" rows={3} className="form-control" {...register('description')} />
        </FormField>
        <FormField id="category" label="Категорія" error={errors.category?.message}>
          <select id="category" className="form-select" {...register('category')}>
            <option value="">Оберіть категорію</option>
            {categories.data?.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="price" label="Ціна, $" error={errors.price?.message}>
          <input id="price" type="number" step="0.01" className="form-control" {...register('price', { valueAsNumber: true })} />
        </FormField>

        {createProduct.isError && (
          <ErrorState
            message="Не вдалося створити товар."
            onRetry={() => createProduct.variables && send(createProduct.variables)}
          />
        )}

        <button type="submit" className="btn btn-primary" disabled={createProduct.isPending}>
          {createProduct.isPending ? 'Збереження...' : 'Створити товар'}
        </button>
      </form>
    </div>
  );
}
