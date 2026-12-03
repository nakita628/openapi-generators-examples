import { os } from '@orpc/server'
import { type } from 'arktype'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

export const getShowsNextUp = os
  .route({
    method: 'GET',
    path: '/Shows/NextUp',
    tags: ['TvShows'],
    summary: 'Gets a list of next up episodes.',
    successDescription: 'Success',
  })
  .input(
    type({
      'userId?': type('string.uuid | null').describe(
        'The user id of the user to get the next up episodes for.',
      ),
      'startIndex?': type('unknown').pipe(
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
          .describe(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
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
          .describe('Optional. Specify additional fields of information to return in the output.'),
      ),
      'seriesId?': type('string | null').describe('Optional. Filter by series id.'),
      'parentId?': type('string.uuid | null').describe(
        'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
      ),
      'enableImges?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include image information in output.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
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
          .describe('Optional. The max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include user data.'),
      ),
      'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to enable the total records count. Defaults to true.'),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsUpcoming = os
  .route({
    method: 'GET',
    path: '/Shows/Upcoming',
    tags: ['TvShows'],
    summary: 'Gets a list of upcoming episodes.',
    successDescription: 'Success',
  })
  .input(
    type({
      'userId?': type('string.uuid | null').describe(
        'The user id of the user to get the upcoming episodes for.',
      ),
      'startIndex?': type('unknown').pipe(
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
          .describe(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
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
          .describe('Optional. Specify additional fields of information to return in the output.'),
      ),
      'parentId?': type('string.uuid | null').describe(
        'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
      ),
      'enableImges?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include image information in output.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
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
          .describe('Optional. The max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include user data.'),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsItemIdSimilar = os
  .route({
    method: 'GET',
    path: '/Shows/{itemId}/Similar',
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

export const getShowsSeriesIdEpisodes = os
  .route({
    method: 'GET',
    path: '/Shows/{seriesId}/Episodes',
    tags: ['TvShows'],
    summary: 'Gets episodes for a tv season.',
    successDescription: 'Success',
  })
  .input(
    type({
      seriesId: type('string.uuid').describe('The series id.'),
      'userId?': type('string.uuid | null').describe('The user id.'),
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
      'season?': type('unknown').pipe(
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
          .describe('Optional filter by season number.'),
      ),
      'seasonId?': type('string.uuid | null').describe('Optional. Filter by season id.'),
      'isMissing?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by items that are missing episodes or not.'),
      ),
      'adjacentTo?': type('string | null').describe(
        'Optional. Return items that are siblings of a supplied item.',
      ),
      'startItemId?': type('string.uuid | null').describe(
        'Optional. Skip through the list until a given item is found.',
      ),
      'startIndex?': type('unknown').pipe(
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
          .describe(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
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
      'enableImages?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional, include image information in output.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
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
          .describe('Optional, the max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include user data.'),
      ),
      'sortBy?': type('string | null').describe(
        'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsSeriesIdSeasons = os
  .route({
    method: 'GET',
    path: '/Shows/{seriesId}/Seasons',
    tags: ['TvShows'],
    summary: 'Gets seasons for a tv series.',
    successDescription: 'Success',
  })
  .input(
    type({
      seriesId: type('string.uuid').describe('The series id.'),
      'userId?': type('string.uuid | null').describe('The user id.'),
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
      'isSpecialSeason?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by special season.'),
      ),
      'isMissing?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by items that are missing episodes or not.'),
      ),
      'adjacentTo?': type('string | null').describe(
        'Optional. Return items that are siblings of a supplied item.',
      ),
      'enableImages?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include image information in output.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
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
          .describe('Optional. The max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include user data.'),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
