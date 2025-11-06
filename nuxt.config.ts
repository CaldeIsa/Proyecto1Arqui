// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  devtools: { enabled: false },
  app: {
    head: {
      title: 'Catálogo de Pinturas Famosas',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap' }
      ]
    }
  },
  css: ['~/assets/main.css'],
  content: {
    highlight: {
      theme: 'github-light'
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true
    }
  }
})
