import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ArticleCompleteSchema,
  ArticleConfidentialitySchema,
  ArticleEmbargoSchema,
  ArticleSchema,
  ArticleSearchSchema,
  ArticleVersionsSchema,
  ArticleWithProjectSchema,
  PublicFileSchema,
} from '../components'

export const getArticles = os
  .route({
    method: 'GET',
    path: '/articles',
    tags: ['articles'],
    summary: 'Public Articles',
    description: 'Returns a list of public articles',
    successDescription: 'OK. An array of articles',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
      order: v.optional(
        v.optional(
          v.picklist(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites']),
          'published_date',
        ),
      ),
      order_direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      institution: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      published_since: v.optional(v.string()),
      modified_since: v.optional(v.string()),
      group: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      resource_doi: v.optional(v.string()),
      item_type: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      doi: v.optional(v.string()),
      handle: v.optional(v.string()),
    }),
  )
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postArticlesSearch = os
  .route({
    method: 'POST',
    path: '/articles/search',
    tags: ['articles'],
    summary: 'Public Articles Search',
    description: 'Returns a list of public articles, filtered by the search parameters',
    successDescription: 'OK. An array of articles',
  })
  .input(ArticleSearchSchema)
  .output(v.array(ArticleWithProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleId = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}',
    tags: ['articles'],
    summary: 'View article details',
    description: 'View an article',
    successDescription: 'OK. Article representation',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleIdFiles = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}/files',
    tags: ['articles'],
    summary: 'List article files',
    description: 'Files list for article',
    successDescription: 'OK. List of article files',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(PublicFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}/files/{file_id}',
    tags: ['articles'],
    summary: 'Article file details',
    description: 'File by id',
    successDescription: 'OK. File representation',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(PublicFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleIdVersions = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}/versions',
    tags: ['articles'],
    summary: 'List article versions',
    description: 'List public article versions',
    successDescription: 'OK. Article version representations',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(ArticleVersionsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleIdVersionsVNumber = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}/versions/{v_number}',
    tags: ['articles'],
    summary: 'Article details for version',
    description: 'Article with specified version',
    successDescription: 'OK. Article representation',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v_number: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleIdVersionsVNumberConfidentiality = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}/versions/{v_number}/confidentiality',
    tags: ['articles'],
    summary: 'Public Article Confidentiality for article version',
    description:
      'Confidentiality for article version. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
    successDescription: 'OK. Confidentiality representation',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v_number: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleConfidentialitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleIdVersionsVNumberEmbargo = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}/versions/{v_number}/embargo',
    tags: ['articles'],
    summary: 'Public Article Embargo for article version',
    description: 'Embargo for article version',
    successDescription: 'OK. Embargo representation',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v_number: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleEmbargoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
