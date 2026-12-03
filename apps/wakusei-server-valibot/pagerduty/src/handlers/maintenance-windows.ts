import { os } from '@orpc/server'
import * as v from 'valibot'
import { MaintenanceWindowSchema, PaginationSchema } from '../components'

export const getMaintenanceWindows = os
  .route({
    method: 'GET',
    path: '/maintenance_windows',
    tags: ['Maintenance Windows'],
    summary: 'List maintenance windows',
    description:
      'List existing maintenance windows, optionally filtered by service and/or team, or whether they are from the past, present or future.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'A paginated array of maintenance windows.',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'team_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'service_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'include[]': v.optional(v.picklist(['teams', 'services', 'users'])),
      filter: v.optional(v.picklist(['past', 'future', 'ongoing', 'open', 'all'])),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.object({ maintenance_windows: v.array(MaintenanceWindowSchema) }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMaintenanceWindows = os
  .route({
    method: 'POST',
    path: '/maintenance_windows',
    tags: ['Maintenance Windows'],
    summary: 'Create a maintenance window',
    description:
      'Create a new maintenance window for the specified services. No new incidents will be created for a service that is in maintenance.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 201,
    successDescription: 'The maintenance window that was created.',
  })
  .input(v.object({ maintenance_window: MaintenanceWindowSchema }))
  .output(v.object({ maintenance_window: MaintenanceWindowSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMaintenanceWindowsId = os
  .route({
    method: 'GET',
    path: '/maintenance_windows/{id}',
    tags: ['Maintenance Windows'],
    summary: 'Get a maintenance window',
    description:
      'Get an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The maintenance window that was updated.',
  })
  .input(
    v.object({
      id: v.string(),
      'include[]': v.optional(v.picklist(['teams', 'services', 'users'])),
    }),
  )
  .output(v.object({ maintenance_window: MaintenanceWindowSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMaintenanceWindowsId = os
  .route({
    method: 'PUT',
    path: '/maintenance_windows/{id}',
    tags: ['Maintenance Windows'],
    summary: 'Update a maintenance window',
    description:
      'Update an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The maintenance window that was updated.',
  })
  .input(v.object({ id: v.string(), maintenance_window: MaintenanceWindowSchema }))
  .output(v.object({ maintenance_window: MaintenanceWindowSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceWindowsId = os
  .route({
    method: 'DELETE',
    path: '/maintenance_windows/{id}',
    tags: ['Maintenance Windows'],
    summary: 'Delete or end a maintenance window',
    description:
      "Delete an existing maintenance window if it's in the future, or end it if it's currently on-going. If the maintenance window has already ended it cannot be deleted.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n",
    successStatus: 204,
    successDescription: 'The maintenance window was deleted successfully.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
