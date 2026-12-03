import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPublicationIdForPublicationSlug = os
  .route({
    method: 'GET',
    path: '/publication/id_for/{publication_slug}',
    tags: ['Publication'],
    summary: 'Get Publication ID',
    description:
      "Returns the unique `publication_id` for the given `publication_slug`.\n\n**Note:** You can find the `publication_slug` from the publication's homepage URL.\n- medium.com/**publication_slug**\n",
  })
  .input(type({ publication_slug: type('string') }))
  .output(
    type({
      'publication_id?': type('string').describe('Unique hash id of the publication.'),
      'publication_slug?': type('string').describe(
        'Same publication slug that you passed in the path parameters.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicationPublicationId = os
  .route({
    method: 'GET',
    path: '/publication/{publication_id}',
    tags: ['Publication'],
    summary: 'Get Publication Info',
    description:
      'Returns the publication related information such as *Publication name, Tagline, Description, Tags, Followers Count, Twitter username, Instagram username, Facebook Page name, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
  })
  .input(type({ publication_id: type('string') }))
  .output(
    type({
      'creator?': 'string',
      'description?': 'string',
      'editors?': 'string[]',
      'facebook_pagename?': 'string',
      'followers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'id?': 'string',
      'instagram_username?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'tagline?': 'string',
      'tags?': 'string[]',
      'twitter_username?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicationPublicationIdArticles = os
  .route({
    method: 'GET',
    path: '/publication/{publication_id}/articles',
    tags: ['Publication'],
    summary: 'Get Publication Articles',
    description:
      'Returns the list of `articles_ids`, of the latest 25 articles, posted in that publication.\n',
  })
  .input(type({ publication_id: type('string'), 'from?': type('string') }))
  .output(type({ 'publication_articles?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicationPublicationIdNewsletter = os
  .route({
    method: 'GET',
    path: '/publication/{publication_id}/newsletter',
    tags: ['Publication'],
    summary: 'Get Publication Newsletter',
    description:
      'Returns the newsletter related information such as *id, name, description, slug, creator_id, subscribers, image_url, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
  })
  .input(type({ publication_id: type('string') }))
  .output(
    type({
      'creator_id?': 'string',
      'description?': 'string',
      'id?': 'string',
      'image?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'subscribers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
