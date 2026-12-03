import { os } from '@orpc/server'
import { OperationStatusSchema } from '../components'

export const postMakeProofreader = os
  .route({
    method: 'POST',
    path: '/make-proofreader',
    tags: ['User'],
    successDescription: 'Successful operation',
  })
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
