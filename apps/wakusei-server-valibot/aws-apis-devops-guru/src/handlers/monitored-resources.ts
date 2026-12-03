import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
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
      ),
    }),
  )
  .output(ListMonitoredResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
