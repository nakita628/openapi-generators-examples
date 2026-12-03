import { os } from '@orpc/server'
import * as z from 'zod'

export const getFaxHistoryExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/fax/history/export?filename={filename}',
    tags: ['Fax'],
    summary: 'Export Fax History',
  })
  .input(z.object({ filename: z.string() }))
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
    z.object({
      date_from: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      date_to: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      q: z.string(),
      order_by: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxPrice = os
  .route({ method: 'POST', path: '/fax/price', tags: ['Fax'], summary: 'Calculate Price' })
  .input(
    z
      .object({
        country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
        custom_string: z
          .string()
          .meta({
            description:
              'Your reference. Will be passed back with all replies and delivery reports.',
          })
          .exactOptional(),
        file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
        from: z
          .string()
          .meta({ description: 'Your sender id. Must be a valid fax number.' })
          .exactOptional(),
        from_email: z
          .string()
          .meta({ description: 'An email address where the reply should be emailed to.' })
          .exactOptional(),
        list_id: z
          .number()
          .meta({
            description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
          })
          .exactOptional(),
        messages: z.array(z.any()).meta({ description: 'Your messages.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFaxReceiptsRead = os
  .route({
    method: 'PUT',
    path: '/fax/receipts-read',
    tags: ['Fax'],
    summary: 'Mark Fax Delivery Receipts as read',
  })
  .input(
    z
      .object({
        date_before: z
          .number()
          .meta({
            description:
              'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
          })
          .exactOptional(),
      })
      .meta({ examples: [{ date_before: 1441958441 }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxReceiptsMessageId = os
  .route({
    method: 'GET',
    path: '/fax/receipts/{message_id}',
    tags: ['Fax'],
    summary: 'Get a Specific Fax Delivery Receipt',
  })
  .input(z.object({ message_id: z.string() }))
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
    z
      .object({
        country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
        custom_string: z
          .string()
          .meta({
            description:
              'Your reference. Will be passed back with all replies and delivery reports.',
          })
          .exactOptional(),
        file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
        from: z
          .string()
          .meta({ description: 'Your sender id. Must be a valid fax number.' })
          .exactOptional(),
        from_email: z
          .string()
          .meta({ description: 'An email address where the reply should be emailed to.' })
          .exactOptional(),
        list_id: z
          .number()
          .meta({
            description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
          })
          .exactOptional(),
        messages: z.array(z.any()).meta({ description: 'Your messages.' }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
