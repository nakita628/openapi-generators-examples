import { os } from '@orpc/server'
import { DescribeExportTasksRequestSchema, DescribeExportTasksResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks',
    description:
      'Retrieve status of one or more export tasks. You can retrieve the status of up to 100 export tasks.',
    successDescription: 'Success',
  })
  .input(DescribeExportTasksRequestSchema)
  .output(DescribeExportTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
