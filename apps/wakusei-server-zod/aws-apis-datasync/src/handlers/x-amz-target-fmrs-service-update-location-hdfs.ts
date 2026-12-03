import { os } from '@orpc/server'
import { UpdateLocationHdfsRequestSchema, UpdateLocationHdfsResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceUpdateLocationHdfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.UpdateLocationHdfs',
    description:
      'Updates some parameters of a previously created location for a Hadoop Distributed File System cluster.',
    successDescription: 'Success',
  })
  .input(UpdateLocationHdfsRequestSchema)
  .output(UpdateLocationHdfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
