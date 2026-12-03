import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetastoreV1TenantServiceDeleteTenant =
  os.postMetastoreV1TenantServiceDeleteTenant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetastoreV1TenantServiceGetTenant =
  os.postMetastoreV1TenantServiceGetTenant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetastoreV1TenantServiceGetTenants =
  os.postMetastoreV1TenantServiceGetTenants.handler(async ({ input }) => { throw new Error('Not implemented') })
