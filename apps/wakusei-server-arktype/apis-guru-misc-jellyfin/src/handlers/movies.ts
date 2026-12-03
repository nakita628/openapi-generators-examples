import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ItemFieldsSchema,
  RecommendationDtoSchema,
} from '../components'

export const getMoviesRecommendations = os
  .route({
    method: 'GET',
    path: '/Movies/Recommendations',
    tags: ['Movies'],
    summary: 'Gets movie recommendations.',
    successDescription: 'Movie recommendations returned.',
  })
  .input(
    type({
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user id, and attach user data.',
      ),
      'parentId?': type('string.uuid | null').describe(
        'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ItemFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The fields to return.'),
      ),
      'categoryLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The max number of categories to return.'),
      'itemLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The max number of items to return per category.'),
    }),
  )
  .output(type(RecommendationDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesItemIdSimilar = os
  .route({
    method: 'GET',
    path: '/Movies/{itemId}/Similar',
    tags: ['Library'],
    summary: 'Gets similar items.',
    successDescription: 'Similar items returned.',
  })
  .input(
    type({
      itemId: type('string.uuid').describe('The item id.'),
      'excludeArtistIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe('Exclude artist ids.'),
      ),
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user id, and attach user data.',
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The maximum number of records to return.'),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ItemFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          ),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
