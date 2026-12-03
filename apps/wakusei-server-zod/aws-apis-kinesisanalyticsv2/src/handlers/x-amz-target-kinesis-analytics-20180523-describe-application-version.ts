import { os } from '@orpc/server'
import {
  DescribeApplicationVersionRequestSchema,
  DescribeApplicationVersionResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523DescribeApplicationVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion',
    description:
      '<p>Provides a detailed description of a specified version of the application. To see a list of all the versions of an application, invoke the <a>ListApplicationVersions</a> operation.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeApplicationVersionRequestSchema)
  .output(DescribeApplicationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
