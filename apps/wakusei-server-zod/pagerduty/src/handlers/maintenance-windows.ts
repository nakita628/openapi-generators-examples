import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      'team_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'service_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'include[]': z.enum(['teams', 'services', 'users']).exactOptional(),
      filter: z.enum(['past', 'future', 'ongoing', 'open', 'all']).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ maintenance_windows: z.array(MaintenanceWindowSchema) }),
    ),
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
  .input(z.object({ maintenance_window: MaintenanceWindowSchema }))
  .output(z.object({ maintenance_window: MaintenanceWindowSchema }))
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
    z.object({
      id: z.string(),
      'include[]': z.enum(['teams', 'services', 'users']).exactOptional(),
    }),
  )
  .output(z.object({ maintenance_window: MaintenanceWindowSchema }))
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
  .input(z.object({ id: z.string(), maintenance_window: MaintenanceWindowSchema }))
  .output(z.object({ maintenance_window: MaintenanceWindowSchema }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
