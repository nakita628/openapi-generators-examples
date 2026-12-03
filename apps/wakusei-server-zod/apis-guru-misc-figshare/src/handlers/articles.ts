import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
      page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(10n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      order: z
        .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
        .default('published_date')
        .exactOptional(),
      order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      published_since: z.string().exactOptional(),
      modified_since: z.string().exactOptional(),
      group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      resource_doi: z.string().exactOptional(),
      item_type: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      doi: z.string().exactOptional(),
      handle: z.string().exactOptional(),
    }),
  )
  .output(z.array(ArticleSchema))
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
  .output(z.array(ArticleWithProjectSchema))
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
  .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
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
  .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(z.array(PublicFileSchema))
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
    z.object({
      article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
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
  .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(z.array(ArticleVersionsSchema))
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
    z.object({
      article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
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
    z.object({
      article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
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
    z.object({
      article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
    }),
  )
  .output(ArticleEmbargoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
