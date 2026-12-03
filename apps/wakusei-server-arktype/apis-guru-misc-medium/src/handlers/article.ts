import { os } from '@orpc/server'
import { type } from 'arktype'

export const getArticleArticleId = os
  .route({
    method: 'GET',
    path: '/article/{article_id}',
    tags: ['Article'],
    summary: 'Get Article Info',
    description:
      'Returns the article related information such as *Title, Subtitle, Tags,  Topics* (assigned by Medium), *Publication, Published date and time,  Clap Count, Voter Count, Word Count, Reading Time, Language, etc…*\n',
  })
  .input(type({ article_id: type('string') }))
  .output(
    type({
      'author?': 'string',
      'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'id?': 'string',
      'image_url?': 'string',
      'is_locked?': 'boolean',
      'is_series?': 'boolean',
      'lang?': 'string',
      'last_modified_at?': 'string',
      'publication_id?': 'string',
      'published_at?': 'string',
      'reading_time?': 'number',
      'responses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'subtitle?': 'string',
      'tags?': 'string[]',
      'title?': 'string',
      'topics?': 'string[]',
      'url?': 'string',
      'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'word_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticleArticleIdContent = os
  .route({
    method: 'GET',
    path: '/article/{article_id}/content',
    tags: ['Article'],
    summary: "Get Article's Content",
    description: 'Returns the content of an article/story, for the corresponding `article_id`\n',
  })
  .input(type({ article_id: type('string') }))
  .output(type({ 'content?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticleArticleIdFans = os
  .route({
    method: 'GET',
    path: '/article/{article_id}/fans',
    tags: ['Article'],
    summary: 'Get Article Fans',
    description:
      'Returns a list of `user_ids` of the people who clapped on the article (a.k.a `voters`).\n',
  })
  .input(type({ article_id: type('string') }))
  .output(
    type({
      'article_id?': 'string',
      'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'voters?': 'string[]',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticleArticleIdMarkdown = os
  .route({
    method: 'GET',
    path: '/article/{article_id}/markdown',
    tags: ['Article'],
    summary: "Get Article's Markdown",
    description:
      'Returns the markdown of an article/story from Medium, for the corresponding `article_id`\n',
  })
  .input(type({ article_id: type('string') }))
  .output(type({ 'markdown?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticleArticleIdRelated = os
  .route({
    method: 'GET',
    path: '/article/{article_id}/related',
    tags: ['Article'],
    summary: 'Get Related Articles',
    description:
      'Returns a list of `article_ids` of the related posts. (Length = 5)\n\n**Note:** If the given article is self-published, related posts will belong to the same author,  else related posts will belong to the publication in which the article is published.\n',
  })
  .input(type({ article_id: type('string') }))
  .output(type({ 'id?': 'string', 'related_articles?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticleArticleIdResponses = os
  .route({
    method: 'GET',
    path: '/article/{article_id}/responses',
    tags: ['Article'],
    summary: 'Get Article Responses',
    description:
      'Returns a list of responses (`response_ids`, same as `article_ids`) for a given article (`article_id`)\nNote: To see the content of the response, use the "Get Article\'s Content" endpoint\n',
  })
  .input(type({ article_id: type('string') }))
  .output(type({ 'id?': 'string', 'responses?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
