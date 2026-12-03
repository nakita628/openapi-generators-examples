import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(
      z.object({
        category: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    )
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
      z.object({
        language: z.string().default('en').exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ id: z.string() })),
  putQshow: oc
    .route({
      method: 'PUT',
      path: '/qshow',
      tags: ['Qshow'],
      description: 'Create and add a new qshow to your private collection.',
      successDescription: '200  response',
    })
    .input(
      z.object({
        title: z.string(),
        description: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.string() })),
  patchQshow: oc
    .route({
      method: 'PATCH',
      path: '/qshow',
      tags: ['Qshow'],
      description: 'Update an existing qshow.',
      successDescription: '200  response',
    })
    .input(
      z.object({
        id: z.string(),
        title: z.string().exactOptional(),
        description: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        public: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ id: z.string() })),
  postQshowQuotesAdd: oc
    .route({
      method: 'POST',
      path: '/qshow/quotes/add',
      tags: ['Qshow'],
      description: 'Add a quote to a given Qshow.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string(), quoteid: z.string() })),
  postQshowQuotesRemove: oc
    .route({
      method: 'POST',
      path: '/qshow/quotes/remove',
      tags: ['Qshow'],
      description: 'Remove a quote to a given Qshow.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string(), quoteid: z.string() })),
  getQuote: oc
    .route({
      method: 'GET',
      path: '/quote',
      tags: ['Quote', 'Private Quotes'],
      description: 'Gets a `Quote` with a given `id`.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string().exactOptional() }))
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
      z.object({
        quote: z.string(),
        author: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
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
      z.object({
        quote: z.string(),
        author: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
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
    .input(z.object({ id: z.string() })),
  patchQuote: oc
    .route({
      method: 'PATCH',
      path: '/quote',
      tags: ['Private Quotes'],
      description: 'Update a quote',
      successDescription: '200  response',
    })
    .input(
      z.object({
        id: z.string(),
        quote: z.string().exactOptional(),
        author: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
        tags: z.string().exactOptional(),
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
      z.object({
        language: z.string().default('en').exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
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
      z.object({
        query: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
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
      z.object({
        query: z.string().default('0').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(2)
          .exactOptional(),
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
    .input(z.object({ quote_id: z.string() })),
  putQuoteDislike: oc
    .route({
      method: 'PUT',
      path: '/quote/dislike',
      tags: ['Quote'],
      description:
        "Dislike the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      successDescription: '200  response',
    })
    .input(z.object({ quote_id: z.string() })),
  deleteQuoteDislike: oc
    .route({
      method: 'DELETE',
      path: '/quote/dislike',
      tags: ['Quote'],
      description: 'Remove the disLike for the given Quote as a user of the API Key.',
      successDescription: '200  response',
    })
    .input(z.object({ quote_id: z.string() })),
  getQuoteImage: oc
    .route({
      method: 'GET',
      path: '/quote/image',
      tags: ['Quote Images'],
      description:
        'Gets a Quote image for a given id. Response can be an image file as a binary or a base64 encoded contents wrapped in json. `TODO`\n',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string(), binary: z.stringbool().default(true).exactOptional() })),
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
      z.object({
        quote_id: z.string(),
        bgimage_id: z.string().default('theysaidso_default_background_image').exactOptional(),
        bg_color: z.string().exactOptional(),
        font_id: z.string().default('theysaidso_default_font').exactOptional(),
        text_color: z.string().exactOptional(),
        text_size: z.string().exactOptional(),
        halign: z.string().default('center').exactOptional(),
        valign: z.string().default('center').exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        branding: z.stringbool().default(false).exactOptional(),
        include_transparent_layer: z.stringbool().default(true).exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ id: z.string() })),
  getQuoteImageBackgroundList: oc
    .route({
      method: 'GET',
      path: '/quote/image/background/list',
      tags: ['Quote Images'],
      description: 'Lists background images in your private collection. \n',
      successDescription: '200  response',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ query: z.string().exactOptional() })),
  postQuoteImageBackgroundTagsAdd: oc
    .route({
      method: 'POST',
      path: '/quote/image/background/tags/add',
      tags: ['Quote Images'],
      description: 'Add a tag to a given Image.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string(), tags: z.string() })),
  postQuoteImageBackgroundTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/image/background/tags/remove',
      tags: ['Quote Images'],
      description: 'Remove a tag from a given Image.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string(), tags: z.string() })),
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
    .input(z.object({ id: z.string() })),
  getQuoteImageFontList: oc
    .route({
      method: 'GET',
      path: '/quote/image/font/list',
      tags: ['Quote Images'],
      description: 'Lists background images in your private collection. \n',
      successDescription: '200  response',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ query: z.string().exactOptional() })),
  postQuoteImageFontTagsAdd: oc
    .route({
      method: 'POST',
      path: '/quote/image/font/tags/add',
      tags: ['Quote Images'],
      description: 'Add a tag to a given font.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string(), tags: z.string() })),
  postQuoteImageFontTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/image/font/tags/remove',
      tags: ['Quote Images'],
      description: 'Remove a tag from a given Font.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string(), tags: z.string() })),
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
      z.object({
        category: z.string().exactOptional(),
        author: z.string().exactOptional(),
        private: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ quote_id: z.string() })),
  putQuoteLike: oc
    .route({
      method: 'PUT',
      path: '/quote/like',
      tags: ['Quote'],
      description:
        "Like the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      successDescription: '200  response',
    })
    .input(z.object({ quote_id: z.string() })),
  deleteQuoteLike: oc
    .route({
      method: 'DELETE',
      path: '/quote/like',
      tags: ['Quote'],
      description: 'Remove the Like for the given Quote as a user of the API Key.',
      successDescription: '200  response',
    })
    .input(z.object({ quote_id: z.string() })),
  getQuoteList: oc
    .route({
      method: 'GET',
      path: '/quote/list',
      tags: ['Private Quotes'],
      description: 'Get the list of quotes in your private collection.',
      successDescription: '200  response',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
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
      z.object({
        language: z.string().default('en').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        category: z.string().exactOptional(),
        author: z.string().exactOptional(),
        minlength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        maxlength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(300)
          .exactOptional(),
        query: z.string().exactOptional(),
        private: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        sfw: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ id: z.string(), tags: z.string() })),
  postQuoteTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/tags/remove',
      tags: ['Private Quotes'],
      description: 'Remove a tag from a given quote.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string(), tags: z.string() })),
}
