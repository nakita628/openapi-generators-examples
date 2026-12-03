import { os } from '@orpc/server'
import * as v from 'valibot'

export const putSmsCancelAll = os
  .route({
    method: 'PUT',
    path: '/sms/cancel-all',
    tags: ['SMS'],
    summary: 'Cancel all Scheduled Messages',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsEmailSms = os
  .route({
    method: 'GET',
    path: '/sms/email-sms',
    tags: ['Email-to-SMS Allowed Address'],
    summary: 'List of Email-to-SMS Allowed Address',
    description: 'Get list of allowed email addresses.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsEmailSms = os
  .route({
    method: 'POST',
    path: '/sms/email-sms',
    tags: ['Email-to-SMS Allowed Address'],
    summary: 'Create Email to SMS Allowed Address',
    description: 'Create an allowed email address.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsEmailSmsStrippedStrings = os
  .route({
    method: 'GET',
    path: '/sms/email-sms-stripped-strings',
    tags: ['Email-to-SMS Stripped Strings'],
    summary: 'List Stripped Strings',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsEmailSmsStrippedStrings = os
  .route({
    method: 'POST',
    path: '/sms/email-sms-stripped-strings',
    tags: ['Email-to-SMS Stripped Strings'],
    summary: 'Create Stripped String',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsEmailSmsStrippedStringsRuleId = os
  .route({
    method: 'GET',
    path: '/sms/email-sms-stripped-strings/{rule_id}',
    tags: ['Email-to-SMS Stripped Strings'],
    summary: 'Find Specific Stripped String',
  })
  .input(
    v.object({
      rule_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsEmailSmsStrippedStringsRuleId = os
  .route({
    method: 'PUT',
    path: '/sms/email-sms-stripped-strings/{rule_id}',
    tags: ['Email-to-SMS Stripped Strings'],
    summary: 'Update Stripped String',
  })
  .input(
    v.object({
      rule_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      strip_string: v.optional(
        v.pipe(
          v.string(),
          v.description('The string that you want to strip from the body of email.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmsEmailSmsStrippedStringsRuleId = os
  .route({
    method: 'DELETE',
    path: '/sms/email-sms-stripped-strings/{rule_id}',
    tags: ['Email-to-SMS Stripped Strings'],
    summary: 'Delete Stripped String',
  })
  .input(
    v.object({
      rule_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsEmailSmsEmailAddressId = os
  .route({
    method: 'GET',
    path: '/sms/email-sms/{email_address_id}',
    tags: ['Email-to-SMS Allowed Address'],
    summary: 'Get specific Email-to-SMS Allowed Address',
    description: 'Get a specific allowed email address.',
  })
  .input(
    v.object({
      email_address_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsEmailSmsEmailAddressId = os
  .route({
    method: 'PUT',
    path: '/sms/email-sms/{email_address_id}',
    tags: ['Email-to-SMS Allowed Address'],
    summary: 'Update Email-to-SMS Allowed Address',
    description: 'Update a specific allowed email address.',
  })
  .input(
    v.object({
      email_address_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmsEmailSmsEmailAddressId = os
  .route({
    method: 'DELETE',
    path: '/sms/email-sms/{email_address_id}',
    tags: ['Email-to-SMS Allowed Address'],
    summary: 'Delete Email-to-SMS Allowed Address',
    description: 'Delete a specific allowed email address.',
  })
  .input(
    v.object({
      email_address_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsHistoryExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/sms/history/export?filename={filename}',
    tags: ['SMS'],
    summary: 'Export SMS History',
  })
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsHistoryDateFromDateFromDateToDateTo = os
  .route({
    method: 'GET',
    path: '/sms/history?date_from={date_from}&date_to={date_to}',
    tags: ['SMS'],
    summary: 'Get all History',
    description:
      "**SMS Delivery Status**\n\n**Status (status field)**\n\n| Status | Description |\n|---|---|---|\n| `Completed` | Added to delivery queue. Waiting to be sent to the network.|\n| `Sent` | Message sent to the network.|\n| `Cancelled` | Message cancelled.|\n| `Scheduled` | Message scheduled.|\n| `WaitApproval` | Waiting approval by our team. This is temporary and will change to 'Sent' once approved. This only happens for a few messages that are flagged for approval by our automated spam-detection system.|\n\n**Status Codes (status_code field)**\n\n| Code | Text | Description |\n|---|---|---|\n| `200` | Sent by network| Temporary success|\n| `201` | Received on handset| Permanent success|\n| `300` | Delivery failure| Permanent failure|\n| `301` | Delivery failure| Permanent failure|\n| `302` | Delivery failure| Temporary failure - supplier routing issue|",
  })
  .input(v.object({ date_from: v.string(), date_to: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsInbound = os
  .route({
    method: 'GET',
    path: '/sms/inbound',
    tags: ['SMS'],
    summary: 'Get all Inbound SMS - Pull',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsInbound = os
  .route({ method: 'POST', path: '/sms/inbound', tags: ['SMS'], summary: 'Add a Test Inbound SMS' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsInboundRead = os
  .route({
    method: 'PUT',
    path: '/sms/inbound-read',
    tags: ['SMS'],
    summary: 'Mark all Inbound SMS as read',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsInboundReadMessageId = os
  .route({
    method: 'PUT',
    path: '/sms/inbound-read/{message_id}',
    tags: ['SMS'],
    summary: 'Mark a specific Inbound SMS as read',
  })
  .input(v.object({ message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsInboundOutboundMessageId = os
  .route({
    method: 'GET',
    path: '/sms/inbound/{outbound_message_id}',
    tags: ['SMS'],
    summary: 'Get Specific Inbound - Pull',
  })
  .input(v.object({ outbound_message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsPrice = os
  .route({ method: 'POST', path: '/sms/price', tags: ['SMS'], summary: 'Calculate Price' })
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
            v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsReceipts = os
  .route({
    method: 'GET',
    path: '/sms/receipts',
    tags: ['SMS'],
    summary: 'Get all Delivery Receipts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsReceipts = os
  .route({
    method: 'POST',
    path: '/sms/receipts',
    tags: ['SMS'],
    summary: 'Add a Test Delivery Receipt',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsReceiptsRead = os
  .route({
    method: 'PUT',
    path: '/sms/receipts-read',
    tags: ['SMS'],
    summary: 'Mark Delivery Receipts as read',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsReceiptsMessageId = os
  .route({
    method: 'GET',
    path: '/sms/receipts/{message_id}',
    tags: ['SMS'],
    summary: 'Get a Specific Delivery Receipt',
  })
  .input(v.object({ message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsSend = os
  .route({
    method: 'POST',
    path: '/sms/send',
    tags: ['SMS'],
    summary: 'Send an SMS',
    description: 'You can post **up to 1000 messages** with each API call.',
  })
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
            v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSmsTemplates = os
  .route({
    method: 'GET',
    path: '/sms/templates',
    tags: ['SMS Templates'],
    summary: 'List of Templates',
    description: 'Get list of templates.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSmsTemplates = os
  .route({
    method: 'POST',
    path: '/sms/templates',
    tags: ['SMS Templates'],
    summary: 'Create a Template',
    description: 'Create new template.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsTemplatesTemplateId = os
  .route({
    method: 'PUT',
    path: '/sms/templates/{template_id}',
    tags: ['SMS Templates'],
    summary: 'Update a Template',
  })
  .input(
    v.object({
      template_id: v.string(),
      body: v.pipe(v.string(), v.description('Your template body.')),
      template_name: v.pipe(v.string(), v.description('Your template name.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSmsTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/sms/templates/{template_id}',
    tags: ['SMS Templates'],
    summary: 'Delete a Template',
  })
  .input(v.object({ template_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSmsMessageIdCancel = os
  .route({
    method: 'PUT',
    path: '/sms/{message_id}/cancel',
    tags: ['SMS'],
    summary: 'Cancel a Scheduled Message',
  })
  .input(v.object({ message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
