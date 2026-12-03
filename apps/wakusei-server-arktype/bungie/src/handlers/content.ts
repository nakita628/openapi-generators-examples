import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ContentContentItemPublicContractSchema,
  ContentModelsContentTypeDescriptionSchema,
  ContentNewsArticleRssResponseSchema,
  SearchResultOfContentItemPublicContractSchema,
} from '../components'

export const getContentGetContentTypeType = os
  .route({
    method: 'GET',
    path: '/Content/GetContentType/{type}/',
    tags: ['Content'],
    description: 'Gets an object describing a particular variant of content.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(type({ type: type('string') }))
  .output(
    type({
      'Response?': ContentModelsContentTypeDescriptionSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContentGetContentByIdIdLocale = os
  .route({
    method: 'GET',
    path: '/Content/GetContentById/{id}/{locale}/',
    tags: ['Content'],
    description: 'Returns a content item referenced by id',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      locale: type('string'),
      'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'Response?': ContentContentItemPublicContractSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContentGetContentByTagAndTypeTagTypeLocale = os
  .route({
    method: 'GET',
    path: '/Content/GetContentByTagAndType/{tag}/{type}/{locale}/',
    tags: ['Content'],
    description: 'Returns the newest item that matches a given tag and Content Type.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      locale: type('string'),
      tag: type('string'),
      type: type('string'),
      'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'Response?': ContentContentItemPublicContractSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContentSearchLocale = os
  .route({
    method: 'GET',
    path: '/Content/Search/{locale}/',
    tags: ['Content'],
    description:
      'Gets content based on querystring information passed in. Provides basic search and text search capabilities.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      locale: type('string'),
      'ctype?': type('string'),
      'currentpage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'searchtext?': type('string'),
      'source?': type('string'),
      'tag?': type('string'),
    }),
  )
  .output(
    type({
      'Response?': SearchResultOfContentItemPublicContractSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContentSearchContentByTagAndTypeTagTypeLocale = os
  .route({
    method: 'GET',
    path: '/Content/SearchContentByTagAndType/{tag}/{type}/{locale}/',
    tags: ['Content'],
    description: 'Searches for Content Items that match the given Tag and Content Type.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      locale: type('string'),
      tag: type('string'),
      type: type('string'),
      'currentpage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'itemsperpage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(
    type({
      'Response?': SearchResultOfContentItemPublicContractSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContentSearchHelpArticlesSearchtextSize = os
  .route({
    method: 'GET',
    path: '/Content/SearchHelpArticles/{searchtext}/{size}/',
    tags: ['Content'],
    description: 'Search for Help Articles.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(type({ searchtext: type('string'), size: type('string') }))
  .output(
    type({
      'Response?': type({}),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContentRssNewsArticlesPageToken = os
  .route({
    method: 'GET',
    path: '/Content/Rss/NewsArticles/{pageToken}/',
    tags: ['Content'],
    description: 'Returns a JSON string response that is the RSS feed for news articles.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      pageToken: type('string'),
      'categoryfilter?': type('string'),
      'includebody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'Response?': ContentNewsArticleRssResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
