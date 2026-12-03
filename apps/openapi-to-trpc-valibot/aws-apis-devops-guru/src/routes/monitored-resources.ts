import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListMonitoredResourcesResponseSchema,
  ResourcePermissionSchema,
  ResourceTypeFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const monitoredResourcesRouter = t.router({
  postMonitoredResources: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.pipe(
            v.partial(
              v.object({
                ResourcePermission: v.intersect([
                  ResourcePermissionSchema,
                  v.pipe(v.any(), v.description(' The permission status of a resource. ')),
                ]),
                ResourceTypeFilters: v.intersect([
                  ResourceTypeFiltersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The type of resource that you wish to retrieve, such as log groups. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
            ),
          ),
        }),
      ),
    )
    .output(ListMonitoredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
