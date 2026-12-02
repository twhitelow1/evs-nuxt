export default defineNuxtRouteMiddleware(async (to) => {
  // Firebase Auth only runs in the browser. On the server (including the
  // static build), auth never resolves, so waiting on it would hang forever.
  if (import.meta.server) return
  if (!to.path.startsWith('/portal') || to.path === '/portal') return

  const { isAllowed, loading } = useAuth()

  if (loading.value) {
    await new Promise<void>((resolve) => {
      const stop = watch(loading, (val) => {
        if (!val) { stop(); resolve() }
      })
    })
  }

  if (!isAllowed.value) {
    return navigateTo('/portal')
  }
})
