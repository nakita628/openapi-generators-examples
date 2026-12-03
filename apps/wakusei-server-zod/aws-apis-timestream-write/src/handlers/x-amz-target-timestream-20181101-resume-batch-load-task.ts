import { os } from '@orpc/server'
import { ResumeBatchLoadTaskRequestSchema, ResumeBatchLoadTaskResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ResumeBatchLoadTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ResumeBatchLoadTask',
    description: ' ',
    successDescription: 'Success',
  })
  .input(ResumeBatchLoadTaskRequestSchema)
  .output(ResumeBatchLoadTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
