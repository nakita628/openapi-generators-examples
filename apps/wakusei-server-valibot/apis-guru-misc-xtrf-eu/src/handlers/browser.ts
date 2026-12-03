import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      viewId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      additionalOrder: v.optional(v.string()),
      useDeferredColumns: v.optional(v.string()),
      maxRows: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
    v.object({
      viewId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      separator: v.optional(v.string()),
      secondarySeparator: v.optional(v.string()),
      additionalOrder: v.optional(v.string()),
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
    v.object({ className: v.string(), placeName: v.optional(v.optional(v.string(), 'default')) }),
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
    v.object({
      className: v.string(),
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      placeName: v.optional(v.optional(v.string(), 'default')),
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
    v.object({
      className: v.string(),
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'place name (denotes specific place in system with the table)': v.optional(
        v.optional(v.string(), 'default'),
      ),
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
    v.object({ className: v.string(), placeName: v.optional(v.optional(v.string(), 'default')) }),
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
  .input(v.object({ className: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewId = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}',
    tags: ['Browser'],
    summary: "Returns all view's information.",
    description: "Returns all view's information (ie. name, columns, filters, etc).",
  })
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewId = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}',
    tags: ['Browser'],
    summary: "Updates all view's information.",
    description: "Updates all view's information (ie. name, columns, filters, etc).",
  })
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdColumns = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/columns',
    tags: ['Browser'],
    summary: 'Returns columns defined in view.',
    description: 'Returns columns defined in view.',
  })
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdColumns = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/columns',
    tags: ['Browser'],
    summary: 'Updates columns in view.',
    description: 'Updates columns in view.',
  })
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      columnName: v.string(),
    }),
  )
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
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      columnName: v.string(),
    }),
  )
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
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      columnName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdFilter = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/filter',
    tags: ['Browser'],
    summary: "Returns view's filter.",
    description: "Returns view's filter.",
  })
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdFilter = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/filter',
    tags: ['Browser'],
    summary: "Updates view's filter.",
    description: "Updates view's filter.",
  })
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      filterProperty: v.string(),
      name: v.optional(v.string()),
      settings: v.optional(v.object({})),
      settingsPresent: v.optional(v.boolean()),
      type: v.optional(v.string()),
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
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBrowserViewsViewIdOrder = os
  .route({
    method: 'PUT',
    path: '/browser/views/{viewId}/order',
    tags: ['Browser'],
    summary: "Updates view's order settings.",
    description: "Updates view's order settings.",
  })
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrowserViewsViewIdPermissions = os
  .route({
    method: 'GET',
    path: '/browser/views/{viewId}/permissions',
    tags: ['Browser'],
    summary: "Returns view's permissions.",
    description: "Returns view's permissions.",
  })
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sharedGroups: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      local: v.optional(LocalSettingsDTOSchema),
      name: v.optional(v.string()),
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
  .input(
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      viewId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxLinesInRow: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      maxRows: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
