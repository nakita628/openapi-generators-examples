import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      time_tracking_category_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['color', 'is_archived', 'name'])),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TimeTrackingCategoryResponseSchema })))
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
    v.object({
      time_tracking_category_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['color', 'is_archived', 'name'])),
        ),
      ),
      data: v.optional(TimeTrackingCategoryUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TimeTrackingCategoryResponseSchema })))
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
    v.object({
      time_tracking_category_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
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
    v.object({
      time_tracking_category_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      start_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'attributable_to',
              'attributable_to.name',
              'attributable_to.resource_subtype',
              'categories',
              'categories.color',
              'categories.name',
              'created_by',
              'created_by.name',
              'duration_minutes',
              'entered_on',
              'offset',
              'path',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(TimeTrackingEntryCompactSchema), next_page: NextPageSchema }),
    ),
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      workspace: v.string(),
      is_archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['color', 'is_archived', 'name', 'offset', 'path', 'uri'])),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(TimeTrackingCategoryCompactSchema), next_page: NextPageSchema }),
    ),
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['color', 'is_archived', 'name'])),
        ),
      ),
      data: v.optional(TimeTrackingCategoryCreateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TimeTrackingCategoryResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
