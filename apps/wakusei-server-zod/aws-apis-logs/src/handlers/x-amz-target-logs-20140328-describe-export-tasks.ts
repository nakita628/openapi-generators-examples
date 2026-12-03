import { os } from '@orpc/server'
import { DescribeExportTasksRequestSchema, DescribeExportTasksResponseSchema } from '../components'

export const postXAmzTargetLogs20140328DescribeExportTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeExportTasks',
    description:
      'Lists the specified export tasks. You can list all your export tasks or filter the results based on task ID or task status.',
    successDescription: 'Success',
  })
  .input(DescribeExportTasksRequestSchema)
  .output(DescribeExportTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
