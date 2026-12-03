import { os } from '@orpc/server'
import * as z from 'zod'
import { LocalSettingsDTOSchema } from '../components'

export const getBrowser = os
  .route({
    method: 'GET',
    path: '/browser',
    tags: ['Browser'],
    summary: 'Searches for data (ie. customer, task, etc) and returns it in a tabular form.',
    description: 'Searches for data (ie. customer, task, etc) and returns it in a tabular form.',
  })
  .input(
    z.object({
      viewId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      additionalOrder: z.string().exactOptional(),
      useDeferredColumns: z.string().exactOptional(),
      maxRows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserCsv = os
  .route({
    method: 'GET',
    path: '/browser/csv',
    tags: ['Browser'],
    summary: 'Searches for data (ie. customer, task, etc) and returns it in a CSV form.',
    description: 'Searches for data (ie. customer, task, etc) and returns it in a CSV form.',
  })
  .input(
    z.object({
      viewId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      separator: z.string().exactOptional(),
      secondarySeparator: z.string().exactOptional(),
      additionalOrder: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsDetailsForClassName = os
  .route({
    method: 'GET',
    path: '/browser/views/details/for/{className}',
    tags: ['Browser'],
    summary: "Returns current view's detailed information, suitable for browser.",
    description: "Returns current view's detailed information, suitable for browser.",
  })
  .input(
    z.object({ className: z.string(), placeName: z.string().default('default').exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsDetailsForClassNameViewId = os
  .route({
    method: 'GET',
    path: '/browser/views/details/for/{className}/{viewId}',
    tags: ['Browser'],
    summary: "Returns view's detailed information, suitable for browser.",
    description: "Returns view's detailed information, suitable for browser.",
  })
  .input(
    z.object({
      className: z.string(),
      viewId: z.coerce.bigint().pipe(z.int64()),
      placeName: z.string().default('default').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBrowserViewsDetailsForClassNameViewId = os
  .route({
    method: 'POST',
    path: '/browser/views/details/for/{className}/{viewId}',
    tags: ['Browser'],
    summary:
      'Selects given view as current and returns its detailed information, suitable for browser.',
    description:
      'Selects given view as current and returns its detailed information, suitable for browser.',
    successStatus: 201,
  })
  .input(
    z.object({
      className: z.string(),
      viewId: z.coerce.bigint().pipe(z.int64()),
      'place name (denotes specific place in system with the table)': z
        .string()
        .default('default')
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsForClassName = os
  .route({
    method: 'GET',
    path: '/browser/views/for/{className}',
    tags: ['Browser'],
    summary: "Returns views' brief.",
    description: "Returns views' brief.",
  })
  .input(
    z.object({ className: z.string(), placeName: z.string().default('default').exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBrowserViewsForClassName = os
  .route({
    method: 'POST',
    path: '/browser/views/for/{className}',
    tags: ['Browser'],
    summary: 'Creates view for given class.',
    description: 'Creates view for given class.',
    successStatus: 201,
  })
  .input(z.object({ className: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewId = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}',
    tags: ['Browser'],
    summary: "Returns all view's information.",
    description: "Returns all view's information (ie. name, columns, filters, etc).",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewId = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}',
    tags: ['Browser'],
    summary: "Updates all view's information.",
    description: "Updates all view's information (ie. name, columns, filters, etc).",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBrowserViewsViewId = os
  .route({
    method: 'DELETE',
    path: '/browser/views/{viewId}',
    tags: ['Browser'],
    summary: 'Removes a view.',
    description: 'Removes a view. No content is returned upon success (204).',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdColumns = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/columns',
    tags: ['Browser'],
    summary: 'Returns columns defined in view.',
    description: 'Returns columns defined in view.',
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdColumns = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/columns',
    tags: ['Browser'],
    summary: 'Updates columns in view.',
    description: 'Updates columns in view.',
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBrowserViewsViewIdColumnsColumnName = os
  .route({
    method: 'DELETE',
    path: '/browser/views/{viewId}/columns/{columnName}',
    tags: ['Browser'],
    summary: 'Deletes a single column from view.',
    description: 'Deletes a single column from view.',
    successStatus: 204,
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdColumnsColumnNameSettings = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/columns/{columnName}/settings',
    tags: ['Browser'],
    summary: "Returns column's specific settings.",
    description:
      "Returns column's specific settings. For example when column describes money amount we can decide whether it should display currency or not.",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdColumnsColumnNameSettings = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/columns/{columnName}/settings',
    tags: ['Browser'],
    summary: "Updates column's specific settings.",
    description:
      "Updates column's specific settings. For example when column describes money amount we can decide whether it should display currency or not.",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdFilter = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/filter',
    tags: ['Browser'],
    summary: "Returns view's filter.",
    description: "Returns view's filter.",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdFilter = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/filter',
    tags: ['Browser'],
    summary: "Updates view's filter.",
    description: "Updates view's filter.",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdFilterFilterProperty = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/filter/{filterProperty}',
    tags: ['Browser'],
    summary: "Updates view's filter property.",
    description: "Updates view's filter property.",
  })
  .input(
    z.object({
      viewId: z.coerce.bigint().pipe(z.int64()),
      filterProperty: z.string(),
      name: z.string().exactOptional(),
      settings: z.object({}).exactOptional(),
      settingsPresent: z.boolean().exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdOrder = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/order',
    tags: ['Browser'],
    summary: "Returns view's order settings.",
    description: "Returns view's order settings.",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdOrder = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/order',
    tags: ['Browser'],
    summary: "Updates view's order settings.",
    description: "Updates view's order settings.",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdPermissions = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/permissions',
    tags: ['Browser'],
    summary: "Returns view's permissions.",
    description: "Returns view's permissions.",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdPermissions = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/permissions',
    tags: ['Browser'],
    summary: "Updates view's permissions.",
    description: "Updates view's permissions.",
  })
  .input(
    z.object({
      viewId: z.coerce.bigint().pipe(z.int64()),
      sharedGroups: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdSettings = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/settings',
    tags: ['Browser'],
    summary: "Returns view's settings.",
    description: "Returns view's settings (ie. name).",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdSettings = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/settings',
    tags: ['Browser'],
    summary: "Updates view's settings.",
    description: "Updates view's settings.",
  })
  .input(
    z.object({
      viewId: z.coerce.bigint().pipe(z.int64()),
      local: LocalSettingsDTOSchema.exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdSettingsLocal = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/settings/local',
    tags: ['Browser'],
    summary: "Returns view's local settings (for current user).",
    description: "Returns view's local settings (for current user).",
  })
  .input(z.object({ viewId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdSettingsLocal = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/settings/local',
    tags: ['Browser'],
    summary: "Updates view's local settings (for current user).",
    description: "Updates view's local settings (for current user).",
  })
  .input(
    z.object({
      viewId: z.coerce.bigint().pipe(z.int64()),
      maxLinesInRow: z.int32().exactOptional(),
      maxRows: z.int32().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
