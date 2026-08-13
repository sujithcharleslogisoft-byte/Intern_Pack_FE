const BASE_URL = import.meta.env.VITE_API_URL || "";

// Read token from either access_token or token keys
const getToken = () => localStorage.getItem("access_token") || localStorage.getItem("token");

/**
 * Authenticated Fetch Helper that intercepts 401 responses,
 * attempts to refresh the access token, and retries the request.
 *
 * /

async function authenticatedFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = getToken();
  const headers = new Headers(options.headers || {});

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    try {
      const newToken = await refreshToken();
      headers.set("Authorization", `Bearer ${newToken}`);
      response = await fetch(url, { ...options, headers });
    } catch (refreshErr) {
      console.error("Token refresh failed:", refreshErr);
      throw refreshErr;
  price: string;
  quantity: number;
  category: number;
  category_name: string;
  image: string | null;
  description?: string;
}

export interface ProductListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
}

export interface ProductData {
  title: string;
  price: string;
  quantity: number;
  category: number;
  image?: File | null;
  description?: string;
}

export interface Category {
  id: number;
  name: string;
  image: string | null;
}

interface ProductParams {
  page?: number;
  pageSize?: number;
  category?: number | null;
  search?: string;
  ordering?: string;
}

// GET - Retrieve products
export const getProducts = async (
  params: ProductParams = {}
): Promise<ProductListResponse> => {
  const {
    page = 1,
    pageSize = 10,
    category,
    search,
    ordering,
  } = params;

  const query = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
  });

  if (category) {
    query.append("category", String(category));
  }

  if (search) {
    query.append("search", search);
  }

  if (ordering) {
    query.append("ordering", ordering);
  }

  const response = await authenticatedFetch(
    `${BASE_URL}/api/products/?${query.toString()}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return response.json();
};

// GET - Retrieve a single product
export const getProduct = async (
  id: number
): Promise<Product> => {
  const response = await authenticatedFetch(
    `${BASE_URL}/api/products/${id}/`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.status}`);
  }

  return response.json();
};

// POST - Create a product (Uses FormData to support image uploads)
export const createProduct = async (
  product: ProductData
): Promise<Product> => {
  const fd = new FormData();
  fd.append("title", product.title);
  fd.append("category", String(product.category));
  fd.append("price", product.price);
  fd.append("quantity", String(product.quantity));
  fd.append("description", product.description || "");
  if (product.image) {
    fd.append("image", product.image);
  }

  const response = await authenticatedFetch(
    `${BASE_URL}/api/products/`,
    {
      method: "POST",
      body: fd,
    }
  );

  if (!response.ok) {
    let errorDetail = `Failed to create product: ${response.status}`;
    try {
      const errData = await response.json();
      errorDetail = errData.detail || JSON.stringify(errData);
    } catch {}
    throw new Error(errorDetail);
  }

  return response.json();
};

// PUT - Update a product (Uses FormData to support image updates)
export const updateProduct = async (
  id: number,
  product: ProductData
): Promise<Product> => {
  const fd = new FormData();
  fd.append("title", product.title);
  fd.append("category", String(product.category));
  fd.append("price", product.price);
  fd.append("quantity", String(product.quantity));
  fd.append("description", product.description || "");
  if (product.image) {
    fd.append("image", product.image);
  }

  const response = await authenticatedFetch(
    `${BASE_URL}/api/products/${id}/`,
    {
      method: "PUT",
      body: fd,
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to update product: ${response.status}`);
  }

  return response.json();
};

// GET - Retrieve categories
export const getCategories = async (): Promise<Category[]> => {
  const response = await authenticatedFetch(`${BASE_URL}/api/categories/`);
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status}`);
  }
  const data = await response.json();
  if (data && Array.isArray(data)) {
    return data;
  } else if (data && Array.isArray(data.results)) {
    return data.results;
  }
  return [];
};

// POST - Create a category (Uses FormData to support image uploads)
export const createCategory = async (
  name: string,
  image: File | null = null
): Promise<Category> => {
  const fd = new FormData();
  fd.append("name", name);
  if (image) {
    fd.append("image", image);
  }

  const response = await authenticatedFetch(
    `${BASE_URL}/api/categories/`,
    {
      method: "POST",
      body: fd,
    }
  );

  if (!response.ok) {
    let errorDetail = `Failed to create category: ${response.status}`;
    try {
      const errData = await response.json();
      errorDetail = errData.detail || JSON.stringify(errData);
    } catch {}
    throw new Error(errorDetail);
  }

  return response.json();
};

// PUT - Update a category (Uses FormData to support image uploads)
export const updateCategory = async (
  id: number,
  name: string,
  image: File | null = null
): Promise<Category> => {
  const fd = new FormData();
  fd.append("name", name);
  if (image) {
    fd.append("image", image);
  }

  const response = await authenticatedFetch(
    `${BASE_URL}/api/categories/${id}/`,
    {
      method: "PUT",
      body: fd,
    }
  );

  if (!response.ok) {
    let errorDetail = `Failed to update category: ${response.status}`;
    try {
      const errData = await response.json();
      errorDetail = errData.detail || JSON.stringify(errData);
    } catch {}
    throw new Error(errorDetail);
  }

  return response.json();
};

/**
 * Refreshes the access token using the stored refresh token.
 */
export const refreshToken = async (): Promise<string> => {
  const storedRefreshToken = localStorage.getItem("refresh_token");

  if (!storedRefreshToken) {
    localStorage.removeItem("token");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    throw new Error("Refresh token not found");
  }

  const response = await fetch(`${BASE_URL}/api/token/refresh/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      refresh: storedRefreshToken,
    }),
  });

  if (!response.ok) {
    localStorage.removeItem("token");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    throw new Error("Could not refresh token");
  }

  const data = await response.json();
  const newAccessToken = data.access;
  if (newAccessToken) {
    localStorage.setItem("access_token", newAccessToken);
    localStorage.setItem("token", newAccessToken);
  }

  return newAccessToken;
};

