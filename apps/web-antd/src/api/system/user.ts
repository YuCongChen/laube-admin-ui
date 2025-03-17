import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace SystemUserApi {
  export interface SystemUser {
    [key: string]: any;
    username: string;
    realName: string;
    password: string;
    phone: string;
    email: string;
    status: number;
    remark: string;
    createdAt: string;
    updatedAt: string;
  }
}

export const getUserPage = (params: Recordable<any>) => {
  return requestClient.get('/system/user/page', { params });
};

export const createUser = (data: Recordable<any>) => {
  return requestClient.post('/system/user/create', data);
};

export const updateUser = (id: string, data: Recordable<any>) => {
  return requestClient.post(`/system/user/update/${id}`, data);
};

export const deleteUser = (id: string) => {
  return requestClient.delete(`/system/user/delete/${id}`);
};
