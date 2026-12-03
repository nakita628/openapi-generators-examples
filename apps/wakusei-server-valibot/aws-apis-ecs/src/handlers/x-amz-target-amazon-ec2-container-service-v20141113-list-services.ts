import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      cluster: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
            ),
          ),
        ]),
      ),
      launchType: v.optional(
        v.intersect([
          LaunchTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The launch type to use when filtering the <code>ListServices</code> results.',
            ),
          ),
        ]),
      ),
      schedulingStrategy: v.optional(
        v.intersect([
          SchedulingStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
