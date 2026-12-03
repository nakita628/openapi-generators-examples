import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFaxHistoryExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/fax/history/export?filename={filename}',
    tags: ['Fax'],
    summary: 'Export Fax History',
  })
  .input(type({ filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderBy = os
  .route({
    method: 'GET',
    path: '/fax/history?date_from={date_from}&date_to={date_to}&q={q}&order_by={order_by}',
    tags: ['Fax'],
    summary: 'Get Fax History',
    description: 'Get a list of Fax History.',
  })
  .input(
    type({
      date_from: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      date_to: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      q: type('string'),
      order_by: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxPrice = os
  .route({ method: 'POST', path: '/fax/price', tags: ['Fax'], summary: 'Calculate Price' })
  .input(
    type({
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      file_url: type('string').describe('Your URL to your PDF file.'),
      'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      messages: type('unknown[]').describe('Your messages.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxReceipts = os
  .route({
    method: 'GET',
    path: '/fax/receipts',
    tags: ['Fax'],
    summary: 'List of Fax Delivery Receipts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxReceipts = os
  .route({
    method: 'POST',
    path: '/fax/receipts',
    tags: ['Fax'],
    summary: 'Add a Test Delivery Receipt',
  })
  .input(
    type({
      url: type('string').describe(
        "Your URL if using the push option or 'poll' if using the pull option.",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFaxReceiptsRead = os
  .route({
    method: 'PUT',
    path: '/fax/receipts-read',
    tags: ['Fax'],
    summary: 'Mark Fax Delivery Receipts as read',
  })
  .input(
    type({
      'date_before?': type('number').describe(
        'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxReceiptsMessageId = os
  .route({
    method: 'GET',
    path: '/fax/receipts/{message_id}',
    tags: ['Fax'],
    summary: 'Get a Specific Fax Delivery Receipt',
  })
  .input(type({ message_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxSend = os
  .route({
    method: 'POST',
    path: '/fax/send',
    tags: ['Fax'],
    summary: 'Send Fax',
    description:
      '**Letter File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a PDF document. For example, you might generate the pdf on your server.\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/fax/send` endpoint.',
  })
  .input(
    type({
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      file_url: type('string').describe('Your URL to your PDF file.'),
      'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      messages: type('unknown[]').describe('Your messages.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
