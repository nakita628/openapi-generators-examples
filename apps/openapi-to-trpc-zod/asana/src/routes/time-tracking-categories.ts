import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const timeTrackingCategoriesRouter = t.router({
  getTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(
      z.object({
        time_tracking_category_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.enum(['color', 'is_archived', 'name'])).exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(
      z.object({
        time_tracking_category_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.enum(['color', 'is_archived', 'name'])).exactOptional(),
        data: TimeTrackingCategoryUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimeTrackingCategoriesTimeTrackingCategoryGid: t.procedure
    .input(
      z.object({ time_tracking_category_gid: z.string(), opt_pretty: z.boolean().exactOptional() }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries: t.procedure
    .input(
      z.object({
        time_tracking_category_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingCategories: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        workspace: z.string(),
        is_archived: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(z.enum(['color', 'is_archived', 'name', 'offset', 'path', 'uri']))
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimeTrackingCategoryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeTrackingCategories: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.enum(['color', 'is_archived', 'name'])).exactOptional(),
        data: TimeTrackingCategoryCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
