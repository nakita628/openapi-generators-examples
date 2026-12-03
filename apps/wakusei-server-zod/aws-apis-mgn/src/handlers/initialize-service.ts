import { os } from '@orpc/server'
import { InitializeServiceResponseSchema } from '../components'

export const postInitializeService = os
  .route({
    method: 'POST',
    path: '/InitializeService',
    description: 'Initialize Application Migration Service.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .output(InitializeServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
