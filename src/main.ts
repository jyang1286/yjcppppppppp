// vue3框架提供创建实例的方法

import { createApp } from 'vue'


// 引根入组件app
import App from '@/App.vue'

// 引入rest.scss
import '@/style/reset.scss'

// 引入自定义全局组件
import HospitalTop from '@/components/hospital_top/index.vue'
import HospitalBottom from '@/components/hospital_bottom/index.vue'

// 引入路由
import router from '@/router/index.js'

// 创建实例，挂载
const app = createApp(App)  
app.component('HospitalTop', HospitalTop)
app.component('HospitalBottom', HospitalBottom)

app.use(router)

//挂载
app.mount('#app')

