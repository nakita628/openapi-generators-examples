import { os } from '@orpc/server'
import { UpdateTaskRequestSchema, UpdateTaskResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceUpdateTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.UpdateTask',
    description: 'Updates the metadata associated with a task.',
    successDescription: 'Success',
  })
  .input(UpdateTaskRequestSchema)
  .output(UpdateTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
