import { os } from '@orpc/server'
import { OperationStatusSchema } from '../components'

export const postDowngradeProofreader = os
  .route({
    method: 'POST',
    path: '/downgrade-proofreader',
    tags: ['User'],
    successDescription: 'Successful operation',
  })
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
