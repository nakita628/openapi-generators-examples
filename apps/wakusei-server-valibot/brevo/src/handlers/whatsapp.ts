import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.union([
      v.object({
        contactNumbers: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('WhatsApp Number with country code. Example, 85264318721'),
              v.metadata({ examples: [919876543210] }),
            ),
          ),
          v.description('List of phone numbers of the contacts'),
        ),
        params: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
            ),
            v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
          ),
        ),
        senderNumber: v.pipe(
          v.string(),
          v.description('WhatsApp Number with country code. Example, 85264318721'),
          v.metadata({ examples: [919876543210] }),
        ),
        templateId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the template to send'),
          v.metadata({ examples: [123] }),
        ),
      }),
      v.object({
        contactNumbers: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('WhatsApp Number with country code. Example, 85264318721'),
              v.metadata({ examples: [919876543210] }),
            ),
          ),
          v.description('List of phone numbers of the contacts'),
        ),
        senderNumber: v.pipe(
          v.string(),
          v.description('WhatsApp Number with country code. Example, 85264318721'),
          v.metadata({ examples: [919876543210] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
          ),
          v.metadata({ examples: ['Hi! There i am a message'] }),
        ),
      }),
    ]),
  )
  .output(
    v.object({
      messageId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('messageId of sent message'),
        v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
      ),
    }),
  )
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
    v.object({
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(10000n),
          ),
          '2500',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      contactNumber: v.optional(v.string()),
      event: v.optional(
        v.picklist(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce']),
      ),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
    }),
  )
  .output(
    v.partial(
      v.object({
        events: v.array(
          v.object({
            body: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Text of the reply (will be there only in case of `reply` event with text)',
                ),
                v.metadata({ examples: ['Hi! I am a reply'] }),
              ),
            ),
            contactNumber: v.pipe(
              v.string(),
              v.description('WhatsApp Number with country code. Example, 85264318721'),
              v.metadata({ examples: [919876543210] }),
            ),
            date: v.pipe(
              v.string(),
              v.description('UTC date-time on which the event has been generated'),
              v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
            ),
            event: v.pipe(
              v.picklist([
                'sent',
                'delivered',
                'read',
                'error',
                'unsubscribe',
                'reply',
                'soft-bounce',
              ]),
              v.description('Event which occurred'),
              v.metadata({ examples: ['delivered'] }),
            ),
            mediaUrl: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'Url of the media reply (will be there only in case of `reply` event with media)',
                ),
                v.metadata({ examples: ['https://example.com/media.png'] }),
              ),
            ),
            messageId: v.pipe(
              v.string(),
              v.description('Message ID which generated the event'),
              v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
            ),
            reason: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
                ),
                v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
              ),
            ),
            senderNumber: v.pipe(
              v.string(),
              v.description('WhatsApp Number with country code. Example, 85264318721'),
              v.metadata({ examples: [919876543210] }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
