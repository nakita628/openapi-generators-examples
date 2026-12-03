import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEmailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmails: t.procedure
    .input(Schema.toStandardSchemaV1(SendEmailRequestSchema))
    .output(Schema.toStandardSchemaV1(SendEmailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmailsEmailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UpdateEmailOptionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsEmailIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsEmailIdShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String,
          expires_in: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShareEmailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(SendEmailRequestSchema)))
    .output(Schema.toStandardSchemaV1(CreateBatchEmailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String.check(Schema.isUUID()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAttachmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsEmailIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String.check(Schema.isUUID()),
          attachment_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrievedAttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceiving: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          to: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListReceivedEmailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ email_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(GetReceivedEmailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String.check(Schema.isUUID()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          after: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          before: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAttachmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsReceivingEmailIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_id: Schema.String.check(Schema.isUUID()),
          attachment_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrievedAttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
          granularity: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).pipe(
            Schema.withDecodingDefault(Effect.succeed('daily')),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(Schema.Literals(['period', 'domain', 'email', 'broadcast'])),
          ),
          domain_id: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          email_id: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          broadcast_id: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEmailsMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
