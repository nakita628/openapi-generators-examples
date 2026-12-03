import { os } from '@orpc/server'
import {
  DescribeTaskDefinitionRequestSchema,
  DescribeTaskDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTaskDefinition',
    description:
      '<p>Describes a task definition. You can specify a <code>family</code> and <code>revision</code> to find information about a specific task definition, or you can simply specify the family to find the latest <code>ACTIVE</code> revision in that family.</p> <note> <p>You can only describe <code>INACTIVE</code> task definitions while an active task or service references them.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeTaskDefinitionRequestSchema)
  .output(DescribeTaskDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
