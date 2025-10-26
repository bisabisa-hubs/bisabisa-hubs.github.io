import { QueryClient } from "@tanstack/react-query";

async function handleFetch(
  url: string,
  options?: RequestInit,
): Promise<Response> {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
  });

  if (!response.ok) {
    if (response.status >= 500) {
      throw new Error(`${response.status}: ${response.statusText}`);
    }

    const message = await response.text();
    throw new Error(message || `${response.status}: ${response.statusText}`);
  }

  return response;
}

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await handleFetch(url, options);
  return response.json();
}

export async function apiRequest<T = any>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  return fetchJSON<T>(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const url = queryKey[0] as string;
        return fetchJSON(url);
      },
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});
