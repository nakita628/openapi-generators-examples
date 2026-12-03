import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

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
      v.pipe(
        v.object({
          email_address: v.pipe(v.string(), v.description('Your email address.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsEmailSmsStrippedStrings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsEmailSmsStrippedStrings: t.procedure
    .input(
      v.pipe(
        v.object({
          strip_string: v.pipe(
            v.string(),
            v.description('The string that you want to strip from the body of email.'),
          ),
        }),
        v.metadata({ examples: [{ strip_string: '~~~test~~~' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsEmailSmsStrippedStringsRuleId: t.procedure
    .input(v.object({ rule_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsEmailSmsStrippedStringsRuleId: t.procedure
    .input(
      v.object({
        rule_id: v.number(),
        strip_string: v.optional(
          v.pipe(
            v.string(),
            v.description('The string that you want to strip from the body of email.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsEmailSmsStrippedStringsRuleId: t.procedure
    .input(v.object({ rule_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsEmailSmsEmailAddressId: t.procedure
    .input(v.object({ email_address_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsEmailSmsEmailAddressId: t.procedure
    .input(
      v.object({
        email_address_id: v.number(),
        email_address: v.pipe(v.string(), v.description('Your email address.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsEmailSmsEmailAddressId: t.procedure
    .input(v.object({ email_address_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsHistoryExportFilenameFilename: t.procedure
    .input(v.object({ filename: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsHistoryDateFromDateFromDateToDateTo: t.procedure
    .input(v.object({ date_from: v.string(), date_to: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsInbound: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsInbound: t.procedure
    .input(
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsInboundRead: t.procedure
    .input(
      v.pipe(
        v.object({
          date_before: v.pipe(
            v.number(),
            v.description(
              'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
            ),
          ),
        }),
        v.metadata({ examples: [{ date_before: 1442398100 }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsInboundReadMessageId: t.procedure
    .input(v.object({ message_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsInboundOutboundMessageId: t.procedure
    .input(v.object({ outbound_message_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsPrice: t.procedure
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsReceipts: t.procedure
    .input(
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsReceiptsRead: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            date_before: v.pipe(
              v.number(),
              v.description(
                'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ date_before: 1441958441 }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsReceiptsMessageId: t.procedure.input(v.object({ message_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsSend: t.procedure
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsTemplates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsTemplates: t.procedure
    .input(
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your template body.')),
          template_name: v.pipe(v.string(), v.description('Your template name.')),
        }),
        v.metadata({
          examples: [
            {
              body: 'This is a sample content: H7YI68B3yk for this template.',
              template_name: 'Template 501916',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsTemplatesTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        body: v.pipe(v.string(), v.description('Your template body.')),
        template_name: v.pipe(v.string(), v.description('Your template name.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsMessageIdCancel: t.procedure.input(v.object({ message_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
