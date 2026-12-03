import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFeedDataSeries = os
  .route({
    method: 'GET',
    path: '/feed/data_series',
    tags: ['Export', 'News Feed'],
    summary: 'News Feed Card Analytics',
    description:
      'This endpoint allows you to retrieve a daily series of engagement stats for a card over time.\n\n### Components Used\n- [Card ID](https://www.braze.com/docs/api/identifier_types/)\n- [News Feed List](https://www.braze.com/docs/api/endpoints/export/news_feed/get_news_feed_cards/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) point in time - as ISO 8601 extended when unit is "hour" and as ISO 8601 date when unit is "day",\n            "clicks" : (int) ,\n            "impressions" : (int),\n            "unique_clicks" : (int),\n            "unique_impressions" : (int)\n        },\n        ...\n    ]\n}\n```',
  })
  .input(
    type({
      'card_id?': type('string'),
      'length?': type('string'),
      'unit?': type('string'),
      'ending_at?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedDetails = os
  .route({
    method: 'GET',
    path: '/feed/details',
    tags: ['Export', 'News Feed'],
    summary: 'News Feed Cards Details',
    description:
      'This endpoint allows you to retrieve relevant information on the card, which can be identified by the `card_id`.\n\n### Components Used\n- [Card ID](https://www.braze.com/docs/api/identifier_types/)\n- [News Feed List](https://www.braze.com/docs/api/endpoints/export/news_feed/get_news_feed_cards/)\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) The status of the export, returns \'success\' when completed without errors,\n    "created_at" : (string) Date created as ISO 8601 date,\n    "updated_at" : (string) Date last updated as ISO 8601 date,\n    "name" : (string) Card name,\n    "publish_at" : (string) Date card was published as ISO 8601 date,\n    "end_at" : (string) Date card will stop displaying for users as ISO 8601 date,\n    "tags" : (array) Tag names associated with the card,\n    "title" : (string) Title of the card,\n    "image_url" : (string) Image URL used by this card,\n    "extras" : (dictionary) Dictionary containing key-value pair data attached to this card,\n    "description" : (string) Description text used by this card,\n    "archived": (boolean) whether this Card is archived,\n    "draft": (boolean) whether this Card is a draft,\n}\n```',
  })
  .input(type({ 'card_id?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedList = os
  .route({
    method: 'GET',
    path: '/feed/list',
    tags: ['Export', 'News Feed'],
    summary: 'News Feed Cards List',
    description:
      'This endpoint allows you to export a list of News Feed cards, each of which will include its name and Card API Identifier. The cards are returned in groups of 100 sorted by time of creation (oldest to newest by default).\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "cards" : [\n        {\n            "id" : (string) Card API Identifier,\n            "type" : (string) type of the card - NewsItem (classic cards), CaptionedImage, Banner or DevPick (cross-promotional cards),\n            "title" : (string) title of the card,\n            "tags" : (array) tag names associated with the card\n        },\n        ...\n    ]\n}\n```',
  })
  .input(
    type({
      'page?': type('string'),
      'include_archived?': type('string'),
      'sort_direction?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
