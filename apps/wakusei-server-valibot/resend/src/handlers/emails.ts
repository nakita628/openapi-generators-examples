import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ email_id: v.string() }))
  .output(EmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEmailsEmailId = os
  .route({
    method: 'PATCH',
    path: '/emails/{email_id}',
    tags: ['Emails'],
    summary: 'Update a single email',
  })
  .input(v.object({ email_id: v.string() }))
  .output(UpdateEmailOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailsEmailIdCancel = os
  .route({
    method: 'POST',
    path: '/emails/{email_id}/cancel',
    tags: ['Emails'],
    summary: 'Cancel the schedule of the e-mail.',
  })
  .input(v.object({ email_id: v.string() }))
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
    v.object({
      email_id: v.string(),
      expires_in: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
          ),
        ),
      ),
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
  .input(v.array(SendEmailRequestSchema))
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
    v.object({
      email_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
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
  .input(
    v.object({
      email_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attachment_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(20),
        ),
      ),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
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
  .input(
    v.object({
      email_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      email_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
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
  .input(
    v.object({
      email_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attachment_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      timezone: v.optional(v.optional(v.string(), 'UTC')),
      granularity: v.optional(
        v.optional(v.picklist(['hourly', 'daily', 'weekly', 'monthly']), 'daily'),
      ),
      metrics: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
      dimensions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['period', 'domain', 'email', 'broadcast'])),
        ),
      ),
      domain_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      email_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      broadcast_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
    }),
  )
  .output(GetEmailsMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
