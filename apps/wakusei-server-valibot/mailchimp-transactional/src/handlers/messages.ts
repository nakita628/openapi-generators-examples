import { os } from '@orpc/server'
import {
  MessagesCancelScheduledRequestSchema,
  MessagesContentRequestSchema,
  MessagesContentResponseSchema,
  MessagesInfoRequestSchema,
  MessagesInfoResponseSchema,
  MessagesListScheduledRequestSchema,
  MessagesListScheduledResponseSchema,
  MessagesParseRequestSchema,
  MessagesParseResponseSchema,
  MessagesRescheduleRequestSchema,
  MessagesScheduledSchema,
  MessagesSearchRequestSchema,
  MessagesSearchResponseSchema,
  MessagesSearchTimeSeriesRequestSchema,
  MessagesSearchTimeSeriesResponseSchema,
  MessagesSendMcTemplateRequestSchema,
  MessagesSendRawRequestSchema,
  MessagesSendRequestSchema,
  MessagesSendResponseSchema,
  MessagesSendSmsRequestSchema,
  MessagesSendSmsResponseSchema,
  MessagesSendTemplateRequestSchema,
} from '../components'

export const postMessagesSend = os
  .route({
    method: 'POST',
    path: '/messages/send',
    tags: ['Messages'],
    summary: 'Send a new transactional message through the Transactional API.',
    description:
      'Send a new transactional message through Mandrill\n\n<table class="simple top30 errors">\n     <thead><tr><th colspan="1">Note</th></tr></thead>\n     <tbody>\n         <tr>\n             <td class="param-desc">\n                 If you signed up for a Mandrill account on or after December 1st, 2015, you must add SPF and DKIM records and verify ownership of your sending domains before you can send email through your account. Mandrill will not send any email from unverified domains or domains without valid SPF and DKIM records, including public domains like gmail.com, yahoo.com, and more.<br><br>Custom signing domains are only available to Mandrill accounts created before December 1st, 2015. If you signed up for a new Mandrill account on or after December 1st, 2015, the signing_domain parameter will be ignored.<br><br>Mail sent from unverified domains or domains without valid SPF and DKIM records will be rejected with the reject_reason, unsigned.<br><br>Learn more about <a href=\'https://mailchimp.com/developer/transactional/docs/authentication-delivery/#authentication\'>SPF and DKIM</a>, and <a href=\'https://mailchimp.com/developer/transactional/guides/send-first-email/#verify-domain-ownership\'>domain verification</a>\n             </td>\n         </tr>\n     </tbody>\n </table>',
    successDescription: 'Success',
  })
  .input(MessagesSendRequestSchema)
  .output(MessagesSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesSendTemplate = os
  .route({
    method: 'POST',
    path: '/messages/send-template',
    tags: ['Messages'],
    summary: 'Send a new transactional message using a template',
    description:
      'Send a new transactional message using a template. If you signed up for a Mandrill account on or after December 1st, 2015, you must add SPF and DKIM records and verify ownership of your sending domains before you can send email through your account. Mandrill will not send any email from unverified domains or domains without valid SPF and DKIM records, including public domains like gmail.com, yahoo.com, and more. Custom signing domains are only available to Mandrill accounts created before December 1st, 2015. If you signed up for a new Mandrill account on or after December 1st, 2015, the signing_domain parameter will be ignored. Mail sent from unverified domains or domains without valid SPF and DKIM records will be rejected with the reject_reason, unsigned.',
    successDescription: 'Success',
  })
  .input(MessagesSendTemplateRequestSchema)
  .output(MessagesSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesSendMcTemplate = os
  .route({
    method: 'POST',
    path: '/messages/send-mc-template',
    tags: ['Messages'],
    summary: 'Send using Mailchimp template',
    description:
      'Send a new transactional message through Mandrill using a Mailchimp Transactional template.',
    successDescription: 'Success',
  })
  .input(MessagesSendMcTemplateRequestSchema)
  .output(MessagesSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesSearch = os
  .route({
    method: 'POST',
    path: '/messages/search',
    tags: ['Messages'],
    summary: 'Search recently sent messages',
    description:
      'Search recently sent messages and optionally narrow by date range, tags, senders, and API keys. Results can include both email and SMS messages. If no date range is specified, results within the last 7 days are returned.',
    successDescription: 'Success',
  })
  .input(MessagesSearchRequestSchema)
  .output(MessagesSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesSearchTimeSeries = os
  .route({
    method: 'POST',
    path: '/messages/search-time-series',
    tags: ['Messages'],
    summary: 'Get time series data for message search',
    description:
      'Search the content of recently sent messages and return the aggregated hourly stats for matching messages.',
    successDescription: 'Success',
  })
  .input(MessagesSearchTimeSeriesRequestSchema)
  .output(MessagesSearchTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesInfo = os
  .route({
    method: 'POST',
    path: '/messages/info',
    tags: ['Messages'],
    summary: 'Get information about a single sent message',
    description:
      'Returns detailed information about a single sent message. Can return either email or SMS message information depending on the message type.',
    successDescription: 'Success',
  })
  .input(MessagesInfoRequestSchema)
  .output(MessagesInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesContent = os
  .route({
    method: 'POST',
    path: '/messages/content',
    tags: ['Messages'],
    summary: 'Get the full content of a sent message',
    description:
      'Returns the full content of a recently sent message. For email messages, includes HTML, text, and attachments. For SMS messages, includes text content and SMS-specific fields.',
    successDescription: 'Success',
  })
  .input(MessagesContentRequestSchema)
  .output(MessagesContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesParse = os
  .route({
    method: 'POST',
    path: '/messages/parse',
    tags: ['Messages'],
    summary: 'Parse a MIME message',
    description:
      'Parse the full MIME document for an email message, returning the content of the message broken into its constituent pieces.',
    successDescription: 'Success',
  })
  .input(MessagesParseRequestSchema)
  .output(MessagesParseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesSendRaw = os
  .route({
    method: 'POST',
    path: '/messages/send-raw',
    tags: ['Messages'],
    summary: 'Send a raw MIME message through Mandrill',
    description:
      "Send a raw MIME document for a message, and send it exactly as if it were sent through Mandrill's SMTP servers.",
    successDescription: 'Success',
  })
  .input(MessagesSendRawRequestSchema)
  .output(MessagesSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesListScheduled = os
  .route({
    method: 'POST',
    path: '/messages/list-scheduled',
    tags: ['Messages'],
    summary: 'Get scheduled emails',
    description: 'Queries your scheduled emails.',
    successDescription: 'Success',
  })
  .input(MessagesListScheduledRequestSchema)
  .output(MessagesListScheduledResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesCancelScheduled = os
  .route({
    method: 'POST',
    path: '/messages/cancel-scheduled',
    tags: ['Messages'],
    summary: 'Cancel a scheduled email',
    description: 'Cancels a scheduled email.',
    successDescription: 'Success',
  })
  .input(MessagesCancelScheduledRequestSchema)
  .output(MessagesScheduledSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesReschedule = os
  .route({
    method: 'POST',
    path: '/messages/reschedule',
    tags: ['Messages'],
    summary: 'Reschedule a scheduled email',
    description: 'Reschedules a scheduled email.',
    successDescription: 'Success',
  })
  .input(MessagesRescheduleRequestSchema)
  .output(MessagesScheduledSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesSendSms = os
  .route({
    method: 'POST',
    path: '/messages/send-sms',
    tags: ['Messages'],
    summary: 'Send SMS message',
    description: 'Send a new SMS message through Mandrill',
    successDescription: 'Success',
  })
  .input(MessagesSendSmsRequestSchema)
  .output(MessagesSendSmsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
