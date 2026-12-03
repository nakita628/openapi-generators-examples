import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
  .input(type({ email_id: type('string') }))
  .output(EmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEmailsEmailId = os
  .route({
    method: 'PATCH',
    path: '/emails/{email_id}',
    tags: ['Emails'],
    summary: 'Update a single email',
  })
  .input(type({ email_id: type('string') }))
  .output(UpdateEmailOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailsEmailIdCancel = os
  .route({
    method: 'POST',
    path: '/emails/{email_id}/cancel',
    tags: ['Emails'],
    summary: 'Cancel the schedule of the e-mail.',
  })
  .input(type({ email_id: type('string') }))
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
    type({
      email_id: type('string'),
      'expires_in?': type('string').describe(
        'How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours.',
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
  .input(type(SendEmailRequestSchema).array())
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
    type({
      email_id: type('string.uuid'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string.uuid'),
      'before?': type('string.uuid'),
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
  .input(type({ email_id: type('string.uuid'), attachment_id: type('string.uuid') }))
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string.uuid'),
      'before?': type('string.uuid'),
      'to?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 20')),
        ),
      ),
      'start_date?': type('string'),
      'end_date?': type('string'),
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
  .input(type({ email_id: type('string.uuid') }))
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
    type({
      email_id: type('string.uuid'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string.uuid'),
      'before?': type('string.uuid'),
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
  .input(type({ email_id: type('string.uuid'), attachment_id: type('string.uuid') }))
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
    type({
      'start_date?': type('string'),
      'end_date?': type('string'),
      'timezone?': type('string'),
      'granularity?': type("'hourly' | 'daily' | 'weekly' | 'monthly'"),
      'metrics?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
      ),
      'dimensions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'period' | 'domain' | 'email' | 'broadcast'").array(),
        ),
      ),
      'domain_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
      'email_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
      'broadcast_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
    }),
  )
  .output(GetEmailsMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
