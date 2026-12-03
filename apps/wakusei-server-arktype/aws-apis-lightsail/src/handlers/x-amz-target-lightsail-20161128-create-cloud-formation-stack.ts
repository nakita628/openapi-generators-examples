import { os } from '@orpc/server'
import {
  CreateCloudFormationStackRequestSchema,
  CreateCloudFormationStackResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateCloudFormationStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack',
    description:
      '<p>Creates an AWS CloudFormation stack, which creates a new Amazon EC2 instance from an exported Amazon Lightsail snapshot. This operation results in a CloudFormation stack record that can be used to track the AWS CloudFormation stack created. Use the <code>get cloud formation stack records</code> operation to get a list of the CloudFormation stacks created.</p> <important> <p>Wait until after your new Amazon EC2 instance is created before running the <code>create cloud formation stack</code> operation again with the same export snapshot record.</p> </important>',
    successDescription: 'Success',
  })
  .input(CreateCloudFormationStackRequestSchema)
  .output(CreateCloudFormationStackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
