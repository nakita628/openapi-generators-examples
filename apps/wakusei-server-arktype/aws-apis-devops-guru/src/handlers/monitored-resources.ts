import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type({
        'ResourcePermission?': type(ResourcePermissionSchema).and(
          type('unknown').describe(' The permission status of a resource. '),
        ),
        'ResourceTypeFilters?': type(ResourceTypeFiltersSchema).and(
          type('unknown').describe(
            ' The type of resource that you wish to retrieve, such as log groups. ',
          ),
        ),
      }).describe(
        ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
      ),
    }),
  )
  .output(ListMonitoredResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
