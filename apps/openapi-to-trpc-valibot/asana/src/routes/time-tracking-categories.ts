import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const timeTrackingCategoriesRouter = t.router({
  getTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(
      v.object({
        time_tracking_category_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.picklist(['color', 'is_archived', 'name']))),
      }),
    )
    .output(v.partial(v.object({ data: TimeTrackingCategoryResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(
      v.object({
        time_tracking_category_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.picklist(['color', 'is_archived', 'name']))),
        data: v.optional(TimeTrackingCategoryUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TimeTrackingCategoryResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(
      v.object({ time_tracking_category_gid: v.string(), opt_pretty: v.optional(v.boolean()) }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries: t.procedure
    .input(
      v.object({
        time_tracking_category_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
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
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(TimeTrackingEntryCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingCategories: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        workspace: v.string(),
        is_archived: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(v.picklist(['color', 'is_archived', 'name', 'offset', 'path', 'uri'])),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(TimeTrackingCategoryCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeTrackingCategories: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.picklist(['color', 'is_archived', 'name'])),
          data: TimeTrackingCategoryCreateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: TimeTrackingCategoryResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
