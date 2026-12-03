import { os } from '@orpc/server'
import { TenantModelGetSchema, TenantModelPatchSchema } from '../components'

export const deleteTenant = os
  .route({
    method: 'DELETE',
    path: '/tenant',
    tags: ['tenant'],
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantActivate = os
  .route({
    method: 'PATCH',
    path: '/tenant/activate',
    tags: ['tenant'],
    successDescription: 'Success',
  })
  .input(TenantModelPatchSchema)
  .output(TenantModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
