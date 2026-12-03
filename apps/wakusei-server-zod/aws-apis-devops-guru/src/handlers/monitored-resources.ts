import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListMonitoredResourcesResponseSchema,
  ResourcePermissionSchema,
  ResourceTypeFiltersSchema,
} from '../components'

export const postMonitoredResources = os
  .route({
    method: 'POST',
    path: '/monitoredResources',
    description:
      ' Returns the list of all log groups that are being monitored and tagged by DevOps Guru. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
