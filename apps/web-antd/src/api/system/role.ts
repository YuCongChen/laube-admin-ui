import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace SystemRoleApi {
  export interface SystemRole {
    [key: string]: any;
    name: string;
    status: number;
    description: string;
    createdAt: string;
    updatedAt: string;
  }
}

export const getRolePage = (params: Recordable<any>) => {
  return requestClient.get('/system/role/page', { params });
};

export const getRoleList = () => {
  return requestClient.get('/system/role/list');
};

export const getRoleInfo = (id: string) => {
  return requestClient.get(`/system/role/info/${id}`);
};

export const createRole = (data: Recordable<any>) => {
  return requestClient.post('/system/role/create', data);
};

export const updateRole = (id: string, data: Recordable<any>) => {
  return requestClient.post(`/system/role/update/${id}`, data);
};

export const deleteRole = (id: string) => {
  return requestClient.delete(`/system/role/delete/${id}`);
};
