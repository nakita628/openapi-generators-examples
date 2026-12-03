import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateBatchEmailsResponseSchema,
  EmailSchema,
  GetEmailsMetricsResponseSchema,
  GetReceivedEmailResponseSchema,
  ListAttachmentsResponseSchema,
  ListEmailsResponseSchema,
  ListReceivedEmailsResponseSchema,
  RetrievedAttachmentSchema,
  SendEmailRequestSchema,
  SendEmailResponseSchema,
  ShareEmailResponseSchema,
  UpdateEmailOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListEmailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmails: t.procedure
    .input(SendEmailRequestSchema)
    .output(SendEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailId: t.procedure
    .input(z.object({ email_id: z.string() }))
    .output(EmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailsEmailId: t.procedure
    .input(z.object({ email_id: z.string() }))
    .output(UpdateEmailOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsEmailIdCancel: t.procedure
    .input(z.object({ email_id: z.string() }))
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsEmailIdShare: t.procedure
    .input(
      z.object({
        email_id: z.string(),
        expires_in: z
          .string()
          .meta({
            description:
              'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
          })
          .exactOptional(),
      }),
    )
    .output(ShareEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsBatch: t.procedure
    .input(z.array(SendEmailRequestSchema))
    .output(CreateBatchEmailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailIdAttachments: t.procedure
    .input(
      z.object({
        email_id: z.uuid(),
        limit: z.int().exactOptional(),
        after: z.uuid().exactOptional(),
        before: z.uuid().exactOptional(),
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailIdAttachmentsAttachmentId: t.procedure
    .input(z.object({ email_id: z.uuid(), attachment_id: z.uuid() }))
    .output(RetrievedAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceiving: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        after: z.uuid().exactOptional(),
        before: z.uuid().exactOptional(),
        to: z.array(z.string()).max(20).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(ListReceivedEmailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailId: t.procedure
    .input(z.object({ email_id: z.uuid() }))
    .output(GetReceivedEmailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailIdAttachments: t.procedure
    .input(
      z.object({
        email_id: z.uuid(),
        limit: z.int().exactOptional(),
        after: z.uuid().exactOptional(),
        before: z.uuid().exactOptional(),
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailIdAttachmentsAttachmentId: t.procedure
    .input(z.object({ email_id: z.uuid(), attachment_id: z.uuid() }))
    .output(RetrievedAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsMetrics: t.procedure
    .input(
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
        granularity: z
          .enum(['hourly', 'daily', 'weekly', 'monthly'])
          .default('daily')
          .exactOptional(),
        metrics: z
          .array(
            z.enum([
              'received',
              'delivered',
              'complained',
              'suppressed',
              'bounced',
              'bounced_transient',
              'bounced_permanent',
              'bounced_undetermined',
              'opened',
              'clicked',
              'unsubscribed',
              'delivery_delayed',
              'failed',
              'sent',
              'unique_opened',
              'unique_clicked',
              'delivery_rate',
              'open_rate',
              'click_rate',
              'bounce_rate',
              'complaint_rate',
              'unsubscribe_rate',
            ]),
          )
          .exactOptional(),
        dimensions: z.array(z.enum(['period', 'domain', 'email', 'broadcast'])).exactOptional(),
        domain_id: z.array(z.uuid()).exactOptional(),
        email_id: z.array(z.uuid()).exactOptional(),
        broadcast_id: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(GetEmailsMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
