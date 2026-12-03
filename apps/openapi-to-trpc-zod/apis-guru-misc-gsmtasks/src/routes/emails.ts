import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmailSchema, EmailStateEnumSchema, PaginatedEmailListSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure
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
        external_id: z.string().exactOptional(),
        external_id__icontains: z.string().exactOptional(),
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
        from_email: z.string().exactOptional(),
        from_email__icontains: z.string().exactOptional(),
        id: z.string().exactOptional(),
        message: z.string().exactOptional(),
        message__icontains: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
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
        reply_to_email: z.string().exactOptional(),
        reply_to_email__icontains: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
        subject: z.string().exactOptional(),
        subject__icontains: z.string().exactOptional(),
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
    .output(PaginatedEmailListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmails: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        from_email: z.email().max(254).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reply_to_email: z.email().max(254).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().max(250),
        to_emails: z.array(z.email().max(254)).exactOptional(),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(EmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        from_email: z.email().max(254).exactOptional(),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reply_to_email: z.email().max(254).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().max(250),
        to_emails: z.array(z.email().max(254)).exactOptional(),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        from_email: z.email().max(254).exactOptional(),
        message: z.string().exactOptional(),
        notification: z.url().meta({ readOnly: true }).exactOptional(),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        reply_to_email: z.email().max(254).exactOptional(),
        sender: z.url().meta({ readOnly: true }).exactOptional(),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        state: EmailStateEnumSchema.meta({ readOnly: true }).exactOptional(),
        subject: z.string().max(250).exactOptional(),
        to_emails: z.array(z.email().max(254)).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsIdResend: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        external_id: z.string().max(34).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        from_email: z.email().max(254).exactOptional(),
        message: z.string(),
        notification: z.url().meta({ readOnly: true }),
        received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reply_to_email: z.email().max(254).exactOptional(),
        sender: z.url().meta({ readOnly: true }),
        sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: EmailStateEnumSchema.meta({ readOnly: true }),
        subject: z.string().max(250),
        to_emails: z.array(z.email().max(254)).exactOptional(),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
