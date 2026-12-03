import { os } from '@orpc/server'
import { DescribeTasksRequestSchema, DescribeTasksResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTasks',
    description:
      '<p>Describes a specified task or tasks.</p> <p>Currently, stopped tasks appear in the returned results for at least one hour.</p> <p>If you have tasks with tags, and then delete the cluster, the tagged tasks are returned in the response. If you create a new cluster with the same name as the deleted cluster, the tagged tasks are not included in the response.</p>',
    successDescription: 'Success',
  })
  .input(DescribeTasksRequestSchema)
  .output(DescribeTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
