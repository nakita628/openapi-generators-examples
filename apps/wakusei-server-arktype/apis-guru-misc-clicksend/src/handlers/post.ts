import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'areas?': type('unknown[]').describe(
        'List of location where you want to send your campaign, and the quantity per location.',
      ),
      file_urls: type('unknown[]').describe('Campaign file urls. You can submit max 2 file urls.'),
      name: type('string').describe('Campaign name.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      size: type('string').describe('Campaign file size. It can be A5 or DL.'),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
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
    type({
      'areas?': type('unknown[]').describe(
        'List of location where you want to send your campaign, and the quantity per location.',
      ),
      file_urls: type('unknown[]').describe('Campaign file urls. You can submit max 2 file urls.'),
      name: type('string').describe('Campaign name.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      size: type('string').describe('Campaign file size. It can be A5 or DL.'),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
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
  .input(type({ country: type('string'), query: type('string') }))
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
    type(type({ content: type('string').describe('Your file contents encoded in `base64`.') })).or(
      type({ address: type('string').describe('Your file contents encoded in `base64`.') }),
    ),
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
  .input(type({ filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostLettersPrice = os
  .route({
    method: 'POST',
    path: '/post/letters/price',
    tags: ['Post Letter'],
    summary: 'Calculate Price',
  })
  .input(
    type({
      'colour?': type('number').describe('Is it in colored?'),
      'duplex?': type('number').describe('Is it in duplex?'),
      file_url: type('string').describe('Your URL to your PDF file.'),
      'priority_post?': type('number').describe('Is it priority? 0 = Not Priority, 1 = Priority.'),
      'recipients?': type('unknown[]').describe('Your recipients.'),
      'template_used?': type('number').describe(
        'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
      ),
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
    type({
      'colour?': type('number').describe('Is it in colour? 0 = Black and White, 1 = Colour.'),
      'duplex?': type('number').describe('Is it in duplex? 0 = Simplex, 1 = Duplex.'),
      file_url: type('string').describe('Your URL to your PDF file.'),
      'priority_post?': type('number').describe('Is it priority? 0 = Not Priority, 1 = Priority.'),
      'recipients?': type('unknown[]').describe('Your recipients.'),
      'template_used?': type('number').describe(
        'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
      ),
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
  .input(type({ filename: type('string') }))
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
    type({
      file_urls: type('unknown[]').describe('Postcard file urls. You can submit max 2 file urls.'),
      recipients: type('unknown[]').describe('Your recipients.'),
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
    type({
      file_urls: type('unknown[]').describe('Postcard file urls. You can submit max 2 file urls.'),
      recipients: type('unknown[]').describe('Your recipients.'),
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
    type({
      address_city: type('string').describe('Your address city.'),
      address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
      address_line_1: type('string').describe('Your address line 1.'),
      'address_line_2?': type('string').describe('Your address line 2.'),
      address_name: type('string').describe('Your address name.'),
      address_postal_code: type('number').describe('Your address postal code.'),
      address_state: type('string').describe('Your address state.'),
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
    type({
      return_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      return_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      address_city: type('string').describe('Your address city.'),
      address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
      address_line_1: type('string').describe('Your address line 1.'),
      'address_line_2?': type('string').describe('Your address line 2.'),
      address_name: type('string').describe('Your address name.'),
      address_postal_code: type('number').describe('Your address postal code.'),
      address_state: type('string').describe('Your address state.'),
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
    type({
      return_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
