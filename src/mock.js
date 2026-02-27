export const MENU_TREE = [
  {
    id: 1, name: '热菜',
    children: [
      {
        id: 11, name: '家常菜',
        items: [
          { id: 101, name: '红烧肉', desc: '肥而不腻，入口即化', price: 48, image: 'https://images.unsplash.com/photo-1560717845-968823efbee1?w=300&q=80' },
          { id: 102, name: '鱼香肉丝', desc: '经典川菜，酸甜微辣', price: 28, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=300&q=80' },
          { id: 103, name: '宫保鸡丁', desc: '花生香脆，鲜嫩可口', price: 32, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=300&q=80' },
          { id: 104, name: '麻婆豆腐', desc: '麻辣鲜香，嫩滑豆腐', price: 22, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&q=80' },
        ],
      },
      {
        id: 12, name: '海鲜',
        items: [
          { id: 105, name: '清蒸鲈鱼', desc: '新鲜鲈鱼，鲜嫩清甜', price: 68, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&q=80' },
          { id: 106, name: '蒜蓉虾', desc: '蒜香浓郁，虾肉弹牙', price: 58, image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300&q=80' },
          { id: 107, name: '葱姜炒蟹', desc: '鲜活螃蟹，葱姜提鲜', price: 88, image: 'https://images.unsplash.com/photo-1550172560-f6a9cc5ad4f8?w=300&q=80' },
        ],
      },
    ],
  },
  {
    id: 2, name: '凉菜',
    children: [
      {
        id: 21, name: '凉拌类',
        items: [
          { id: 201, name: '凉拌黄瓜', desc: '清脆爽口，蒜香十足', price: 12, image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=300&q=80' },
          { id: 202, name: '夫妻肺片', desc: '麻辣鲜香，经典凉菜', price: 26, image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80' },
          { id: 203, name: '口水鸡', desc: '鸡肉嫩滑，红油飘香', price: 32, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c2?w=300&q=80' },
        ],
      },
    ],
  },
  {
    id: 3, name: '主食',
    children: [
      {
        id: 31, name: '米饭面食',
        items: [
          { id: 301, name: '白米饭', desc: '香糯软饭', price: 3, image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=300&q=80' },
          { id: 302, name: '蛋炒饭', desc: '粒粒分明，蛋香浓郁', price: 16, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&q=80' },
          { id: 303, name: '阳春面', desc: '清汤细面，葱香扑鼻', price: 12, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80' },
          { id: 304, name: '牛肉拉面', desc: '手工拉面，牛肉浓汤', price: 22, image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=300&q=80' },
        ],
      },
    ],
  },
  {
    id: 4, name: '饮品',
    children: [
      {
        id: 41, name: '冷饮',
        items: [
          { id: 401, name: '可乐', desc: '冰镇可口可乐', price: 8, image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=300&q=80' },
          { id: 402, name: '橙汁', desc: '鲜榨橙汁，维C满满', price: 15, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&q=80' },
          { id: 403, name: '柠檬水', desc: '清新解腻，微酸爽口', price: 12, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&q=80' },
        ],
      },
      {
        id: 42, name: '热饮',
        items: [
          { id: 404, name: '普洱茶', desc: '醇厚回甘，解腻助消化', price: 18, image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&q=80' },
          { id: 405, name: '菊花茶', desc: '清热去火，淡雅清香', price: 15, image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300&q=80' },
        ],
      },
    ],
  },
]

export const MOCK_ORDERS = [
  {
    orderId: 'ORD1740000001', orderNo: 'ORD1740000001',
    tableNo: '3', createTime: '2026-02-25 12:30',
    status: '已完成', statusCode: 2, total: '128.00',
    items: [
      { name: '红烧肉', count: 1, price: 48 },
      { name: '宫保鸡丁', count: 2, price: 32 },
      { name: '白米饭', count: 2, price: 3 },
      { name: '可乐', count: 2, price: 8 },
    ],
  },
  {
    orderId: 'ORD1740000002', orderNo: 'ORD1740000002',
    tableNo: '5', createTime: '2026-02-26 18:15',
    status: '已完成', statusCode: 2, total: '86.00',
    items: [
      { name: '清蒸鲈鱼', count: 1, price: 68 },
      { name: '凉拌黄瓜', count: 1, price: 12 },
      { name: '白米饭', count: 2, price: 3 },
    ],
  },
  {
    orderId: 'ORD1740000003', orderNo: 'ORD1740000003',
    tableNo: '2', createTime: '2026-02-27 11:45',
    status: '进行中', statusCode: 1, total: '74.00',
    items: [
      { name: '麻婆豆腐', count: 1, price: 22 },
      { name: '蒜蓉虾', count: 1, price: 58 },
      { name: '白米饭', count: 2, price: 3 },
    ],
  },
]

export const RECHARGE_PACKAGES = [
  { id: 1, amount: 50, bonus: 0, label: '¥50' },
  { id: 2, amount: 100, bonus: 10, label: '¥100 送10' },
  { id: 3, amount: 200, bonus: 30, label: '¥200 送30' },
  { id: 4, amount: 500, bonus: 100, label: '¥500 送100' },
]
