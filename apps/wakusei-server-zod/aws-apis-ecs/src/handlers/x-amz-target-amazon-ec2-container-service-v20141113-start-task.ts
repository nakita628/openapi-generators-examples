import { os } from '@orpc/server'
import { StartTaskRequestSchema, StartTaskResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113StartTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.StartTask',
    description:
      '<p>Starts a new task from the specified task definition on the specified container instance or instances.</p> <note> <p>Starting April 15, 2023, Amazon Web Services will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p> </note> <p>Alternatively, you can use <a>RunTask</a> to place tasks for you. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/scheduling_tasks.html">Scheduling Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(StartTaskRequestSchema)
  .output(StartTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
