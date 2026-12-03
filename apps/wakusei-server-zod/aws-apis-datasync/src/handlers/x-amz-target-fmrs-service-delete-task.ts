import { os } from '@orpc/server'
import { DeleteTaskRequestSchema, DeleteTaskResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDeleteTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DeleteTask',
    description: 'Deletes an DataSync task.',
    successDescription: 'Success',
  })
  .input(DeleteTaskRequestSchema)
  .output(DeleteTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
