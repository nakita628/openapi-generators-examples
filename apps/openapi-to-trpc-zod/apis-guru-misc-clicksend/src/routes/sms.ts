import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const smsRouter = t.router({
  putSmsCancelAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSmsEmailSms: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsEmailSms: t.procedure
    .input(
      z
        .object({
          email_address: z.string().meta({ description: 'Your email address.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsEmailSmsStrippedStrings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsEmailSmsStrippedStrings: t.procedure
    .input(
      z
        .object({
          strip_string: z
            .string()
            .meta({ description: 'The string that you want to strip from the body of email.' }),
        })
        .meta({ examples: [{ strip_string: '~~~test~~~' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsEmailSmsStrippedStringsRuleId: t.procedure
    .input(z.object({ rule_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsEmailSmsStrippedStringsRuleId: t.procedure
    .input(
      z.object({
        rule_id: z.number(),
        strip_string: z
          .string()
          .meta({ description: 'The string that you want to strip from the body of email.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsEmailSmsStrippedStringsRuleId: t.procedure
    .input(z.object({ rule_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsEmailSmsEmailAddressId: t.procedure
    .input(z.object({ email_address_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsEmailSmsEmailAddressId: t.procedure
    .input(
      z.object({
        email_address_id: z.number(),
        email_address: z.string().meta({ description: 'Your email address.' }),
        from: z
          .string()
          .meta({
            description:
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsEmailSmsEmailAddressId: t.procedure
    .input(z.object({ email_address_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsHistoryExportFilenameFilename: t.procedure
    .input(z.object({ filename: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsHistoryDateFromDateFromDateToDateTo: t.procedure
    .input(z.object({ date_from: z.string(), date_to: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsInbound: t.procedure
    .input(
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsInboundRead: t.procedure
    .input(
      z
        .object({
          date_before: z
            .number()
            .meta({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
            }),
        })
        .meta({ examples: [{ date_before: 1442398100 }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsInboundReadMessageId: t.procedure
    .input(z.object({ message_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsInboundOutboundMessageId: t.procedure
    .input(z.object({ outbound_message_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsPrice: t.procedure
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
          examples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  from: 'sendmobile',
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  from: 'sendlist',
                  list_id: 428,
                  schedule: 1436876011,
                  source: 'php',
                },
              ],
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsReceipts: t.procedure
    .input(
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsReceiptsRead: t.procedure
    .input(
      z
        .object({
          date_before: z
            .number()
            .meta({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ date_before: 1441958441 }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsReceiptsMessageId: t.procedure.input(z.object({ message_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsSend: t.procedure
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          from_email: z
            .string()
            .meta({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
          examples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  from: 'sendmobile',
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  from: 'sendlist',
                  list_id: 428,
                  schedule: 1436876011,
                  source: 'php',
                },
              ],
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsTemplates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsTemplates: t.procedure
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your template body.' }),
          template_name: z.string().meta({ description: 'Your template name.' }),
        })
        .meta({
          examples: [
            {
              body: 'This is a sample content: H7YI68B3yk for this template.',
              template_name: 'Template 501916',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsTemplatesTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        body: z.string().meta({ description: 'Your template body.' }),
        template_name: z.string().meta({ description: 'Your template name.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsMessageIdCancel: t.procedure.input(z.object({ message_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
