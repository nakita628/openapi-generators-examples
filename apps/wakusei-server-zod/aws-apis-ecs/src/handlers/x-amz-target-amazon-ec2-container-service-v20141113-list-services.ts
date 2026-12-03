import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LaunchTypeSchema,
  ListServicesResponseSchema,
  SchedulingStrategySchema,
  StringSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListServices',
    description:
      'Returns a list of services. You can filter the results by cluster, launch type, and scheduling strategy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      cluster: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
            }),
        )
        .exactOptional(),
      launchType: z
        .intersection(
          LaunchTypeSchema,
          z
            .any()
            .meta({
              description:
                'The launch type to use when filtering the <code>ListServices</code> results.',
            }),
        )
        .exactOptional(),
      schedulingStrategy: z
        .intersection(
          SchedulingStrategySchema,
          z
            .any()
            .meta({
              description:
                'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
