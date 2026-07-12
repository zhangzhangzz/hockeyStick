import { reactive } from 'vue'

export const currentUser = {
  name: '张三',
  role: 'warehouse',
}

export const skuList = reactive([
  {
    id: 1,
    skuCode: 'SKU000001',
    qrCode: 'SKU000001',
    brand: 'Bauer',
    model: 'Vapor XS Pro',
    flex: '50',
    blade: 'P92',
    color: '黑色',
    hand: '右手',
    type: '普通',
    status: 'active',
    remark: '常规水标',
  },
  {
    id: 2,
    skuCode: 'SKU000002',
    qrCode: 'SKU000002',
    brand: 'CCM',
    model: 'Jetspeed FT6',
    flex: '65',
    blade: 'P29',
    color: '白色',
    hand: '左手',
    type: '普通',
    status: 'active',
    remark: '预警测试',
  },
  {
    id: 3,
    skuCode: 'SKU000003',
    qrCode: 'SKU000003',
    brand: 'True',
    model: 'HZRDUS',
    flex: '70',
    blade: 'TC2',
    color: '黑色',
    hand: '右手',
    type: '定制',
    status: 'active',
    remark: '负库存测试',
  },
])

export const stockList = reactive([
  {
    id: 1,
    skuId: 1,
    skuCode: 'SKU000001',
    brand: 'Bauer',
    model: 'Vapor XS Pro',
    flex: '50',
    blade: 'P92',
    color: '黑色',
    hand: '右手',
    quantity: 8500,
    batchNo: '20260701',
    productionDate: '2026-07-01',
    safetyStock: 5000,
    supplier: '测试供应商A',
    remark: '常规水标库存',
  },
  {
    id: 2,
    skuId: 2,
    skuCode: 'SKU000002',
    brand: 'CCM',
    model: 'Jetspeed FT6',
    flex: '65',
    blade: 'P29',
    color: '白色',
    hand: '左手',
    quantity: 2000,
    batchNo: '20260702',
    productionDate: '2026-07-02',
    safetyStock: 5000,
    supplier: '测试供应商B',
    remark: '库存预警',
  },
  {
    id: 3,
    skuId: 3,
    skuCode: 'SKU000003',
    brand: 'True',
    model: 'HZRDUS',
    flex: '70',
    blade: 'TC2',
    color: '黑色',
    hand: '右手',
    quantity: -300,
    batchNo: '20260703',
    productionDate: '2026-07-03',
    safetyStock: 1000,
    supplier: '测试供应商C',
    remark: '允许负库存',
  },
])

export const stockLogs = reactive([
  {
    id: 1,
    skuId: 1,
    date: '2026-07-08',
    type: 'out',
    quantity: -500,
    beforeQuantity: 9000,
    afterQuantity: 8500,
    operator: '张三',
  },
  {
    id: 2,
    skuId: 1,
    date: '2026-07-08',
    type: 'adjust',
    quantity: -50,
    beforeQuantity: 8550,
    afterQuantity: 8500,
    reason: '盘点调整',
    operator: '张三',
  },
  {
    id: 3,
    skuId: 1,
    date: '2026-07-01',
    type: 'in',
    quantity: 5000,
    beforeQuantity: 3500,
    afterQuantity: 8500,
    operator: '管理员',
  },
])

export function getStockStatus(stock) {
  if (stock.quantity < 0) {
    return 'shortage'
  }

  if (stock.quantity <= stock.safetyStock) {
    return 'warning'
  }

  return 'normal'
}

export function getStockById(id) {
  return stockList.find((item) => item.id === Number(id)) || stockList[0]
}

export function getStockLogsBySkuId(skuId) {
  return stockLogs.filter((log) => log.skuId === Number(skuId))
}

export function getStockLogTypeText(type) {
  const map = {
    in: '入库',
    out: '出库',
    adjust: '库存调整',
  }
  return map[type] || type
}

export function adjustStock({ skuId, mode, quantity, reason, operator, remark }) {
  const stock = getStockById(skuId)
  const beforeQuantity = stock.quantity
  const changeQuantity = mode === 'increase' ? quantity : -quantity
  const afterQuantity = beforeQuantity + changeQuantity

  stock.quantity = afterQuantity
  stockLogs.unshift({
    id: Date.now(),
    skuId: stock.id,
    date: '2026-07-09',
    type: 'adjust',
    quantity: changeQuantity,
    beforeQuantity,
    afterQuantity,
    reason,
    operator,
    remark,
  })

  return stock
}

export function canManageSku() {
  return ['admin', 'warehouse'].includes(currentUser.role)
}

export function generateSkuCode() {
  const nextId = skuList.length + 1
  return `SKU${String(nextId).padStart(6, '0')}`
}

export function createSku(payload) {
  const skuCode = generateSkuCode()
  const sku = {
    id: Date.now(),
    skuCode,
    qrCode: skuCode,
    brand: payload.brand,
    model: payload.model,
    flex: payload.flex,
    blade: payload.blade,
    color: payload.color,
    hand: payload.hand,
    type: payload.type,
    status: 'active',
    remark: payload.remark || '',
  }

  skuList.unshift(sku)

  if (payload.firstStockIn && Number(payload.initialQuantity) > 0) {
    const quantity = Number(payload.initialQuantity)
    stockList.unshift({
      id: Date.now() + 1,
      skuId: sku.id,
      skuCode,
      brand: sku.brand,
      model: sku.model,
      flex: sku.flex,
      blade: sku.blade,
      color: sku.color,
      hand: sku.hand,
      quantity,
      batchNo: payload.batchNo || '20260709',
      productionDate: payload.productionDate || '2026-07-09',
      safetyStock: Number(payload.safetyStock || 0),
      supplier: payload.supplier || '',
      remark: payload.remark || '',
    })
    stockLogs.unshift({
      id: Date.now() + 2,
      skuId: sku.id,
      date: '2026-07-09',
      type: 'in',
      quantity,
      beforeQuantity: 0,
      afterQuantity: quantity,
      operator: currentUser.name,
      reason: '首次入库',
    })
  }

  return sku
}

export function updateSku(id, payload) {
  const sku = skuList.find((item) => item.id === Number(id))
  if (!sku) return undefined
  Object.assign(sku, payload)
  stockList
    .filter((stock) => stock.skuId === sku.id)
    .forEach((stock) => {
      Object.assign(stock, {
        brand: sku.brand,
        model: sku.model,
        flex: sku.flex,
        blade: sku.blade,
        color: sku.color,
        hand: sku.hand,
      })
    })
  return sku
}

export function disableSku(id) {
  const sku = skuList.find((item) => item.id === Number(id))
  if (sku) sku.status = 'disabled'
  return sku
}
