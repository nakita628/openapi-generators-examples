import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.intersect([
          ListServiceInstancesFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
            ),
          ),
        ]),
      ),
      serviceName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the service that the service instance belongs to.'),
          ),
        ]),
      ),
      sortBy: v.optional(
        v.intersect([
          ListServiceInstancesSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
            ),
          ),
        ]),
      ),
      sortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>'),
          ),
        ]),
      ),
    }),
  )
  .output(ListServiceInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
