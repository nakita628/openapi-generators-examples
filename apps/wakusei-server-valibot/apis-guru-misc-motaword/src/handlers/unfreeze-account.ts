import { os } from '@orpc/server'
import { OperationStatusSchema } from '../components'

export const postUnfreezeAccount = os
  .route({
    method: 'POST',
    path: '/unfreeze-account',
    tags: ['User'],
    summary: 'Defreeze your account',
    description: 'Reactive your account to start receiving notifications.',
    successDescription: 'Successful operation',
  })
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
