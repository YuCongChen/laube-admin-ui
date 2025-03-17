import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      order: 1,
      title: '系统管理',
      authority: ['system'],
    },
    name: 'System',
    path: '/system',
    children: [
      {
        name: 'User',
        path: '/system/user',
        component: () => import('#/views/system/user/index.vue'),
        meta: {
          title: '用户管理',
          authority: ['system:user:page'],
        },
      },
      {
        name: 'Role',
        path: '/system/role',
        component: () => import('#/views/system/role/index.vue'),
        meta: {
          title: '角色管理',
          authority: ['system:role:page'],
        },
      },
      {
        name: 'Menu',
        path: '/system/menu',
        component: () => import('#/views/system/menu/index.vue'),
        meta: {
          title: '菜单管理',
          authority: ['system:menu:page'],
        },
      },
      {
        name: 'Auth',
        path: '/system/auth',
        component: () => import('#/views/system/auth/index.vue'),
        meta: {
          title: '权限测试',
          authority: ['system:auth:page'],
        },
      },
    ],
  },
];

export default routes;
