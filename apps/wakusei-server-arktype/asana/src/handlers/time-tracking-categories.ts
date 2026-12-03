import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingCategoryCreateRequestSchema,
  TimeTrackingCategoryResponseSchema,
  TimeTrackingCategoryUpdateRequestSchema,
  TimeTrackingEntryCompactSchema,
} from '../components'

export const getTimeTrackingCategoriesTimeTrackingCategoryGid = os
  .route({
    method: 'GET',
    path: '/time_tracking_categories/{time_tracking_category_gid}',
    tags: ['Time tracking categories'],
    summary: 'Get a time tracking category',
    description:
      '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns the complete time tracking category record for a single time tracking category.',
    successDescription: 'Successfully retrieved the requested time tracking category.',
  })
  .input(
    type({
      time_tracking_category_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'is_archived' | 'name'").array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': TimeTrackingCategoryResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTimeTrackingCategoriesTimeTrackingCategoryGid = os
  .route({
    method: 'PUT',
    path: '/time_tracking_categories/{time_tracking_category_gid}',
    tags: ['Time tracking categories'],
    summary: 'Update a time tracking category',
    description:
      '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nUpdates the properties of a time tracking category. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated time tracking category record.',
    successDescription: 'Successfully updated the time tracking category.',
  })
  .input(
    type({
      time_tracking_category_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'is_archived' | 'name'").array(),
        ),
      ),
      'data?': TimeTrackingCategoryUpdateRequestSchema,
    }),
  )
  .output(type({ 'data?': TimeTrackingCategoryResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTimeTrackingCategoriesTimeTrackingCategoryGid = os
  .route({
    method: 'DELETE',
    path: '/time_tracking_categories/{time_tracking_category_gid}',
    tags: ['Time tracking categories'],
    summary: 'Delete a time tracking category',
    description:
      '<b>Required scope: </b><code>time_tracking_categories:delete</code>\n\nDeletes a specific, existing time tracking category.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified time tracking category.',
  })
  .input(
    type({
      time_tracking_category_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries = os
  .route({
    method: 'GET',
    path: '/time_tracking_categories/{time_tracking_category_gid}/time_tracking_entries',
    tags: ['Time tracking categories'],
    summary: 'Get time tracking entries for a time tracking category',
    description:
      '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking entries filtered by a given time tracking category.',
    successDescription: 'Successfully retrieved the requested time tracking entries.',
  })
  .input(
    type({
      time_tracking_category_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'attributable_to' | 'attributable_to.name' | 'attributable_to.resource_subtype' | 'categories' | 'categories.color' | 'categories.name' | 'created_by' | 'created_by.name' | 'duration_minutes' | 'entered_on' | 'offset' | 'path' | 'uri'",
          ).array(),
        ),
      ),
    }),
  )
  .output(
    type({ 'data?': type(TimeTrackingEntryCompactSchema).array(), 'next_page?': NextPageSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimeTrackingCategories = os
  .route({
    method: 'GET',
    path: '/time_tracking_categories',
    tags: ['Time tracking categories'],
    summary: 'Get time tracking categories for a workspace',
    description:
      '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking categories for a given workspace.',
    successDescription: 'Successfully retrieved the requested time tracking categories.',
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      workspace: type('string'),
      'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'is_archived' | 'name' | 'offset' | 'path' | 'uri'").array(),
        ),
      ),
    }),
  )
  .output(
    type({
      'data?': type(TimeTrackingCategoryCompactSchema).array(),
      'next_page?': NextPageSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimeTrackingCategories = os
  .route({
    method: 'POST',
    path: '/time_tracking_categories',
    tags: ['Time tracking categories'],
    summary: 'Create a time tracking category',
    description:
      '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nCreates a new time tracking category in a given workspace.\n\nReturns the record of the newly created time tracking category.',
    successStatus: 201,
    successDescription: 'Successfully created a time tracking category.',
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'is_archived' | 'name'").array(),
        ),
      ),
      'data?': TimeTrackingCategoryCreateRequestSchema,
    }),
  )
  .output(type({ 'data?': TimeTrackingCategoryResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
