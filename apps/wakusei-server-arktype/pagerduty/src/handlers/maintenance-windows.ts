import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'query?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'team_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'service_ids[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include[]?': type("'teams' | 'services' | 'users'"),
      'filter?': type("'past' | 'future' | 'ongoing' | 'open' | 'all'"),
    }),
  )
  .output(
    type(PaginationSchema).and(
      type({ maintenance_windows: type(MaintenanceWindowSchema).array() }),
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
  .input(type({ maintenance_window: MaintenanceWindowSchema }))
  .output(type({ maintenance_window: MaintenanceWindowSchema }))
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
  .input(type({ id: type('string'), 'include[]?': type("'teams' | 'services' | 'users'") }))
  .output(type({ maintenance_window: MaintenanceWindowSchema }))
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
  .input(type({ id: type('string'), maintenance_window: MaintenanceWindowSchema }))
  .output(type({ maintenance_window: MaintenanceWindowSchema }))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
