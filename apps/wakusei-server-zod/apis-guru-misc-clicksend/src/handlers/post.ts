import { os } from '@orpc/server'
import * as z from 'zod'

export const getPostDirectMailCampaigns = os
  .route({
    method: 'GET',
    path: '/post/direct-mail/campaigns',
    tags: ['Post Direct Mail'],
    summary: 'List Direct Mail Campaigns',
    description: 'Get list of direct mail campaigns.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostDirectMailCampaignsPrice = os
  .route({
    method: 'POST',
    path: '/post/direct-mail/campaigns/price',
    tags: ['Post Direct Mail'],
    summary: 'Calculate Direct Mail Campaign Price',
    description: 'Calculate direct mail campaign price.',
  })
  .input(
    z
      .object({
        areas: z
          .array(z.any())
          .meta({
            description:
              'List of location where you want to send your campaign, and the quantity per location.',
          })
          .exactOptional(),
        file_urls: z
          .array(z.any())
          .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
        name: z.string().meta({ description: 'Campaign name.' }),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
        source: z
          .string()
          .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            areas: [
              { location_id: 22, quantity: 12 },
              { location_id: 21, quantity: 10 },
              { location_id: 21, quantity: 10 },
            ],
            custom_string: 'Custom String',
            file_urls: [
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
              'https://rest.clicksend.com/files/F3CA1167-381B-47FE-A146-3DF87BE7EEC2.pdf',
            ],
            name: 'My Campaign',
            schedule: 1477384503,
            size: 'A5',
            source: 'My Source',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostDirectMailCampaignsSend = os
  .route({
    method: 'POST',
    path: '/post/direct-mail/campaigns/send',
    tags: ['Post Direct Mail'],
    summary: 'Create New Campaign',
    description: 'Create new direct mail campaign.',
  })
  .input(
    z
      .object({
        areas: z
          .array(z.any())
          .meta({
            description:
              'List of location where you want to send your campaign, and the quantity per location.',
          })
          .exactOptional(),
        file_urls: z
          .array(z.any())
          .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
        name: z.string().meta({ description: 'Campaign name.' }),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
        source: z
          .string()
          .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            areas: [
              { location_id: 1, quantity: 100 },
              { location_id: 2, quantity: 100 },
              { location_id: 3, quantity: 50 },
            ],
            file_urls: [
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
            ],
            name: 'My Campaign',
            schedule: 1477032023,
            size: 'A5',
            source: 'wordpress',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostDirectMailLocationsSearchCountryQQuery = os
  .route({
    method: 'GET',
    path: '/post/direct-mail/locations/search/{country}/?q={query}',
    tags: ['Post Direct Mail'],
    summary: 'Search Locations',
  })
  .input(z.object({ country: z.string(), query: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostLettersDetectAddress = os
  .route({
    method: 'POST',
    path: '/post/letters/detect-address',
    tags: ['Post Address Detection'],
    summary: 'Detect Address',
    description:
      "The `detect-address` endpoint accepts either a letter in PDF format or an address string and attempts to convert it to a standard address format. Note that the PDF should be in standard address format, having the recipient's name and address listed at the top.\n\nThe endpoint accepts two types of data:\n1. A PDF file in `base64` encoding. In this case, submit the `base64`-encoded PDF file contents in the `content` field of the request body.\n2. An address string. In this case, submit the address in a string using the `address` field of the request body.",
  })
  .input(
    z.union([
      z
        .object({
          content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
        })
        .meta({ examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
      z
        .object({
          address: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
        })
        .meta({ examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostLettersHistory = os
  .route({
    method: 'GET',
    path: '/post/letters/history',
    tags: ['Post Letter'],
    summary: 'Get Post Letter History',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostLettersHistoryExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/post/letters/history/export?filename={filename}',
    tags: ['Post Letter'],
    summary: 'Export Post Letter History',
  })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostLettersPrice = os
  .route({
    method: 'POST',
    path: '/post/letters/price',
    tags: ['Post Letter'],
    summary: 'Calculate Price',
  })
  .input(
    z
      .object({
        colour: z.number().meta({ description: 'Is it in colored?' }).exactOptional(),
        duplex: z.number().meta({ description: 'Is it in duplex?' }).exactOptional(),
        file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
        priority_post: z
          .number()
          .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
          .exactOptional(),
        recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
        template_used: z
          .number()
          .meta({
            description:
              'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            colour: 1,
            duplex: 0,
            file_url: 'http://yourdomain.com/file.pdf',
            priority_post: 0,
            recipients: [
              {
                address_city: 'CITY',
                address_country: 'AU',
                address_line_1: 'Address 1',
                address_line_2: 'Address 2',
                address_name: 'My Home Address',
                address_postal_code: 123456,
                address_state: 'State',
                custom_string: 'Custom kn0ChLhwn6',
                return_address_id: 1,
                schedule: 1449573604,
              },
            ],
            template_used: 1,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostLettersSend = os
  .route({
    method: 'POST',
    path: '/post/letters/send',
    tags: ['Post Letter'],
    summary: 'Send Post Letter',
    description:
      "**Supported File Types**\nWe support `pdf`, `docx` and `doc` files. Contact us to add support for any other file type. If you're using `docx` or `doc` files, you'll need to convert the file first using our uploads endpoint with the querystring parameter `convert=post` e.g. `POST /uploads?convert=post`. This will return a URL to the converted pdf file that can be used in the `/post/letters/send` endpoint.\n\n**Letter File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a `pdf` document. For example, you might generate the `pdf` on your server.\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/post/letters/send` endpoint.",
  })
  .input(
    z
      .object({
        colour: z
          .number()
          .meta({ description: 'Is it in colour? 0 = Black and White, 1 = Colour.' })
          .exactOptional(),
        duplex: z
          .number()
          .meta({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' })
          .exactOptional(),
        file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
        priority_post: z
          .number()
          .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
          .exactOptional(),
        recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
        template_used: z
          .number()
          .meta({
            description:
              'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            colour: 1,
            duplex: 0,
            file_url: 'http://yourdomain.com/file.pdf',
            priority_post: 0,
            recipients: [
              {
                address_city: 'CITY',
                address_country: 'AU',
                address_line_1: 'Address 1',
                address_line_2: 'Address 2',
                address_name: 'My Home Address',
                address_postal_code: 123456,
                address_state: 'State',
                custom_string: 'Custom kn0ChLhwn6',
                return_address_id: 1,
                schedule: 1449573604,
              },
            ],
            template_used: 1,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostPostcardsExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/post/postcards/export?filename={filename}',
    tags: ['Postcards'],
    summary: 'Export Postcard History',
  })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostPostcardsHistory = os
  .route({
    method: 'GET',
    path: '/post/postcards/history',
    tags: ['Postcards'],
    summary: 'Get Postcard History',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostPostcardsPrice = os
  .route({
    method: 'POST',
    path: '/post/postcards/price',
    tags: ['Postcards'],
    summary: 'Calculate Pricing',
    description:
      'For `file_urls` field. You can attach at least 1 and max of 2 PDF file urls.\n\n- Supply a single pdf with 2 pages (front and back)\n\n- Supply 2 urls to seperate PDFs',
  })
  .input(
    z
      .object({
        file_urls: z
          .array(z.any())
          .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
        recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
      })
      .meta({
        examples: [
          {
            file_urls: [
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
            ],
            recipients: [
              {
                address_city: 'City',
                address_country: 'AU',
                address_line_1: 'Address 1',
                address_line_2: '',
                address_name: 'John Smith',
                address_postal_code: '123456',
                address_state: 'State',
                custom_string: 'Custom abc123',
                return_address_id: 1,
              },
            ],
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostPostcardsSend = os
  .route({
    method: 'POST',
    path: '/post/postcards/send',
    tags: ['Postcards'],
    summary: 'Send Postcard',
    description:
      "**Supported File Types**\nWe support PDF, docx and doc. Contact us to add support for any other file type. If you're using docx or doc files, you'll need to convert the file first using our uploads endpoint with the querystring parameter ?convert=post. e.g. POST /uploads?convert=post. This will return a URL to the converted pdf file that can be used in the /post/postcards/send endpoint.\n\n**Postcard File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a PDF document. For example, you might generate the pdf on your server.\n\nFor `file_urls` field. You can attach at least 1 and max of 2 PDF file urls.\n\n- Supply a single pdf with 2 pages (front and back)\n\n- Supply 2 urls to seperate PDFs\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/post/postcards/send` endpoint.",
  })
  .input(
    z
      .object({
        file_urls: z
          .array(z.any())
          .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
        recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
      })
      .meta({
        examples: [
          {
            file_urls: [
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
              'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
            ],
            recipients: [
              {
                address_city: 'City',
                address_country: 'AU',
                address_line_1: 'Address 1',
                address_line_2: '',
                address_name: 'John Smith',
                address_postal_code: '123456',
                address_state: 'State',
                custom_string: 'Custom abc123',
                return_address_id: 1,
              },
            ],
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostReturnAddresses = os
  .route({
    method: 'GET',
    path: '/post/return-addresses',
    tags: ['Post Letter'],
    summary: 'Get List of Post Return Addresses',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostReturnAddresses = os
  .route({
    method: 'POST',
    path: '/post/return-addresses',
    tags: ['Post Letter'],
    summary: 'Create a Post Return Address',
  })
  .input(
    z
      .object({
        address_city: z.string().meta({ description: 'Your address city.' }),
        address_country: z
          .string()
          .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
        address_line_1: z.string().meta({ description: 'Your address line 1.' }),
        address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
        address_name: z.string().meta({ description: 'Your address name.' }),
        address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
        address_state: z.string().meta({ description: 'Your address state.' }),
      })
      .meta({
        examples: [
          {
            address_city: 'Flynn',
            address_country: 'AU',
            address_line_1: 'Maritime Avenue',
            address_line_2: '',
            address_name: 'John Smith',
            address_postal_code: 6302,
            address_state: 'WA',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostReturnAddressesReturnAddressId = os
  .route({
    method: 'GET',
    path: '/post/return-addresses/{return_address_id}',
    tags: ['Post Letter'],
    summary: 'Get Post Return Address',
  })
  .input(
    z.object({
      return_address_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPostReturnAddressesReturnAddressId = os
  .route({
    method: 'PUT',
    path: '/post/return-addresses/{return_address_id}',
    tags: ['Post Letter'],
    summary: 'Update Post Return Address',
  })
  .input(
    z.object({
      return_address_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      address_city: z.string().meta({ description: 'Your address city.' }),
      address_country: z
        .string()
        .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
      address_line_1: z.string().meta({ description: 'Your address line 1.' }),
      address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
      address_name: z.string().meta({ description: 'Your address name.' }),
      address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
      address_state: z.string().meta({ description: 'Your address state.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostReturnAddressesReturnAddressId = os
  .route({
    method: 'DELETE',
    path: '/post/return-addresses/{return_address_id}',
    tags: ['Post Letter'],
    summary: 'Delete Post Return Address',
  })
  .input(
    z.object({
      return_address_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
