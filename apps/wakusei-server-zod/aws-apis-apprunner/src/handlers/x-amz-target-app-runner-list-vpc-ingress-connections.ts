import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          ListVpcIngressConnectionsFilterSchema,
          z
            .any()
            .meta({
              description:
                'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListVpcIngressConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
