import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListServiceInstancesFilterListSchema,
  ListServiceInstancesOutputSchema,
  ListServiceInstancesSortBySchema,
  ResourceNameSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceInstancesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceInstances: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.intersect([
            ListServiceInstancesFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
              ),
            ),
          ]),
          serviceName: v.intersect([
            ResourceNameSchema,
            v.pipe(
              v.any(),
              v.description('The name of the service that the service instance belongs to.'),
            ),
          ]),
          sortBy: v.intersect([
            ListServiceInstancesSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
              ),
            ),
          ]),
          sortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListServiceInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
