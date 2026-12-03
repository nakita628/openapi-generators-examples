import { os } from '@orpc/server'
import { CreateTaskRequestSchema, CreateTaskResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceCreateTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateTask',
    description:
      '<p>Configures a task, which defines where and how DataSync transfers your data.</p> <p>A task includes a source location, a destination location, and the preferences for how and when you want to transfer your data (such as bandwidth limits, scheduling, among other options).</p>',
    successDescription: 'Success',
  })
  .input(CreateTaskRequestSchema)
  .output(CreateTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
