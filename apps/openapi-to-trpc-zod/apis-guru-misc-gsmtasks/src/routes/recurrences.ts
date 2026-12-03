import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedRecurrenceListSchema, RecurrenceSchema, TimezoneEnumSchema } from '../components'

const t = initTRPC.create()

export const recurrencesRouter = t.router({
  getRecurrences: t.procedure
    .input(
      z.object({
        account: z.uuid().exactOptional(),
        account__in: z.string().exactOptional(),
        assign_worker: z.boolean().exactOptional(),
        assignee: z.uuid().exactOptional(),
        assignee__in: z.string().exactOptional(),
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
        created_by: z.uuid().exactOptional(),
        created_by__in: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        is_active: z.string().exactOptional(),
        last_errored_at__date: z.iso.date().exactOptional(),
        last_errored_at__date_or_isnull: z.iso.date().exactOptional(),
        last_errored_at__gt: z.string().exactOptional(),
        last_errored_at__gt_or_isnull: z.string().exactOptional(),
        last_errored_at__gte: z.string().exactOptional(),
        last_errored_at__gte_or_isnull: z.string().exactOptional(),
        last_errored_at__lt: z.string().exactOptional(),
        last_errored_at__lt_or_isnull: z.string().exactOptional(),
        last_errored_at__lte: z.string().exactOptional(),
        last_errored_at__lte_or_isnull: z.string().exactOptional(),
        last_recurred_at__date: z.iso.date().exactOptional(),
        last_recurred_at__date_or_isnull: z.iso.date().exactOptional(),
        last_recurred_at__gt: z.string().exactOptional(),
        last_recurred_at__gt_or_isnull: z.string().exactOptional(),
        last_recurred_at__gte: z.string().exactOptional(),
        last_recurred_at__gte_or_isnull: z.string().exactOptional(),
        last_recurred_at__lt: z.string().exactOptional(),
        last_recurred_at__lt_or_isnull: z.string().exactOptional(),
        last_recurred_at__lte: z.string().exactOptional(),
        last_recurred_at__lte_or_isnull: z.string().exactOptional(),
        last_scheduled_at__date: z.iso.date().exactOptional(),
        last_scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
        last_scheduled_at__gt: z.string().exactOptional(),
        last_scheduled_at__gt_or_isnull: z.string().exactOptional(),
        last_scheduled_at__gte: z.string().exactOptional(),
        last_scheduled_at__gte_or_isnull: z.string().exactOptional(),
        last_scheduled_at__lt: z.string().exactOptional(),
        last_scheduled_at__lt_or_isnull: z.string().exactOptional(),
        last_scheduled_at__lte: z.string().exactOptional(),
        last_scheduled_at__lte_or_isnull: z.string().exactOptional(),
        next_scheduled_at__date: z.iso.date().exactOptional(),
        next_scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
        next_scheduled_at__gt: z.string().exactOptional(),
        next_scheduled_at__gt_or_isnull: z.string().exactOptional(),
        next_scheduled_at__gte: z.string().exactOptional(),
        next_scheduled_at__gte_or_isnull: z.string().exactOptional(),
        next_scheduled_at__lt: z.string().exactOptional(),
        next_scheduled_at__lt_or_isnull: z.string().exactOptional(),
        next_scheduled_at__lte: z.string().exactOptional(),
        next_scheduled_at__lte_or_isnull: z.string().exactOptional(),
        order: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        tasks_data__address__formatted_address__exact: z.string().exactOptional(),
        tasks_data__address__formatted_address__icontains: z.string().exactOptional(),
        tasks_data__address__formatted_address__in: z.string().exactOptional(),
        tasks_data__category__exact: z.string().exactOptional(),
        tasks_data__category__in: z.string().exactOptional(),
        tasks_data__contact__company__exact: z.string().exactOptional(),
        tasks_data__contact__company__icontains: z.string().exactOptional(),
        tasks_data__contact__company__in: z.string().exactOptional(),
        tasks_data__contact__emails__contains: z.string().exactOptional(),
        tasks_data__contact__emails__isnull: z.string().exactOptional(),
        tasks_data__contact__name__exact: z.string().exactOptional(),
        tasks_data__contact__name__icontains: z.string().exactOptional(),
        tasks_data__contact__name__in: z.string().exactOptional(),
        tasks_data__contact__notes__exact: z.string().exactOptional(),
        tasks_data__contact__notes__icontains: z.string().exactOptional(),
        tasks_data__contact__phones__contains: z.string().exactOptional(),
        tasks_data__contact__phones__isnull: z.string().exactOptional(),
        tasks_data__description__icontains: z.string().exactOptional(),
        tasks_data__state__exact: z.string().exactOptional(),
        tasks_data__state__in: z.string().exactOptional(),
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
    .output(PaginatedRecurrenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecurrences: t.procedure
    .input(RecurrenceSchema)
    .output(RecurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecurrencesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(RecurrenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecurrencesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        account: z.url(),
        assignee: z.url().nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_by: z.url().meta({ readOnly: true }),
        is_active: z.boolean().default(true).exactOptional(),
        last_recurred_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        last_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        next_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        order: z.url(),
        rrule: z.string(),
        tasks_data: z.record(z.string(), z.any()).exactOptional(),
        timezone: TimezoneEnumSchema.exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(RecurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRecurrencesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        account: z.url().exactOptional(),
        assignee: z.url().nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.url().meta({ readOnly: true }).exactOptional(),
        is_active: z.boolean().default(true).exactOptional(),
        last_recurred_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_scheduled_at: z.iso
          .datetime({ offset: true })
          .meta({ readOnly: true })
          .exactOptional(),
        next_scheduled_at: z.iso
          .datetime({ offset: true })
          .meta({ readOnly: true })
          .exactOptional(),
        order: z.url().exactOptional(),
        rrule: z.string().exactOptional(),
        tasks_data: z.record(z.string(), z.any()).exactOptional(),
        timezone: TimezoneEnumSchema.exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RecurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
