import { os } from '@orpc/server'
import {
  MetastoreV1DeleteTenantRequestSchema,
  MetastoreV1DeleteTenantResponseSchema,
  MetastoreV1GetTenantRequestSchema,
  MetastoreV1GetTenantResponseSchema,
  MetastoreV1GetTenantsRequestSchema,
  MetastoreV1GetTenantsResponseSchema,
} from '../components'

export const postMetastoreV1TenantServiceDeleteTenant = os
  .route({
    method: 'POST',
    path: '/metastore.v1.TenantService/DeleteTenant',
    tags: ['metastore.v1.TenantService'],
    summary: 'DeleteTenant',
    successDescription: 'Success',
  })
  .input(MetastoreV1DeleteTenantRequestSchema)
  .output(MetastoreV1DeleteTenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetastoreV1TenantServiceGetTenant = os
  .route({
    method: 'POST',
    path: '/metastore.v1.TenantService/GetTenant',
    tags: ['metastore.v1.TenantService'],
    summary: 'GetTenant',
    successDescription: 'Success',
  })
  .input(MetastoreV1GetTenantRequestSchema)
  .output(MetastoreV1GetTenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetastoreV1TenantServiceGetTenants = os
  .route({
    method: 'POST',
    path: '/metastore.v1.TenantService/GetTenants',
    tags: ['metastore.v1.TenantService'],
    summary: 'GetTenants',
    successDescription: 'Success',
  })
  .input(MetastoreV1GetTenantsRequestSchema)
  .output(MetastoreV1GetTenantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
