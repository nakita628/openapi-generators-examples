import { os } from '@orpc/server'
import { OperationStatusSchema } from '../components'

export const postFreezeAccount = os
  .route({
    method: 'POST',
    path: '/freeze-account',
    tags: ['User'],
    summary: 'Freeze account',
    description:
      'Freeze your account temporarily, especially to stop receiving project notifications.',
    successDescription: 'Successful operation',
  })
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
