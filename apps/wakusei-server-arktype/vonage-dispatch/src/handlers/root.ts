import { os } from '@orpc/server'
import { CreateWorkflowSchema, ResponseSchema } from '../components'

export const post = os
  .route({
    method: 'POST',
    path: '/',
    summary: 'Create a workflow',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(CreateWorkflowSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
