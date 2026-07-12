<template>
  <main class="admin-page">
    <aside class="sidebar">
      <h1>库存管理</h1>
      <nav>
        <span class="active">水标SKU管理</span>
        <span>水标库存</span>
        <span>入库管理</span>
        <span>出库记录</span>
        <span>库存调整</span>
        <span>库存流水</span>
      </nav>
    </aside>

    <section class="main">
      <header class="toolbar">
        <div>
          <h2>水标SKU管理</h2>
          <p>维护水标档案，二维码仅保存SKU编号。</p>
        </div>
        <van-button type="primary" class="add-btn" @click="router.push('/admin/stock-sku-add')">新增SKU</van-button>
      </header>

      <section class="table-card">
        <table>
          <thead>
            <tr>
              <th>SKU编号</th>
              <th>品牌</th>
              <th>型号</th>
              <th>刚性</th>
              <th>刀头</th>
              <th>颜色</th>
              <th>左右手</th>
              <th>类型</th>
              <th>状态</th>
              <th>二维码</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sku in skuList" :key="sku.id">
              <td>{{ sku.skuCode }}</td>
              <td>{{ sku.brand }}</td>
              <td>{{ sku.model }}</td>
              <td>{{ sku.flex }}</td>
              <td>{{ sku.blade }}</td>
              <td>{{ sku.color }}</td>
              <td>{{ sku.hand }}</td>
              <td>{{ sku.type }}</td>
              <td>
                <span class="status" :class="sku.status">{{ sku.status === 'active' ? '启用' : '停用' }}</span>
              </td>
              <td><span class="qr-mini">{{ sku.qrCode }}</span></td>
              <td class="actions">
                <button type="button" @click="viewSku(sku)">查看</button>
                <button type="button" @click="router.push({ path: '/admin/stock-sku-add', query: { id: sku.id } })">编辑</button>
                <button type="button" @click="disableSku(sku.id)">停用</button>
                <button type="button" @click="showQr(sku)">生成二维码</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </section>
  </main>
</template>

<script setup>
import { showToast } from 'vant'
import { useRouter } from 'vue-router'
import { disableSku, skuList } from '../mock/stock'

const router = useRouter()

function viewSku(sku) {
  showToast(`${sku.skuCode}：${sku.brand} ${sku.model}`)
}

function showQr(sku) {
  showToast(`二维码内容：${sku.qrCode}`)
}
</script>

<style scoped>
.admin-page {
  min-height: 100vh;
  display: flex;
  background: #f5f7fa;
  color: #1f2937;
}

.sidebar {
  width: 220px;
  padding: 24px 18px;
  background: #ffffff;
  border-right: 1px solid #eef2f7;
}

.sidebar h1 {
  margin: 0 0 24px;
  font-size: 20px;
}

.sidebar nav {
  display: grid;
  gap: 8px;
}

.sidebar span {
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 14px;
  color: #6b7280;
}

.sidebar .active {
  color: #1677ff;
  background: #eaf3ff;
}

.main {
  flex: 1;
  padding: 24px;
  min-width: 980px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.toolbar h2 {
  margin: 0;
  font-size: 22px;
}

.toolbar p {
  margin: 6px 0 0;
  color: #6b7280;
}

.add-btn {
  border-radius: 10px;
}

.table-card {
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  overflow: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th,
td {
  padding: 14px 12px;
  border-bottom: 1px solid #eef2f7;
  text-align: left;
  white-space: nowrap;
}

th {
  color: #6b7280;
  font-weight: 600;
  background: #f9fafb;
}

.status {
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 12px;
  color: #00a870;
  background: #ecfdf5;
}

.status.disabled {
  color: #6b7280;
  background: #f3f4f6;
}

.qr-mini {
  padding: 5px 8px;
  border-radius: 6px;
  color: #1677ff;
  background: #eaf3ff;
}

.actions {
  display: flex;
  gap: 10px;
}

.actions button {
  border: 0;
  background: transparent;
  color: #1677ff;
  font-weight: 600;
}
</style>
