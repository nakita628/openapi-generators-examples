import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'cluster?': type(StringSchema).and(
        type('unknown').describe(
          'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
        ),
      ),
      'launchType?': type(LaunchTypeSchema).and(
        type('unknown').describe(
          'The launch type to use when filtering the <code>ListServices</code> results.',
        ),
      ),
      'schedulingStrategy?': type(SchedulingStrategySchema).and(
        type('unknown').describe(
          'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
        ),
      ),
    }),
  )
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
