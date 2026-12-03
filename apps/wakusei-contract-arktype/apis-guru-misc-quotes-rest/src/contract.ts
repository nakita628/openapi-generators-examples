import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { QuoteResponseSchema } from './components'

export const contract = {
  getQod: oc
    .route({
      method: 'GET',
      path: '/qod',
      tags: ['Quote of the day'],
      description:
        'Gets `Quote of the Day`. Optional `category` param determines the category of returned quote of the day\n',
      successDescription: '200  response',
    })
    .input(type({ 'category?': type('string'), 'language?': type('string') }))
    .output(QuoteResponseSchema),
  getQodCategories: oc
    .route({
      method: 'GET',
      path: '/qod/categories',
      tags: ['Quote of the day'],
      description: 'Gets a list of `Quote of the Day` Categories.\n',
      successDescription: '200  response',
    })
    .input(
      type({
        'language?': type('string'),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getQodLanguages: oc.route({
    method: 'GET',
    path: '/qod/languages',
    tags: ['Quote of the day'],
    description: 'Gets a list of supported languages for `Quote of the Day`. \n',
    successDescription: '200  response',
  }),
  getQshow: oc
    .route({
      method: 'GET',
      path: '/qshow',
      tags: ['Qshow'],
      description: 'Gets a details about a qshow.\n',
      successDescription: '200  response',
    })
    .input(type({ id: type('string') })),
  putQshow: oc
    .route({
      method: 'PUT',
      path: '/qshow',
      tags: ['Qshow'],
      description: 'Create and add a new qshow to your private collection.',
      successDescription: '200  response',
    })
    .input(
      type({
        title: type('string'),
        'description?': type('string'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
  deleteQshow: oc
    .route({
      method: 'DELETE',
      path: '/qshow',
      tags: ['Qshow'],
      description: 'Delete a qshow.\n',
      successDescription: '200  response',
    })
    .input(type({ id: type('string') })),
  patchQshow: oc
    .route({
      method: 'PATCH',
      path: '/qshow',
      tags: ['Qshow'],
      description: 'Update an existing qshow.',
      successDescription: '200  response',
    })
    .input(
      type({
        id: type('string'),
        'title?': type('string'),
        'description?': type('string'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
  getQshowList: oc
    .route({
      method: 'GET',
      path: '/qshow/list',
      tags: ['Qshow'],
      description: 'Get the list of Qshows in They Said So platform.',
      successDescription: '200  response',
    })
    .input(
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getQshowQuotes: oc
    .route({
      method: 'GET',
      path: '/qshow/quotes',
      tags: ['Qshow'],
      description: 'Get the quotes in a given Qshow.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string') })),
  postQshowQuotesAdd: oc
    .route({
      method: 'POST',
      path: '/qshow/quotes/add',
      tags: ['Qshow'],
      description: 'Add a quote to a given Qshow.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string'), quoteid: type('string') })),
  postQshowQuotesRemove: oc
    .route({
      method: 'POST',
      path: '/qshow/quotes/remove',
      tags: ['Qshow'],
      description: 'Remove a quote to a given Qshow.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string'), quoteid: type('string') })),
  getQuote: oc
    .route({
      method: 'GET',
      path: '/quote',
      tags: ['Quote', 'Private Quotes'],
      description: 'Gets a `Quote` with a given `id`.',
      successDescription: '200  response',
    })
    .input(type({ 'id?': type('string') }))
    .output(QuoteResponseSchema),
  postQuote: oc
    .route({
      method: 'POST',
      path: '/quote',
      tags: ['Private Quotes'],
      description:
        "Add a new quote to your private collection. Same as 'PUT' but added since some clients don't handle PUT well.",
      successDescription: '200  response',
    })
    .input(
      type({
        quote: type('string'),
        'author?': type('string'),
        'tags?': type('string'),
        'language?': type('string'),
      }),
    ),
  putQuote: oc
    .route({
      method: 'PUT',
      path: '/quote',
      tags: ['Private Quotes'],
      description: 'Add a new quote to your private collection.',
      successDescription: '200  response',
    })
    .input(
      type({
        quote: type('string'),
        'author?': type('string'),
        'tags?': type('string'),
        'language?': type('string'),
      }),
    ),
  deleteQuote: oc
    .route({
      method: 'DELETE',
      path: '/quote',
      tags: ['Private Quotes'],
      description:
        'Delete a quote. The user needs to be the owner of the quote to be able to delete it.\n',
      successDescription: '200  response',
    })
    .input(type({ id: type('string') })),
  patchQuote: oc
    .route({
      method: 'PATCH',
      path: '/quote',
      tags: ['Private Quotes'],
      description: 'Update a quote',
      successDescription: '200  response',
    })
    .input(
      type({
        id: type('string'),
        'quote?': type('string'),
        'author?': type('string'),
        'language?': type('string'),
        'tags?': type('string'),
      }),
    ),
  getQuoteAuthorsPopular: oc
    .route({
      method: 'GET',
      path: '/quote/authors/popular',
      tags: ['Quote'],
      description: 'Gets a list of popular author names in the system. \n',
      successDescription: '200  response',
    })
    .input(
      type({
        'language?': type('string'),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getQuoteAuthorsSearch: oc
    .route({
      method: 'GET',
      path: '/quote/authors/search',
      tags: ['Quote'],
      description: 'Gets a list of author names in the system. \n',
      successDescription: '200  response',
    })
    .input(
      type({
        'query?': type('string'),
        'language?': type('string'),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getQuoteCategoriesPopular: oc
    .route({
      method: 'GET',
      path: '/quote/categories/popular',
      tags: ['Quote'],
      description: 'Gets a list of popular `Quote` Categories.\n',
      successDescription: '200  response',
    })
    .input(
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getQuoteCategoriesSearch: oc
    .route({
      method: 'GET',
      path: '/quote/categories/search',
      tags: ['Quote'],
      description: 'Gets a list of `Quote` Categories matching the query string.\n',
      successDescription: '200  response',
    })
    .input(
      type({
        'query?': type('string'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postQuoteDislike: oc
    .route({
      method: 'POST',
      path: '/quote/dislike',
      tags: ['Quote'],
      description:
        "Dislike the given Quote as a user of the API Key. Same as `put` but a convenient alias for those clients that don't support `put` cleanly.",
      successDescription: '200  response',
    })
    .input(type({ quote_id: type('string') })),
  putQuoteDislike: oc
    .route({
      method: 'PUT',
      path: '/quote/dislike',
      tags: ['Quote'],
      description:
        "Dislike the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      successDescription: '200  response',
    })
    .input(type({ quote_id: type('string') })),
  deleteQuoteDislike: oc
    .route({
      method: 'DELETE',
      path: '/quote/dislike',
      tags: ['Quote'],
      description: 'Remove the disLike for the given Quote as a user of the API Key.',
      successDescription: '200  response',
    })
    .input(type({ quote_id: type('string') })),
  getQuoteImage: oc
    .route({
      method: 'GET',
      path: '/quote/image',
      tags: ['Quote Images'],
      description:
        'Gets a Quote image for a given id. Response can be an image file as a binary or a base64 encoded contents wrapped in json. `TODO`\n',
      successDescription: '200  response',
    })
    .input(
      type({
        id: type('string'),
        'binary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  putQuoteImage: oc
    .route({
      method: 'PUT',
      path: '/quote/image',
      tags: ['Quote Images'],
      description:
        'Create a new quote image for a given quote. Choose background colors/images , choose different font styles and generate a beautiful quote image. Did you just had a feeling of being a god or what?!\n',
      successDescription: '200  response',
    })
    .input(
      type({
        quote_id: type('string'),
        'bgimage_id?': type('string'),
        'bg_color?': type('string'),
        'font_id?': type('string'),
        'text_color?': type('string'),
        'text_size?': type('string'),
        'halign?': type('string'),
        'valign?': type('string'),
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'branding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_transparent_layer?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  deleteQuoteImage: oc
    .route({
      method: 'DELETE',
      path: '/quote/image',
      tags: ['Quote Images'],
      description:
        'Delete a quote image. The user needs to be the owner of the quote image to be able to delete it.\n',
      successDescription: '200  response',
    })
    .input(type({ id: type('string') })),
  postQuoteImageBackground: oc.route({
    method: 'POST',
    path: '/quote/image/background',
    tags: ['Quote Images'],
    description: 'Add an image for use later as a quote background image.',
    successDescription: '200  response',
  }),
  deleteQuoteImageBackground: oc
    .route({
      method: 'DELETE',
      path: '/quote/image/background',
      tags: ['Quote Images'],
      description:
        'Delete a background image file. The user needs to be the owner of the background image to be able to delete it.\n',
      successDescription: '200  response',
    })
    .input(type({ id: type('string') })),
  getQuoteImageBackgroundList: oc
    .route({
      method: 'GET',
      path: '/quote/image/background/list',
      tags: ['Quote Images'],
      description: 'Lists background images in your private collection. \n',
      successDescription: '200  response',
    })
    .input(
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getQuoteImageBackgroundSearch: oc
    .route({
      method: 'GET',
      path: '/quote/image/background/search',
      tags: ['Quote Images'],
      description: 'Searches for a background image with a given tag. \n',
      successDescription: '200  response',
    })
    .input(type({ 'query?': type('string') })),
  postQuoteImageBackgroundTagsAdd: oc
    .route({
      method: 'POST',
      path: '/quote/image/background/tags/add',
      tags: ['Quote Images'],
      description: 'Add a tag to a given Image.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string'), tags: type('string') })),
  postQuoteImageBackgroundTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/image/background/tags/remove',
      tags: ['Quote Images'],
      description: 'Remove a tag from a given Image.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string'), tags: type('string') })),
  postQuoteImageFont: oc.route({
    method: 'POST',
    path: '/quote/image/font',
    tags: ['Quote Images'],
    description:
      'Add a font file for use later in creating a quote image. This is essentially a `PUT` but not many clients handle PUT with binary stream i.e. a file, gracefully.',
    successDescription: '200  response',
  }),
  deleteQuoteImageFont: oc
    .route({
      method: 'DELETE',
      path: '/quote/image/font',
      tags: ['Quote Images'],
      description:
        'Delete a font file. The user needs to be the owner of the font to be able to delete it.\n',
      successDescription: '200  response',
    })
    .input(type({ id: type('string') })),
  getQuoteImageFontList: oc
    .route({
      method: 'GET',
      path: '/quote/image/font/list',
      tags: ['Quote Images'],
      description: 'Lists background images in your private collection. \n',
      successDescription: '200  response',
    })
    .input(
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getQuoteImageFontSearch: oc
    .route({
      method: 'GET',
      path: '/quote/image/font/search',
      tags: ['Quote Images'],
      description: 'Searches for a font with a given tag. \n',
      successDescription: '200  response',
    })
    .input(type({ 'query?': type('string') })),
  postQuoteImageFontTagsAdd: oc
    .route({
      method: 'POST',
      path: '/quote/image/font/tags/add',
      tags: ['Quote Images'],
      description: 'Add a tag to a given font.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string'), tags: type('string') })),
  postQuoteImageFontTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/image/font/tags/remove',
      tags: ['Quote Images'],
      description: 'Remove a tag from a given Font.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string'), tags: type('string') })),
  getQuoteImageSearch: oc
    .route({
      method: 'GET',
      path: '/quote/image/search',
      tags: ['Quote Images'],
      description:
        'Gets a Random Quote image. Optional `category` param determines the category of quote used in the image. Optional `author` param gets the quote image of a given author. \n',
      successDescription: '200  response',
    })
    .input(
      type({
        'category?': type('string'),
        'author?': type('string'),
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postQuoteLike: oc
    .route({
      method: 'POST',
      path: '/quote/like',
      tags: ['Quote'],
      description:
        "Like the given Quote as a user of the API Key. Same as `PUT` but a convenient alias for those clients that don't support `PUT` cleanly.",
      successDescription: '200  response',
    })
    .input(type({ quote_id: type('string') })),
  putQuoteLike: oc
    .route({
      method: 'PUT',
      path: '/quote/like',
      tags: ['Quote'],
      description:
        "Like the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      successDescription: '200  response',
    })
    .input(type({ quote_id: type('string') })),
  deleteQuoteLike: oc
    .route({
      method: 'DELETE',
      path: '/quote/like',
      tags: ['Quote'],
      description: 'Remove the Like for the given Quote as a user of the API Key.',
      successDescription: '200  response',
    })
    .input(type({ quote_id: type('string') })),
  getQuoteList: oc
    .route({
      method: 'GET',
      path: '/quote/list',
      tags: ['Private Quotes'],
      description: 'Get the list of quotes in your private collection.',
      successDescription: '200  response',
    })
    .input(
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getQuoteRandom: oc
    .route({
      method: 'GET',
      path: '/quote/random',
      tags: ['Quote'],
      description:
        'Gets a `Random Quote`. When you are in a hurry this is what you call to get a random famous quote.',
      successDescription: '200  response',
    })
    .input(
      type({
        'language?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(QuoteResponseSchema),
  getQuoteSearch: oc
    .route({
      method: 'GET',
      path: '/quote/search',
      tags: ['Quote'],
      description:
        'Search for a `Quote` in They Said So platform. Optional `category` , `author`, `minlength`, `maxlength` params determines the filters applied while searching for the quote. ',
      successDescription: '200  response',
    })
    .input(
      type({
        'category?': type('string'),
        'author?': type('string'),
        'minlength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxlength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'query?': type('string'),
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(QuoteResponseSchema),
  postQuoteTagsAdd: oc
    .route({
      method: 'POST',
      path: '/quote/tags/add',
      tags: ['Private Quotes'],
      description: 'Add a tag to a given Quote.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string'), tags: type('string') })),
  postQuoteTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/tags/remove',
      tags: ['Private Quotes'],
      description: 'Remove a tag from a given quote.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string'), tags: type('string') })),
}
