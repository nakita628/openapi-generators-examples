import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListServiceInstancesFilterListSchema,
  ListServiceInstancesOutputSchema,
  ListServiceInstancesSortBySchema,
  ResourceNameSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720ListServiceInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServiceInstances',
    description:
      'List service instances with summary data. This action lists service instances of all services in the Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .intersection(
          ListServiceInstancesFilterListSchema,
          z
            .any()
            .meta({
              description:
                'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
            }),
        )
        .exactOptional(),
      serviceName: z
        .intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({ description: 'The name of the service that the service instance belongs to.' }),
        )
        .exactOptional(),
      sortBy: z
        .intersection(
          ListServiceInstancesSortBySchema,
          z
            .any()
            .meta({
              description:
                '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
            }),
        )
        .exactOptional(),
      sortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description: '<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListServiceInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
