import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        category: v.optional(v.string()),
        language: v.optional(v.optional(v.string(), 'en')),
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
      v.object({
        language: v.optional(v.optional(v.string(), 'en')),
        detailed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ id: v.string() })),
  putQshow: oc
    .route({
      method: 'PUT',
      path: '/qshow',
      tags: ['Qshow'],
      description: 'Create and add a new qshow to your private collection.',
      successDescription: '200  response',
    })
    .input(
      v.object({
        title: v.string(),
        description: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    .input(v.object({ id: v.string() })),
  patchQshow: oc
    .route({
      method: 'PATCH',
      path: '/qshow',
      tags: ['Qshow'],
      description: 'Update an existing qshow.',
      successDescription: '200  response',
    })
    .input(
      v.object({
        id: v.string(),
        title: v.optional(v.string()),
        description: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        public: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ id: v.string() })),
  postQshowQuotesAdd: oc
    .route({
      method: 'POST',
      path: '/qshow/quotes/add',
      tags: ['Qshow'],
      description: 'Add a quote to a given Qshow.',
      successDescription: '200  response',
    })
    .input(v.object({ id: v.string(), quoteid: v.string() })),
  postQshowQuotesRemove: oc
    .route({
      method: 'POST',
      path: '/qshow/quotes/remove',
      tags: ['Qshow'],
      description: 'Remove a quote to a given Qshow.',
      successDescription: '200  response',
    })
    .input(v.object({ id: v.string(), quoteid: v.string() })),
  getQuote: oc
    .route({
      method: 'GET',
      path: '/quote',
      tags: ['Quote', 'Private Quotes'],
      description: 'Gets a `Quote` with a given `id`.',
      successDescription: '200  response',
    })
    .input(v.object({ id: v.optional(v.string()) }))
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
      v.object({
        quote: v.string(),
        author: v.optional(v.string()),
        tags: v.optional(v.string()),
        language: v.optional(v.optional(v.string(), 'en')),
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
      v.object({
        quote: v.string(),
        author: v.optional(v.string()),
        tags: v.optional(v.string()),
        language: v.optional(v.optional(v.string(), 'en')),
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
    .input(v.object({ id: v.string() })),
  patchQuote: oc
    .route({
      method: 'PATCH',
      path: '/quote',
      tags: ['Private Quotes'],
      description: 'Update a quote',
      successDescription: '200  response',
    })
    .input(
      v.object({
        id: v.string(),
        quote: v.optional(v.string()),
        author: v.optional(v.string()),
        language: v.optional(v.optional(v.string(), 'en')),
        tags: v.optional(v.string()),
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
      v.object({
        language: v.optional(v.optional(v.string(), 'en')),
        detailed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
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
      v.object({
        query: v.optional(v.string()),
        language: v.optional(v.optional(v.string(), 'en')),
        detailed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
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
      v.object({
        query: v.optional(v.optional(v.string(), '0')),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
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
    .input(v.object({ quote_id: v.string() })),
  putQuoteDislike: oc
    .route({
      method: 'PUT',
      path: '/quote/dislike',
      tags: ['Quote'],
      description:
        "Dislike the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      successDescription: '200  response',
    })
    .input(v.object({ quote_id: v.string() })),
  deleteQuoteDislike: oc
    .route({
      method: 'DELETE',
      path: '/quote/dislike',
      tags: ['Quote'],
      description: 'Remove the disLike for the given Quote as a user of the API Key.',
      successDescription: '200  response',
    })
    .input(v.object({ quote_id: v.string() })),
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
      v.object({
        id: v.string(),
        binary: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
      v.object({
        quote_id: v.string(),
        bgimage_id: v.optional(v.optional(v.string(), 'theysaidso_default_background_image')),
        bg_color: v.optional(v.string()),
        font_id: v.optional(v.optional(v.string(), 'theysaidso_default_font')),
        text_color: v.optional(v.string()),
        text_size: v.optional(v.string()),
        halign: v.optional(v.optional(v.string(), 'center')),
        valign: v.optional(v.optional(v.string(), 'center')),
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        branding: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_transparent_layer: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ id: v.string() })),
  getQuoteImageBackgroundList: oc
    .route({
      method: 'GET',
      path: '/quote/image/background/list',
      tags: ['Quote Images'],
      description: 'Lists background images in your private collection. \n',
      successDescription: '200  response',
    })
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .input(v.object({ query: v.optional(v.string()) })),
  postQuoteImageBackgroundTagsAdd: oc
    .route({
      method: 'POST',
      path: '/quote/image/background/tags/add',
      tags: ['Quote Images'],
      description: 'Add a tag to a given Image.',
      successDescription: '200  response',
    })
    .input(v.object({ id: v.string(), tags: v.string() })),
  postQuoteImageBackgroundTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/image/background/tags/remove',
      tags: ['Quote Images'],
      description: 'Remove a tag from a given Image.',
      successDescription: '200  response',
    })
    .input(v.object({ id: v.string(), tags: v.string() })),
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
    .input(v.object({ id: v.string() })),
  getQuoteImageFontList: oc
    .route({
      method: 'GET',
      path: '/quote/image/font/list',
      tags: ['Quote Images'],
      description: 'Lists background images in your private collection. \n',
      successDescription: '200  response',
    })
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .input(v.object({ query: v.optional(v.string()) })),
  postQuoteImageFontTagsAdd: oc
    .route({
      method: 'POST',
      path: '/quote/image/font/tags/add',
      tags: ['Quote Images'],
      description: 'Add a tag to a given font.',
      successDescription: '200  response',
    })
    .input(v.object({ id: v.string(), tags: v.string() })),
  postQuoteImageFontTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/image/font/tags/remove',
      tags: ['Quote Images'],
      description: 'Remove a tag from a given Font.',
      successDescription: '200  response',
    })
    .input(v.object({ id: v.string(), tags: v.string() })),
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
      v.object({
        category: v.optional(v.string()),
        author: v.optional(v.string()),
        private: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ quote_id: v.string() })),
  putQuoteLike: oc
    .route({
      method: 'PUT',
      path: '/quote/like',
      tags: ['Quote'],
      description:
        "Like the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      successDescription: '200  response',
    })
    .input(v.object({ quote_id: v.string() })),
  deleteQuoteLike: oc
    .route({
      method: 'DELETE',
      path: '/quote/like',
      tags: ['Quote'],
      description: 'Remove the Like for the given Quote as a user of the API Key.',
      successDescription: '200  response',
    })
    .input(v.object({ quote_id: v.string() })),
  getQuoteList: oc
    .route({
      method: 'GET',
      path: '/quote/list',
      tags: ['Private Quotes'],
      description: 'Get the list of quotes in your private collection.',
      successDescription: '200  response',
    })
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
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
      v.object({
        language: v.optional(v.optional(v.string(), 'en')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        category: v.optional(v.string()),
        author: v.optional(v.string()),
        minlength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        maxlength: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '300',
            ),
            v.metadata({ default: 300 }),
          ),
        ),
        query: v.optional(v.string()),
        private: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        language: v.optional(v.optional(v.string(), 'en')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        sfw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ id: v.string(), tags: v.string() })),
  postQuoteTagsRemove: oc
    .route({
      method: 'POST',
      path: '/quote/tags/remove',
      tags: ['Private Quotes'],
      description: 'Remove a tag from a given quote.',
      successDescription: '200  response',
    })
    .input(v.object({ id: v.string(), tags: v.string() })),
}
