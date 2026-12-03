import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListVpcIngressConnectionsFilterSchema,
  ListVpcIngressConnectionsResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerListVpcIngressConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListVpcIngressConnections',
    description:
      'Return a list of App Runner VPC Ingress Connections in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(ListVpcIngressConnectionsFilterSchema).and(
        type('unknown').describe(
          'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
        ),
      ),
    }),
  )
  .output(ListVpcIngressConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
