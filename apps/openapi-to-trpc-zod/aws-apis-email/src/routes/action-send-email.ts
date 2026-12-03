import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressListSchema,
  AddressSchema,
  BodySchema,
  ContentSchema,
  MessageTagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionSendEmailRouter = t.router({
  getActionSendEmail: t.procedure
    .input(
      z.object({
        Source: z.string(),
        Destination: z
          .object({
            ToAddresses: z
              .intersection(
                AddressListSchema,
                z
                  .any()
                  .meta({ description: 'The recipients to place on the To: line of the message.' }),
              )
              .exactOptional(),
            CcAddresses: z
              .intersection(
                AddressListSchema,
                z
                  .any()
                  .meta({ description: 'The recipients to place on the CC: line of the message.' }),
              )
              .exactOptional(),
            BccAddresses: z
              .intersection(
                AddressListSchema,
                z
                  .any()
                  .meta({
                    description: 'The recipients to place on the BCC: line of the message.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
          }),
        Message: z
          .object({
            Subject: z.intersection(
              ContentSchema,
              z
                .any()
                .meta({
                  description:
                    "The subject of the message: A short summary of the content, which will appear in the recipient's inbox.",
                }),
            ),
            Body: z.intersection(BodySchema, z.any().meta({ description: 'The message body.' })),
          })
          .meta({
            description: 'Represents the message to be sent, composed of a subject and a body.',
          }),
        ReplyToAddresses: z.array(AddressSchema).exactOptional(),
        ReturnPath: z.string().exactOptional(),
        SourceArn: z.string().exactOptional(),
        ReturnPathArn: z.string().exactOptional(),
        Tags: z.array(MessageTagSchema).exactOptional(),
        ConfigurationSetName: z.string().exactOptional(),
        Action: z.literal('SendEmail'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendEmail: t.procedure
    .input(z.object({ Action: z.literal('SendEmail'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
