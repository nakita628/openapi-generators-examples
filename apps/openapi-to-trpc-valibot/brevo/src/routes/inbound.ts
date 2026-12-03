import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const inboundRouter = t.router({
  getInboundEvents: t.procedure
    .input(
      v.object({
        sender: v.optional(v.string()),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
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
            v.maxValue(500n),
          ),
          100n,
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
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(
      v.partial(
        v.object({
          events: v.array(
            v.object({
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date when email was received on SMTP relay'),
              ),
              recipient: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Recipient’s email address'),
              ),
              sender: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Sender’s email address'),
              ),
              uuid: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('UUID that can be used to fetch additional data'),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundEventsUuid: t.procedure
    .input(v.object({ uuid: v.string() }))
    .output(
      v.partial(
        v.object({
          attachments: v.pipe(
            v.array(
              v.partial(
                v.object({
                  contentId: v.pipe(
                    v.string(),
                    v.description('value of the Content-ID header of the attachment.'),
                  ),
                  contentLength: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('size of the attachment in bytes'),
                  ),
                  contentType: v.pipe(
                    v.string(),
                    v.description('value of the Content-Type header of the attachment'),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'filename specified in the Content-Disposition header of the attachment',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'List of attachments of the email. This will be present only after the processing is done.',
            ),
          ),
          deliveredAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Date when email was delivered successfully to the client’s webhook'),
          ),
          logs: v.pipe(
            v.array(
              v.partial(
                v.object({
                  date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date of the event'),
                  ),
                  type: v.pipe(
                    v.picklist(['received', 'processed', 'webhookFailed', 'webhookDelivered']),
                    v.description('Type of the event'),
                  ),
                }),
              ),
            ),
            v.description(
              'List of events/logs that describe the lifecycle of the email on the Brevo platform',
            ),
          ),
          messageId: v.pipe(
            v.string(),
            v.description(
              'Value of the Message-ID header. This will be present only after the processing is done.',
            ),
          ),
          receivedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date when email was received on SMTP relay'),
            v.metadata({ examples: ['2019-05-25T11:53:26Z'] }),
          ),
          recipient: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Recipient’s email address'),
          ),
          sender: v.pipe(v.pipe(v.string(), v.email()), v.description('Sender’s email address')),
          subject: v.pipe(
            v.string(),
            v.description(
              'Value of the Subject header. This will be present only after the processing is done.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundAttachmentsDownloadToken: t.procedure
    .input(v.object({ downloadToken: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
