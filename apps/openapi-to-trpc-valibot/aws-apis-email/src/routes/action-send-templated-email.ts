import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddressListSchema, AddressSchema, MessageTagSchema } from '../components'

const t = initTRPC.create()

export const ActionSendTemplatedEmailRouter = t.router({
  getActionSendTemplatedEmail: t.procedure
    .input(
      v.object({
        Source: v.string(),
        Destination: v.pipe(
          v.partial(
            v.object({
              ToAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the To: line of the message.'),
                ),
              ]),
              CcAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the CC: line of the message.'),
                ),
              ]),
              BccAddresses: v.intersect([
                AddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('The recipients to place on the BCC: line of the message.'),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Represents the destination of the message, consisting of To:, CC:, and BCC: fields.</p> <note> <p>Amazon SES does not support the SMTPUTF8 extension, as described in <a href="https://tools.ietf.org/html/rfc6531">RFC6531</a>. For this reason, the <i>local part</i> of a destination email address (the part of the email address that precedes the @ sign) may only contain <a href="https://en.wikipedia.org/wiki/Email_address#Local-part">7-bit ASCII characters</a>. If the <i>domain part</i> of an address (the part after the @ sign) contains non-ASCII characters, they must be encoded using Punycode, as described in <a href="https://tools.ietf.org/html/rfc3492.html">RFC3492</a>.</p> </note>',
          ),
        ),
        ReplyToAddresses: v.optional(v.array(AddressSchema)),
        ReturnPath: v.optional(v.string()),
        SourceArn: v.optional(v.string()),
        ReturnPathArn: v.optional(v.string()),
        Tags: v.optional(v.array(MessageTagSchema)),
        ConfigurationSetName: v.optional(v.string()),
        Template: v.string(),
        TemplateArn: v.optional(v.string()),
        TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
        Action: v.literal('SendTemplatedEmail'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendTemplatedEmail: t.procedure
    .input(v.object({ Action: v.literal('SendTemplatedEmail'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
