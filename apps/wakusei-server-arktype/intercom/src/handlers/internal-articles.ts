import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateInternalArticleRequestSchema,
  DeletedInternalArticleObjectSchema,
  InternalArticleListSchema,
  InternalArticleSchema,
  InternalArticleSearchResponseSchema,
  TagSchema,
} from '../components'

export const getInternalArticles = os
  .route({
    method: 'GET',
    path: '/internal_articles',
    tags: ['Internal Articles'],
    summary: 'List all articles',
    description:
      'You can fetch a list of all internal articles by making a GET request to `https://api.intercom.io/internal_articles`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
    successDescription:
      'successful. `pages.page` and `pages.per_page` are returned as strings when you send `page` and `per_page` in the request, and as integers otherwise.',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InternalArticleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInternalArticles = os
  .route({
    method: 'POST',
    path: '/internal_articles',
    tags: ['Internal Articles'],
    summary: 'Create an internal article',
    description:
      'You can create a new internal article by making a POST request to `https://api.intercom.io/internal_articles`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'internal article created',
  })
  .input(CreateInternalArticleRequestSchema)
  .output(InternalArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternalArticlesInternalArticleId = os
  .route({
    method: 'GET',
    path: '/internal_articles/{internal_article_id}',
    tags: ['Internal Articles'],
    summary: 'Retrieve an internal article',
    description:
      'You can fetch the details of a single internal article by making a GET request to `https://api.intercom.io/internal_articles/<id>`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'Internal article found',
  })
  .input(
    type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InternalArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInternalArticlesInternalArticleId = os
  .route({
    method: 'PUT',
    path: '/internal_articles/{internal_article_id}',
    tags: ['Internal Articles'],
    summary: 'Update an internal article',
    description:
      'You can update the details of a single internal article by making a PUT request to `https://api.intercom.io/internal_articles/<id>`.\n\nFields you leave out keep their current values.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'title?': type('string').describe('The title of the article.'),
      'body?': type('string').describe(
        'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
      ),
      'body_markdown?': type('string').describe(
        'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
      ),
      'json_blocks?': type(type({}))
        .array()
        .describe(
          'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
        ),
      'locale?': type('string').describe(
        'The locale of the article. If omitted, the existing locale is kept.',
      ),
      'author_id?': type('number.integer').describe('The id of the author of the article.'),
      'owner_id?': type('number.integer').describe('The id of the author of the article.'),
      'folder_id?': type('number.integer | null').describe(
        'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
      ),
      'audience_ids?': type('number.integer[] | null').describe(
        'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
      ),
      'ai_chatbot_availability?': type('boolean').describe(
        'Whether the internal article should be available for AI Chatbot (Fin).',
      ),
      'ai_copilot_availability?': type('boolean').describe(
        'Whether the internal article should be available for AI Copilot.',
      ),
      'ai_sales_agent_availability?': type('boolean').describe(
        'Whether the internal article should be available for AI Sales Agent.',
      ),
    }),
  )
  .output(InternalArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInternalArticlesInternalArticleId = os
  .route({
    method: 'DELETE',
    path: '/internal_articles/{internal_article_id}',
    tags: ['Internal Articles'],
    summary: 'Delete an internal article',
    description:
      'You can delete a single internal article by making a DELETE request to `https://api.intercom.io/internal_articles/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeletedInternalArticleObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInternalArticlesInternalArticleIdTags = os
  .route({
    method: 'POST',
    path: '/internal_articles/{internal_article_id}/tags',
    tags: ['Internal Articles', 'Tags'],
    summary: 'Add a tag to an internal article',
    description:
      'Apply an existing tag to an internal article. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'Tag applied',
  })
  .input(
    type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').describe(
        'The unique identifier of the tag to apply, as given by Intercom.',
      ),
      'admin_id?': type('string | null').describe(
        'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
      ),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInternalArticlesInternalArticleIdTagsId = os
  .route({
    method: 'DELETE',
    path: '/internal_articles/{internal_article_id}/tags/{id}',
    tags: ['Internal Articles', 'Tags'],
    summary: 'Remove a tag from an internal article',
    description:
      'Remove a tag from an internal article. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'Tag removed',
  })
  .input(
    type({
      internal_article_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string'),
      'admin_id?': type('string'),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternalArticlesSearch = os
  .route({
    method: 'GET',
    path: '/internal_articles/search',
    tags: ['Internal Articles'],
    summary: 'Search for internal articles',
    description:
      'You can search for internal articles by making a GET request to `https://api.intercom.io/internal_articles/search`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'Search successful',
  })
  .input(
    type({
      'folder_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InternalArticleSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
