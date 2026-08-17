import { createApp, h } from 'vue'
import App from './App.vue'
import router from './router/index.ts'
import { MantineProvider } from '@mantine-vue/core'
import { theme } from './theme.ts'
import '@mantine-vue/core/styles.css'

const app = createApp({
    render: () => h(MantineProvider, {theme, defaultColorScheme: 'light'}, () => h(App))
})

app.use(router)

app.mount('#app')
