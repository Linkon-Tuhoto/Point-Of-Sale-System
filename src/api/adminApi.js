import api from "./axios";

export const adminApi = {
  stats: async () => (await api.get("/admin/stats")).data,

  businesses: async (params) => (await api.get("/admin/businesses", { params })).data,
  business: async (id) => (await api.get(`/admin/businesses/${id}`)).data,
  approve: async (id) => (await api.patch(`/admin/businesses/${id}/approve`, {})).data,
  reject: async (id, reason) => (await api.patch(`/admin/businesses/${id}/reject`, { reason })).data,
  suspend: async (id, reason) => (await api.patch(`/admin/businesses/${id}/suspend`, { reason })).data,
  reinstate: async (id) => (await api.patch(`/admin/businesses/${id}/reinstate`, {})).data,
  grantPlan: async (id, planKey, days) =>
    (await api.post(`/admin/businesses/${id}/grant-plan`, { planKey, days })).data,

  users: async (params) => (await api.get("/admin/users", { params })).data,
  setUserStatus: async (id, accountStatus) =>
    (await api.patch(`/admin/users/${id}/status`, { accountStatus })).data,

  plans: async () => (await api.get("/admin/plans")).data,
  updatePlan: async (id, values) => (await api.patch(`/admin/plans/${id}`, values)).data,
  createPlan: async (values) => (await api.post("/admin/plans", values)).data,

  audit: async (params) => (await api.get("/admin/audit", { params })).data,

  payments: async (params) => (await api.get("/admin/payments", { params })).data,
  verifyPayment: async (id, invoiceId) =>
    (await api.post(`/admin/payments/${id}/verify`, { invoiceId })).data,
};
