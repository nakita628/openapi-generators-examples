import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo = os
  .route({
    method: 'GET',
    path: '/mms/history?q={q}&order_by={order_by}&date_from={date_from}&date_to={date_to}',
    tags: ['MMS'],
    summary: 'Get MMS History',
  })
  .input(
    z.object({ q: z.string(), order_by: z.string(), date_from: z.string(), date_to: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmsPrice = os
  .route({ method: 'POST', path: '/mms/price', tags: ['MMS'], summary: 'Get Price' })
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
        media_file: z.string().meta({ description: 'Media file you want to send.' }),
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
        subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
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
  .input(z.object({ message_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmsSend = os
  .route({ method: 'POST', path: '/mms/send', tags: ['MMS'], summary: 'Send MMS' })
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
              'The number to send from. Either leave blank or use a ClickSend number only.',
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
        media_file: z.string().meta({ description: 'Media file you want to send.' }),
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
        subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMmsMessageIdCancel = os
  .route({ method: 'PUT', path: '/mms/{message_id}/cancel', tags: ['MMS'], summary: 'Cancel MMS' })
  .input(z.object({ message_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
