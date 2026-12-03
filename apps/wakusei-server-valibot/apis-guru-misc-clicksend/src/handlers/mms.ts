import { os } from '@orpc/server'
import * as v from 'valibot'

export const putMmsCancelAll = os
  .route({ method: 'PUT', path: '/mms/cancel-all', tags: ['MMS'], summary: 'Cancel All MMS' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMmsHistoryExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/mms/history/export?filename={filename}',
    tags: ['MMS'],
    summary: 'Export MMS History',
  })
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo = os
  .route({
    method: 'GET',
    path: '/mms/history?q={q}&order_by={order_by}&date_from={date_from}&date_to={date_to}',
    tags: ['MMS'],
    summary: 'Get MMS History',
  })
  .input(
    v.object({ q: v.string(), order_by: v.string(), date_from: v.string(), date_to: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmsPrice = os
  .route({ method: 'POST', path: '/mms/price', tags: ['MMS'], summary: 'Get Price' })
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
        media_file: v.pipe(v.string(), v.description('Media file you want to send.')),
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
        subject: v.pipe(v.string(), v.description('Subject line. Maximum 20 characters.')),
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
            media_file: 'http://yourdomain.com/tpLaX6A.gif',
            messages: [
              {
                body: 'This is a test body with special character: 英',
                country: 'AU',
                from: 'test',
                source: 'php',
                subject: 'This is a subject',
                to: '+61437111222',
              },
            ],
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMmsReceipts = os
  .route({
    method: 'GET',
    path: '/mms/receipts',
    tags: ['MMS'],
    summary: 'Get all Delivery Receipts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMmsReceiptsRead = os
  .route({
    method: 'PUT',
    path: '/mms/receipts-read',
    tags: ['MMS'],
    summary: 'Mark Receipts As Read',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMmsReceiptsMessageId = os
  .route({
    method: 'GET',
    path: '/mms/receipts/{message_id}',
    tags: ['MMS'],
    summary: 'Get Delivery Receipt',
  })
  .input(v.object({ message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmsSend = os
  .route({ method: 'POST', path: '/mms/send', tags: ['MMS'], summary: 'Send MMS' })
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
              'The number to send from. Either leave blank or use a ClickSend number only.',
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
        media_file: v.pipe(v.string(), v.description('Media file you want to send.')),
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
        subject: v.pipe(v.string(), v.description('Subject line. Maximum 20 characters.')),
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
            media_file: 'http://yourdomain.com/tpLaX6A.gif',
            messages: [
              {
                body: 'This is a test body with special character: 英',
                country: 'AU',
                from: 'test',
                source: 'php',
                subject: 'This is a subject',
                to: '+61437111222',
              },
            ],
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMmsMessageIdCancel = os
  .route({ method: 'PUT', path: '/mms/{message_id}/cancel', tags: ['MMS'], summary: 'Cancel MMS' })
  .input(v.object({ message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
