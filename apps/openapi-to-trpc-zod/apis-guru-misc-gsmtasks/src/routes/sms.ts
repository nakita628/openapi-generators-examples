import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmailStateEnumSchema, PaginatedSMSListSchema, SMSSchema } from '../components'

const t = initTRPC.create()

export const smsRouter = t.router({
  getSms: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        alphanumeric_sender_id: z.string().exactOptional(),
        alphanumeric_sender_id__icontains: z.string().exactOptional(),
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
        failed_at__date: z.iso.date().exactOptional(),
        failed_at__date_or_isnull: z.iso.date().exactOptional(),
        failed_at__gt: z.string().exactOptional(),
        failed_at__gt_or_isnull: z.string().exactOptional(),
        failed_at__gte: z.string().exactOptional(),
        failed_at__gte_or_isnull: z.string().exactOptional(),
        failed_at__lt: z.string().exactOptional(),
        failed_at__lt_or_isnull: z.string().exactOptional(),
        failed_at__lte: z.string().exactOptional(),
        failed_at__lte_or_isnull: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.string().exactOptional(),
        message: z.string().exactOptional(),
        message__icontains: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        phone: z.string().exactOptional(),
        phone__icontains: z.string().exactOptional(),
        price: z.string().exactOptional(),
        price__gt: z.string().exactOptional(),
        price__gte: z.string().exactOptional(),
        price__lt: z.string().exactOptional(),
        price__lte: z.string().exactOptional(),
        provider: z.enum(['twilio', 'smsapi']).exactOptional(),
        provider__in: z.string().exactOptional(),
        received_at__date: z.iso.date().exactOptional(),
        received_at__date_or_isnull: z.iso.date().exactOptional(),
        received_at__gt: z.string().exactOptional(),
        received_at__gt_or_isnull: z.string().exactOptional(),
        received_at__gte: z.string().exactOptional(),
        received_at__gte_or_isnull: z.string().exactOptional(),
        received_at__lt: z.string().exactOptional(),
        received_at__lt_or_isnull: z.string().exactOptional(),
        received_at__lte: z.string().exactOptional(),
        received_at__lte_or_isnull: z.string().exactOptional(),
        search: z.string().exactOptional(),
        segments_count: z.string().exactOptional(),
        segments_count__gt: z.string().exactOptional(),
        segments_count__gte: z.string().exactOptional(),
        segments_count__lt: z.string().exactOptional(),
        segments_count__lte: z.string().exactOptional(),
        sent_at__date: z.iso.date().exactOptional(),
        sent_at__date_or_isnull: z.iso.date().exactOptional(),
        sent_at__gt: z.string().exactOptional(),
        sent_at__gt_or_isnull: z.string().exactOptional(),
        sent_at__gte: z.string().exactOptional(),
        sent_at__gte_or_isnull: z.string().exactOptional(),
        sent_at__lt: z.string().exactOptional(),
        sent_at__lt_or_isnull: z.string().exactOptional(),
        sent_at__lte: z.string().exactOptional(),
        sent_at__lte_or_isnull: z.string().exactOptional(),
        state: z.enum(['queued', 'over_quota', 'sent', 'failed', 'received']).exactOptional(),
        state__in: z.string().exactOptional(),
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
    .output(PaginatedSMSListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSms: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        alphanumeric_sender_id: z.string().max(20).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error: z.string().nullable().exactOptional(),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        message: z.string().nullable().exactOptional(),
        notification: z.url().meta({ readOnly: true }),
        phone: z.string().max(128),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        segments_count: z.int().min(-2147483648).max(2147483647).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(SMSSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(SMSSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        alphanumeric_sender_id: z.string().max(20).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error: z.string().nullable().exactOptional(),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        message: z.string().nullable().exactOptional(),
        notification: z.url().meta({ readOnly: true }),
        phone: z.string().max(128),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        segments_count: z.int().min(-2147483648).max(2147483647).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(SMSSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSmsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url().exactOptional(),
        alphanumeric_sender_id: z.string().max(20).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        error: z.string().nullable().exactOptional(),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        message: z.string().nullable().exactOptional(),
        notification: z.url().meta({ readOnly: true }).exactOptional(),
        phone: z.string().max(128).exactOptional(),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        segments_count: z.int().min(-2147483648).max(2147483647).exactOptional(),
        sender: z.url().meta({ readOnly: true }).exactOptional(),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        state: EmailStateEnumSchema.meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SMSSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsIdResend: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        alphanumeric_sender_id: z.string().max(20).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error: z.string().nullable().exactOptional(),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        message: z.string().nullable().exactOptional(),
        notification: z.url().meta({ readOnly: true }),
        phone: z.string().max(128),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        segments_count: z.int().min(-2147483648).max(2147483647).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(SMSSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
