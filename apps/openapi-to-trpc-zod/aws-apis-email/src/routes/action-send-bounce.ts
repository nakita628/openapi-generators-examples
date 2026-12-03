import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArrivalDateSchema,
  BouncedRecipientInfoSchema,
  ExtensionFieldListSchema,
  ReportingMtaSchema,
} from '../components'

const t = initTRPC.create()

export const ActionSendBounceRouter = t.router({
  getActionSendBounce: t.procedure
    .input(
      z.object({
        OriginalMessageId: z.string(),
        BounceSender: z.string(),
        Explanation: z.string().exactOptional(),
        MessageDsn: z
          .object({
            ReportingMta: z.intersection(
              ReportingMtaSchema,
              z
                .any()
                .meta({
                  description:
                    'The reporting MTA that attempted to deliver the message, formatted as specified in <a href="https://tools.ietf.org/html/rfc3464">RFC 3464</a> (<code>mta-name-type; mta-name</code>). The default value is <code>dns; inbound-smtp.[region].amazonaws.com</code>.',
                }),
            ),
            ArrivalDate: z
              .intersection(
                ArrivalDateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When the message was received by the reporting mail transfer agent (MTA), in <a href="https://www.ietf.org/rfc/rfc0822.txt">RFC 822</a> date-time format.',
                  }),
              )
              .exactOptional(),
            ExtensionFields: z
              .intersection(
                ExtensionFieldListSchema,
                z.any().meta({ description: 'Additional X-headers to include in the DSN.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Message-related information to include in the Delivery Status Notification (DSN) when an email that Amazon SES receives on your behalf bounces.</p> <p>For information about receiving email through Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email.html">Amazon SES Developer Guide</a>.</p>',
          })
          .exactOptional(),
        BouncedRecipientInfoList: z.array(BouncedRecipientInfoSchema),
        BounceSenderArn: z.string().exactOptional(),
        Action: z.literal('SendBounce'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendBounce: t.procedure
    .input(z.object({ Action: z.literal('SendBounce'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
