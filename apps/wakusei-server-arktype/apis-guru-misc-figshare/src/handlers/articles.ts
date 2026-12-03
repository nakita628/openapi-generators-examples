import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': type(
        "'published_date' | 'modified_date' | 'views' | 'shares' | 'downloads' | 'cites'",
      ),
      'order_direction?': type("'asc' | 'desc'"),
      'institution?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'published_since?': type('string'),
      'modified_since?': type('string'),
      'group?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'resource_doi?': type('string'),
      'item_type?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'doi?': type('string'),
      'handle?': type('string'),
    }),
  )
  .output(type(ArticleSchema).array())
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
  .output(type(ArticleWithProjectSchema).array())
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(PublicFileSchema).array())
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(ArticleVersionsSchema).array())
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      v_number: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      v_number: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      v_number: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(ArticleEmbargoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
