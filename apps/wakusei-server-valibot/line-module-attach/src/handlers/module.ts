import { os } from '@orpc/server'
import { AttachModuleResponseSchema } from '../components'

export const postModuleAuthV1Token = os
  .route({
    method: 'POST',
    path: '/module/auth/v1/token',
    tags: ['line-module-attach'],
    description: 'Attach by operation of the module channel provider',
  })
  .output(AttachModuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
