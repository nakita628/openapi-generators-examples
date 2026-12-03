import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ type: z.string() }))
  .output(
    z.object({
      Response: ContentModelsContentTypeDescriptionSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      locale: z.string(),
      head: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: ContentContentItemPublicContractSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      locale: z.string(),
      tag: z.string(),
      type: z.string(),
      head: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: ContentContentItemPublicContractSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      locale: z.string(),
      ctype: z.string().exactOptional(),
      currentpage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      head: z.stringbool().exactOptional(),
      searchtext: z.string().exactOptional(),
      source: z.string().exactOptional(),
      tag: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfContentItemPublicContractSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      locale: z.string(),
      tag: z.string(),
      type: z.string(),
      currentpage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      head: z.stringbool().exactOptional(),
      itemsperpage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfContentItemPublicContractSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
  .input(z.object({ searchtext: z.string(), size: z.string() }))
  .output(
    z.object({
      Response: z.object({}).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      pageToken: z.string(),
      categoryfilter: z.string().exactOptional(),
      includebody: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: ContentNewsArticleRssResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
