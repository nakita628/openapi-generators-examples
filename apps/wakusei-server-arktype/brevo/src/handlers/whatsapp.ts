import { os } from '@orpc/server'
import { type } from 'arktype'

export const postWhatsappSendMessage = os
  .route({
    method: 'POST',
    path: '/whatsapp/sendMessage',
    tags: ['Transactional WhatsApp'],
    summary: 'Send a WhatsApp message',
    description:
      '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\nThis endpoint is used to send a WhatsApp message. <br/>(**The first message you send using the API must contain a Template ID. You must create a template on WhatsApp on the Brevo platform to fetch the Template ID.**)',
    successStatus: 201,
    successDescription: 'successfully created',
  })
  .input(
    type(
      type({
        contactNumbers: type(
          type('string').describe('WhatsApp Number with country code. Example, 85264318721'),
        )
          .array()
          .describe('List of phone numbers of the contacts'),
        'params?': type({}).describe(
          'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
        ),
        senderNumber: type('string').describe(
          'WhatsApp Number with country code. Example, 85264318721',
        ),
        templateId: type('number.integer').describe('ID of the template to send'),
      }),
    ).or(
      type({
        contactNumbers: type(
          type('string').describe('WhatsApp Number with country code. Example, 85264318721'),
        )
          .array()
          .describe('List of phone numbers of the contacts'),
        senderNumber: type('string').describe(
          'WhatsApp Number with country code. Example, 85264318721',
        ),
        text: type('string').describe(
          'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
        ),
      }),
    ),
  )
  .output(type({ messageId: type('string.uuid.v4').describe('messageId of sent message') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWhatsappStatisticsEvents = os
  .route({
    method: 'GET',
    path: '/whatsapp/statistics/events',
    tags: ['Transactional WhatsApp'],
    summary: 'Get all your WhatsApp activity (unaggregated events)',
    description:
      'This endpoint will show the unaggregated statistics for WhatsApp activity (30 days by default if `startDate` and `endDate` or `days` is not passed. The date range can not exceed 90 days)',
    successDescription: 'WhatsApp events report',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'contactNumber?': type('string'),
      'event?': type(
        "'sent' | 'delivered' | 'read' | 'error' | 'unsubscribe' | 'reply' | 'soft-bounce'",
      ),
      'sort?': type("'asc' | 'desc'"),
    }),
  )
  .output(
    type({
      'events?': type(
        type({
          'body?': type('string').describe(
            'Text of the reply (will be there only in case of `reply` event with text)',
          ),
          contactNumber: type('string').describe(
            'WhatsApp Number with country code. Example, 85264318721',
          ),
          date: type('string').describe('UTC date-time on which the event has been generated'),
          event: type(
            "'sent' | 'delivered' | 'read' | 'error' | 'unsubscribe' | 'reply' | 'soft-bounce'",
          ).describe('Event which occurred'),
          'mediaUrl?': type('string.url').describe(
            'Url of the media reply (will be there only in case of `reply` event with media)',
          ),
          messageId: type('string').describe('Message ID which generated the event'),
          'reason?': type('string').describe(
            'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
          ),
          senderNumber: type('string').describe(
            'WhatsApp Number with country code. Example, 85264318721',
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
