import { os } from '@orpc/server'
import { CreateLocationHdfsRequestSchema, CreateLocationHdfsResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceCreateLocationHdfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationHdfs',
    description: 'Creates an endpoint for a Hadoop Distributed File System (HDFS). ',
    successDescription: 'Success',
  })
  .input(CreateLocationHdfsRequestSchema)
  .output(CreateLocationHdfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
