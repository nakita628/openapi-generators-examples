import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo = os
  .route({
    method: 'GET',
    path: '/mms/history?q={q}&order_by={order_by}&date_from={date_from}&date_to={date_to}',
    tags: ['MMS'],
    summary: 'Get MMS History',
  })
  .input(
    type({
      q: type('string'),
      order_by: type('string'),
      date_from: type('string'),
      date_to: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmsPrice = os
  .route({ method: 'POST', path: '/mms/price', tags: ['MMS'], summary: 'Get Price' })
  .input(
    type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      media_file: type('string').describe('Media file you want to send.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      subject: type('string').describe('Subject line. Maximum 20 characters.'),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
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
  .input(type({ message_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmsSend = os
  .route({ method: 'POST', path: '/mms/send', tags: ['MMS'], summary: 'Send MMS' })
  .input(
    type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'from?': type('string').describe(
        'The number to send from. Either leave blank or use a ClickSend number only.',
      ),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      media_file: type('string').describe('Media file you want to send.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      subject: type('string').describe('Subject line. Maximum 20 characters.'),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMmsMessageIdCancel = os
  .route({ method: 'PUT', path: '/mms/{message_id}/cancel', tags: ['MMS'], summary: 'Cancel MMS' })
  .input(type({ message_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
