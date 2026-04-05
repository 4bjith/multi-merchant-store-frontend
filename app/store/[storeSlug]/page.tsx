import { getProducts } from "@/features/products/api";
import { getStoreBySlug } from "@/features/store/api";
import { templates } from "@/templates";

// Define strict types for better development experience
interface Props {
  params: Promise<{
    storeSlug: string;
  }>;
}

export default async function StorePage({ params }: Props) {
  // 1. Await params (Required in Next.js 15+)
  const { storeSlug } = await params;

  // 2. Fetch Store
  const store = await getStoreBySlug(storeSlug);

  if (!store) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-xl font-semibold">Store not found</h1>
      </div>
    );
  }

  // 3. Fetch Products with robust data extraction
  // Checking both .products and .data keys to be safe
  const productsData = await getProducts(store._id);
  const products = productsData.products || productsData.data || (Array.isArray(productsData) ? productsData : []);

  // 4. Determine which template to use
  // Handle case where templateId might be a string or an object
  const templateSlug = 
    (typeof store.templateId === "string" 
      ? store.templateId 
      : store.templateId?.slug) || 
    "template-001";

  // Access the template from our registry
  const Template = (templates as any)[templateSlug];

  if (!Template) {
    return (
      <div className="p-6">
        <p>Template "{templateSlug}" not found.</p>
      </div>
    );
  }

  // 5. Render using the Dynamic Template
  return (
    <Template.Layout store={store}>
      <Template.Home products={products} />
    </Template.Layout>
  );
}
