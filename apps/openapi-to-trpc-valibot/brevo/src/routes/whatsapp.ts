import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  postWhatsappSendMessage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhatsappStatisticsEvents: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(10000n),
          ),
          2500n,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        contactNumber: v.optional(v.string()),
        event: v.optional(
          v.picklist(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce']),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
