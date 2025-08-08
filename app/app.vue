
<script setup>
const authCookie = useCookie('auth')
const user = useState('user', () => authCookie.value || null)

onMounted(() => {
  const { fetchUser } = useAuth()
  fetchUser()
})

</script>
<template>
  <div>
    <NuxtLayout>
    <NuxtPage/>
    </NuxtLayout>
  </div>
</template>
