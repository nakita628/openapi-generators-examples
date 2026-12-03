import { os } from '@orpc/server'
import { DeleteRunRequestSchema, DeleteRunResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteRun',
    description:
      '<p>Deletes the run, given the run ARN.</p> <p> Deleting this resource does not stop an in-progress run.</p>',
    successDescription: 'Success',
  })
  .input(DeleteRunRequestSchema)
  .output(DeleteRunResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
