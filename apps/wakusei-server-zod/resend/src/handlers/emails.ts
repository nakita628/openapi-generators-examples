import { os } from '@orpc/server'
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

export const getEmails = os
  .route({ method: 'GET', path: '/emails', tags: ['Emails'], summary: 'Retrieve a list of emails' })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListEmailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmails = os
  .route({ method: 'POST', path: '/emails', tags: ['Emails'], summary: 'Send an email' })
  .input(SendEmailRequestSchema)
  .output(SendEmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsEmailId = os
  .route({
    method: 'GET',
    path: '/emails/{email_id}',
    tags: ['Emails'],
    summary: 'Retrieve a single email',
  })
  .input(z.object({ email_id: z.string() }))
  .output(EmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEmailsEmailId = os
  .route({
    method: 'PATCH',
    path: '/emails/{email_id}',
    tags: ['Emails'],
    summary: 'Update a single email',
  })
  .input(z.object({ email_id: z.string() }))
  .output(UpdateEmailOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailsEmailIdCancel = os
  .route({
    method: 'POST',
    path: '/emails/{email_id}/cancel',
    tags: ['Emails'],
    summary: 'Cancel the schedule of the e-mail.',
  })
  .input(z.object({ email_id: z.string() }))
  .output(EmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailsEmailIdShare = os
  .route({
    method: 'POST',
    path: '/emails/{email_id}/share',
    tags: ['Emails'],
    summary: 'Create a shareable link for a sent or received email.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailsBatch = os
  .route({
    method: 'POST',
    path: '/emails/batch',
    tags: ['Emails'],
    summary: 'Trigger up to 100 batch emails at once.',
  })
  .input(z.array(SendEmailRequestSchema))
  .output(CreateBatchEmailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsEmailIdAttachments = os
  .route({
    method: 'GET',
    path: '/emails/{email_id}/attachments',
    tags: ['Emails'],
    summary: 'Retrieve a list of attachments for a sent email',
  })
  .input(
    z.object({
      email_id: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      after: z.uuid().exactOptional(),
      before: z.uuid().exactOptional(),
    }),
  )
  .output(ListAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsEmailIdAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/emails/{email_id}/attachments/{attachment_id}',
    tags: ['Emails'],
    summary: 'Retrieve a single attachment for a sent email',
  })
  .input(z.object({ email_id: z.uuid(), attachment_id: z.uuid() }))
  .output(RetrievedAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsReceiving = os
  .route({
    method: 'GET',
    path: '/emails/receiving',
    tags: ['Receiving Emails'],
    summary: 'Retrieve a list of received emails',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      after: z.uuid().exactOptional(),
      before: z.uuid().exactOptional(),
      to: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(20),
          ),
        )
        .exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    }),
  )
  .output(ListReceivedEmailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsReceivingEmailId = os
  .route({
    method: 'GET',
    path: '/emails/receiving/{email_id}',
    tags: ['Receiving Emails'],
    summary: 'Retrieve a single received email',
  })
  .input(z.object({ email_id: z.uuid() }))
  .output(GetReceivedEmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsReceivingEmailIdAttachments = os
  .route({
    method: 'GET',
    path: '/emails/receiving/{email_id}/attachments',
    tags: ['Receiving Emails'],
    summary: 'Retrieve a list of attachments for a received email',
  })
  .input(
    z.object({
      email_id: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      after: z.uuid().exactOptional(),
      before: z.uuid().exactOptional(),
    }),
  )
  .output(ListAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsReceivingEmailIdAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/emails/receiving/{email_id}/attachments/{attachment_id}',
    tags: ['Receiving Emails'],
    summary: 'Retrieve a single attachment for a received email',
  })
  .input(z.object({ email_id: z.uuid(), attachment_id: z.uuid() }))
  .output(RetrievedAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsMetrics = os
  .route({
    method: 'GET',
    path: '/emails/metrics',
    tags: ['Emails'],
    summary: 'Retrieve account-level email metrics',
  })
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
        )
        .exactOptional(),
      dimensions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['period', 'domain', 'email', 'broadcast'])),
          ),
        )
        .exactOptional(),
      domain_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
      email_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
      broadcast_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(GetEmailsMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
