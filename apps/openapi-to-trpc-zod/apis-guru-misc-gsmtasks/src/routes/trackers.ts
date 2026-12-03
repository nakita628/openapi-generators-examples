import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedTrackerListSchema, TaskStateEnumSchema, TrackerSchema } from '../components'

const t = initTRPC.create()

export const trackersRouter = t.router({
  getTrackers: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTrackerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackers: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        active_states: z.array(TaskStateEnumSchema).exactOptional(),
        active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        autozoom: z.boolean().exactOptional(),
        created_by: z.url().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        max_zoom_level: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        queued_states: z.array(TaskStateEnumSchema).exactOptional(),
        reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reviews_allowed: z.boolean().exactOptional(),
        show_call_action: z.boolean().exactOptional(),
        show_destination: z.boolean().exactOptional(),
        show_driver_info: z.boolean().exactOptional(),
        show_eta: z.boolean().exactOptional(),
        show_logo: z.boolean().exactOptional(),
        show_path: z.boolean().exactOptional(),
        show_predicted_delivery: z.boolean().exactOptional(),
        show_sms_action: z.boolean().exactOptional(),
        tasks: z.array(z.url()),
        tracking_page_url: z.url().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(TrackerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackersId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TrackerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrackersId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        active_states: z.array(TaskStateEnumSchema).exactOptional(),
        active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        autozoom: z.boolean().exactOptional(),
        created_by: z.url().meta({ readOnly: true }),
        max_zoom_level: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        queued_states: z.array(TaskStateEnumSchema).exactOptional(),
        reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reviews_allowed: z.boolean().exactOptional(),
        show_call_action: z.boolean().exactOptional(),
        show_destination: z.boolean().exactOptional(),
        show_driver_info: z.boolean().exactOptional(),
        show_eta: z.boolean().exactOptional(),
        show_logo: z.boolean().exactOptional(),
        show_path: z.boolean().exactOptional(),
        show_predicted_delivery: z.boolean().exactOptional(),
        show_sms_action: z.boolean().exactOptional(),
        tasks: z.array(z.url()),
        tracking_page_url: z.url().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(TrackerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackersId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url().exactOptional(),
        active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        active_states: z.array(TaskStateEnumSchema).exactOptional(),
        active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        autozoom: z.boolean().exactOptional(),
        created_by: z.url().meta({ readOnly: true }).exactOptional(),
        max_zoom_level: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        queued_states: z.array(TaskStateEnumSchema).exactOptional(),
        reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        reviews_allowed: z.boolean().exactOptional(),
        show_call_action: z.boolean().exactOptional(),
        show_destination: z.boolean().exactOptional(),
        show_driver_info: z.boolean().exactOptional(),
        show_eta: z.boolean().exactOptional(),
        show_logo: z.boolean().exactOptional(),
        show_path: z.boolean().exactOptional(),
        show_predicted_delivery: z.boolean().exactOptional(),
        show_sms_action: z.boolean().exactOptional(),
        tasks: z.array(z.url()).exactOptional(),
        tracking_page_url: z.url().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TrackerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackersIdPublic: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TrackerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
