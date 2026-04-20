import { RouterProvider } from '@tanstack/react-router'
import { QueryClient } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { router } from './router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,   // never refetch automatically
      gcTime: 1000 * 60 * 60 * 24, // keep in cache 24h
      retry: 2,
    },
  },
})

const persister = createSyncStoragePersister({
  storage: window.localStorage,
  key: 'USERAPP_CACHE',
})

export default function App() {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: 1000 * 60 * 60 * 24, // 24h
        buster: 'v1',                 // bump this to invalidate old cache
      }}
    >
      <RouterProvider router={router} />
    </PersistQueryClientProvider>
  )
}
