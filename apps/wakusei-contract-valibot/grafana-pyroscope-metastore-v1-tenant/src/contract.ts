import { oc } from '@orpc/contract'
import {
  MetastoreV1DeleteTenantRequestSchema,
  MetastoreV1DeleteTenantResponseSchema,
  MetastoreV1GetTenantRequestSchema,
  MetastoreV1GetTenantResponseSchema,
  MetastoreV1GetTenantsRequestSchema,
  MetastoreV1GetTenantsResponseSchema,
} from './components'

export const contract = {
  postMetastoreV1TenantServiceDeleteTenant: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.TenantService/DeleteTenant',
      tags: ['metastore.v1.TenantService'],
      summary: 'DeleteTenant',
      successDescription: 'Success',
    })
    .input(MetastoreV1DeleteTenantRequestSchema)
    .output(MetastoreV1DeleteTenantResponseSchema),
  postMetastoreV1TenantServiceGetTenant: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.TenantService/GetTenant',
      tags: ['metastore.v1.TenantService'],
      summary: 'GetTenant',
      successDescription: 'Success',
    })
    .input(MetastoreV1GetTenantRequestSchema)
    .output(MetastoreV1GetTenantResponseSchema),
  postMetastoreV1TenantServiceGetTenants: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.TenantService/GetTenants',
      tags: ['metastore.v1.TenantService'],
      summary: 'GetTenants',
      successDescription: 'Success',
    })
    .input(MetastoreV1GetTenantsRequestSchema)
    .output(MetastoreV1GetTenantsResponseSchema),
}
