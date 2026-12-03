import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      time_tracking_category_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'is_archived', 'name'])),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }))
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
    z.object({
      time_tracking_category_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'is_archived', 'name'])),
          ),
        )
        .exactOptional(),
      data: TimeTrackingCategoryUpdateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }))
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
    z.object({
      time_tracking_category_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      time_tracking_category_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      start_date: z.iso.date().exactOptional(),
      end_date: z.iso.date().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(TimeTrackingEntryCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      workspace: z.string(),
      is_archived: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'is_archived', 'name', 'offset', 'path', 'uri'])),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(TimeTrackingCategoryCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'is_archived', 'name'])),
          ),
        )
        .exactOptional(),
      data: TimeTrackingCategoryCreateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
