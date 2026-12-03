import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFaxHistoryExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/fax/history/export?filename={filename}',
    tags: ['Fax'],
    summary: 'Export Fax History',
  })
  .input(v.object({ filename: v.string() }))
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
    v.object({
      date_from: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      date_to: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      q: v.string(),
      order_by: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxPrice = os
  .route({ method: 'POST', path: '/fax/price', tags: ['Fax'], summary: 'Calculate Price' })
  .input(
    v.pipe(
      v.object({
        country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
        custom_string: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference. Will be passed back with all replies and delivery reports.',
            ),
          ),
        ),
        file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
        from: v.optional(
          v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
        ),
        from_email: v.optional(
          v.pipe(
            v.string(),
            v.description('An email address where the reply should be emailed to.'),
          ),
        ),
        list_id: v.optional(
          v.pipe(
            v.number(),
            v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
          ),
        ),
        messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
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
            file_url:
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
            messages: [
              {
                country: 'AF',
                custom_string: 'custom_string',
                from_email: 'will@smith.com',
                schedule: '1436874701',
                source: 'php',
                to: '+61261111111',
              },
              {
                country: 'AF',
                custom_string: 'custom_string',
                from_email: 'john@doe.com',
                schedule: '1436874701',
                source: 'php',
                to: '+61261111122',
              },
            ],
          },
        ],
      }),
    ),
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

export const putFaxReceiptsRead = os
  .route({
    method: 'PUT',
    path: '/fax/receipts-read',
    tags: ['Fax'],
    summary: 'Mark Fax Delivery Receipts as read',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          date_before: v.pipe(
            v.number(),
            v.description(
              'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            ),
          ),
        }),
      ),
      v.metadata({ examples: [{ date_before: 1441958441 }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxReceiptsMessageId = os
  .route({
    method: 'GET',
    path: '/fax/receipts/{message_id}',
    tags: ['Fax'],
    summary: 'Get a Specific Fax Delivery Receipt',
  })
  .input(v.object({ message_id: v.string() }))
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
    v.pipe(
      v.object({
        country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
        custom_string: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference. Will be passed back with all replies and delivery reports.',
            ),
          ),
        ),
        file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
        from: v.optional(
          v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
        ),
        from_email: v.optional(
          v.pipe(
            v.string(),
            v.description('An email address where the reply should be emailed to.'),
          ),
        ),
        list_id: v.optional(
          v.pipe(
            v.number(),
            v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
          ),
        ),
        messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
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
            file_url:
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
            messages: [
              {
                country: 'AF',
                custom_string: 'custom_string',
                from_email: 'will@smith.com',
                schedule: '1436874701',
                source: 'php',
                to: '+61261111111',
              },
              {
                country: 'AF',
                custom_string: 'custom_string',
                from_email: 'john@doe.com',
                schedule: '1436874701',
                source: 'php',
                to: '+61261111122',
              },
            ],
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
