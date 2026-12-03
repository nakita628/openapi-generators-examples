import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListMonitoredResourcesResponseSchema,
  ResourcePermissionSchema,
  ResourceTypeFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const monitoredResourcesRouter = t.router({
  postMonitoredResources: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .object({
            ResourcePermission: z
              .intersection(
                ResourcePermissionSchema,
                z.any().meta({ description: ' The permission status of a resource. ' }),
              )
              .exactOptional(),
            ResourceTypeFilters: z
              .intersection(
                ResourceTypeFiltersSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The type of resource that you wish to retrieve, such as log groups. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
          })
          .exactOptional(),
      }),
    )
    .output(ListMonitoredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
