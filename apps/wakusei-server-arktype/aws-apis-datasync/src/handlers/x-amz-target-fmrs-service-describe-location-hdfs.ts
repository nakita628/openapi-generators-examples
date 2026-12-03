import { os } from '@orpc/server'
import {
  DescribeLocationHdfsRequestSchema,
  DescribeLocationHdfsResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationHdfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationHdfs',
    description:
      'Returns metadata, such as the authentication information about the Hadoop Distributed File System (HDFS) location. ',
    successDescription: 'Success',
  })
  .input(DescribeLocationHdfsRequestSchema)
  .output(DescribeLocationHdfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
