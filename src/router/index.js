import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import AdminSku from '../views/AdminSku.vue'
import AdminSkuForm from '../views/AdminSkuForm.vue'
import LabelList from '../views/LabelList.vue'
import LabelReport from '../views/LabelReport.vue'
import Login from '../views/Login.vue'
import ManualAdd from '../views/ManualAdd.vue'
import ScanAdd from '../views/ScanAdd.vue'
import Stock from '../views/Stock.vue'
import StockAdjust from '../views/StockAdjust.vue'
import StockDetail from '../views/StockDetail.vue'
import StockIn from '../views/StockIn.vue'
import StockSkuAdd from '../views/StockSkuAdd.vue'

const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
  },
  {
    path: '/home',
    name: 'home',
    component: Home,
  },
  {
    path: '/label-report',
    name: 'label-report',
    component: LabelReport,
  },
  {
    path: '/scan-add',
    name: 'scan-add',
    component: ScanAdd,
  },
  {
    path: '/manual-add',
    name: 'manual-add',
    component: ManualAdd,
  },
  {
    path: '/label-list',
    name: 'label-list',
    component: LabelList,
  },
  {
    path: '/stock',
    name: 'stock',
    component: Stock,
  },
  {
    path: '/stock-detail',
    name: 'stock-detail',
    component: StockDetail,
  },
  {
    path: '/stock-adjust',
    name: 'stock-adjust',
    component: StockAdjust,
  },
  {
    path: '/stock-in',
    name: 'stock-in',
    component: StockIn,
  },
  {
    path: '/stock-sku-add',
    name: 'stock-sku-add',
    component: StockSkuAdd,
  },
  {
    path: '/admin/stock-skus',
    name: 'admin-stock-skus',
    component: AdminSku,
    meta: { desktop: true },
  },
  {
    path: '/admin/stock-sku-add',
    name: 'admin-stock-sku-add',
    component: AdminSkuForm,
    meta: { desktop: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
