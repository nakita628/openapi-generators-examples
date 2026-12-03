import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  DayOfWeekSchema,
  DayPatternSchema,
  GetProgramsDtoSchema,
  GuideInfoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  KeepUntilSchema,
  ListingsProviderInfoSchema,
  LiveTvInfoSchema,
  NameIdPairSchema,
  NameValuePairSchema,
  RecordingStatusSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SeriesTimerInfoDtoSchema,
  SetChannelMappingDtoSchema,
  SortOrderSchema,
  TimerInfoDtoQueryResultSchema,
  TimerInfoDtoSchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
} from '../components'

export const getLiveTvChannelMappingOptions = os
  .route({
    method: 'GET',
    path: '/LiveTv/ChannelMappingOptions',
    tags: ['LiveTv'],
    summary: 'Get channel mapping options.',
    successDescription: 'Channel mapping options returned.',
  })
  .input(type({ 'providerId?': type('string | null').describe('Provider id.') }))
  .output(ChannelMappingOptionsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvChannelMappings = os
  .route({
    method: 'POST',
    path: '/LiveTv/ChannelMappings',
    tags: ['LiveTv'],
    summary: 'Set channel mappings.',
    successDescription: 'Created channel mapping returned.',
  })
  .input(SetChannelMappingDtoSchema)
  .output(TunerChannelMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvChannels = os
  .route({
    method: 'GET',
    path: '/LiveTv/Channels',
    tags: ['LiveTv'],
    summary: 'Gets available live tv channels.',
    successDescription: 'Available live tv channels returned.',
  })
  .input(
    type({
      'type?': ChannelTypeSchema,
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user and attach user data.',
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
      'isMovie?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for movies.'),
      ),
      'isSeries?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for series.'),
      ),
      'isNews?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for news.'),
      ),
      'isKids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for kids.'),
      ),
      'isSports?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for sports.'),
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
      'isFavorite?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by channels that are favorites, or not.'),
      ),
      'isLiked?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by channels that are liked, or not.'),
      ),
      'isDisliked?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by channels that are disliked, or not.'),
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
          .describe('"Optional. The image types to include in the output.'),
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
      'sortBy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Optional. Key to sort by.'),
      ),
      'sortOrder?': SortOrderSchema,
      'enableFavoriteSorting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Optional. Incorporate favorite and like status into channel sorting.'),
      'addCurrentProgram?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Optional. Adds current program info to each channel.'),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Channels/{channelId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv channel.',
    successDescription: 'Live tv channel returned.',
  })
  .input(
    type({
      channelId: type('string.uuid').describe('Channel id.'),
      'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvGuideInfo = os
  .route({
    method: 'GET',
    path: '/LiveTv/GuideInfo',
    tags: ['LiveTv'],
    summary: 'Get guid info.',
    successDescription: 'Guid info returned.',
  })
  .output(GuideInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvInfo = os
  .route({
    method: 'GET',
    path: '/LiveTv/Info',
    tags: ['LiveTv'],
    summary: 'Gets available live tv services.',
    successDescription: 'Available live tv services returned.',
  })
  .output(LiveTvInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvListingProviders = os
  .route({
    method: 'POST',
    path: '/LiveTv/ListingProviders',
    tags: ['LiveTv'],
    summary: 'Adds a listings provider.',
    successDescription: 'Created listings provider returned.',
  })
  .input(
    type({
      'pw?': type('string | null').describe('Password.'),
      'validateListings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Validate listings.'),
      'validateLogin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Validate login.'),
      'ChannelMappings?': type(type(NameValuePairSchema).array()).or('null'),
      'Country?': type('string | null'),
      'EnableAllTuners?': type('boolean'),
      'EnabledTuners?': type('string[] | null'),
      'Id?': type('string | null'),
      'KidsCategories?': type('string[] | null'),
      'ListingsId?': type('string | null'),
      'MovieCategories?': type('string[] | null'),
      'MoviePrefix?': type('string | null'),
      'NewsCategories?': type('string[] | null'),
      'Password?': type('string | null'),
      'Path?': type('string | null'),
      'PreferredLanguage?': type('string | null'),
      'SportsCategories?': type('string[] | null'),
      'Type?': type('string | null'),
      'UserAgent?': type('string | null'),
      'Username?': type('string | null'),
      'ZipCode?': type('string | null'),
    }),
  )
  .output(ListingsProviderInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvListingProviders = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/ListingProviders',
    tags: ['LiveTv'],
    summary: 'Delete listing provider.',
    successStatus: 204,
    successDescription: 'Listing provider deleted.',
  })
  .input(type({ 'id?': type('string | null').describe('Listing provider id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvListingProvidersDefault = os
  .route({
    method: 'GET',
    path: '/LiveTv/ListingProviders/Default',
    tags: ['LiveTv'],
    summary: 'Gets default listings provider info.',
    successDescription: 'Default listings provider info returned.',
  })
  .output(ListingsProviderInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvListingProvidersLineups = os
  .route({
    method: 'GET',
    path: '/LiveTv/ListingProviders/Lineups',
    tags: ['LiveTv'],
    summary: 'Gets available lineups.',
    successDescription: 'Available lineups returned.',
  })
  .input(
    type({
      'id?': type('string | null').describe('Provider id.'),
      'type?': type('string | null').describe('Provider type.'),
      'location?': type('string | null').describe('Location.'),
      'country?': type('string | null').describe('Country.'),
    }),
  )
  .output(type(NameIdPairSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvListingProvidersSchedulesDirectCountries = os
  .route({
    method: 'GET',
    path: '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    tags: ['LiveTv'],
    summary: 'Gets available countries.',
    successDescription: 'Available countries returned.',
  })
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvLiveRecordingsRecordingIdStream = os
  .route({
    method: 'GET',
    path: '/LiveTv/LiveRecordings/{recordingId}/stream',
    tags: ['LiveTv'],
    summary: 'Gets a live tv recording stream.',
    successDescription: 'Recording stream returned.',
  })
  .input(type({ recordingId: type('string').describe('Recording id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvLiveStreamFilesStreamIdStreamContainer = os
  .route({
    method: 'GET',
    path: '/LiveTv/LiveStreamFiles/{streamId}/stream.{container}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv channel stream.',
    successDescription: 'Stream returned.',
  })
  .input(
    type({
      streamId: type('string').describe('Stream id.'),
      container: type('string').describe('Container type.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvPrograms = os
  .route({
    method: 'GET',
    path: '/LiveTv/Programs',
    tags: ['LiveTv'],
    summary: 'Gets available live tv epgs.',
    successDescription: 'Live tv epgs returned.',
  })
  .input(
    type({
      'channelIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe('The channels to return guide information for.'),
      ),
      'userId?': type('string.uuid | null').describe('Optional. Filter by user id.'),
      'minStartDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The minimum premiere start date.'),
      'hasAired?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by programs that have completed airing, or not.'),
      ),
      'isAiring?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by programs that are currently airing, or not.'),
      ),
      'maxStartDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The maximum premiere start date.'),
      'minEndDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The minimum premiere end date.'),
      'maxEndDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The maximum premiere end date.'),
      'isMovie?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for movies.'),
      ),
      'isSeries?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for series.'),
      ),
      'isNews?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for news.'),
      ),
      'isKids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for kids.'),
      ),
      'isSports?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for sports.'),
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
      'sortBy?': type('string | null').describe(
        'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
      ),
      'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
      'genres?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('The genres to return guide information for.'),
      ),
      'genreIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe('The genre ids to return guide information for.'),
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
      'seriesTimerId?': type('string | null').describe('Optional. Filter by series timer id.'),
      'librarySeriesId?': type('string.uuid | null').describe(
        'Optional. Filter by library series id.',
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
      'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Retrieve total record count.'),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvPrograms = os
  .route({
    method: 'POST',
    path: '/LiveTv/Programs',
    tags: ['LiveTv'],
    summary: 'Gets available live tv epgs.',
    successDescription: 'Live tv epgs returned.',
  })
  .input(GetProgramsDtoSchema)
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvProgramsRecommended = os
  .route({
    method: 'GET',
    path: '/LiveTv/Programs/Recommended',
    tags: ['LiveTv'],
    summary: 'Gets recommended live tv epgs.',
    successDescription: 'Recommended epgs returned.',
  })
  .input(
    type({
      'userId?': type('string.uuid | null').describe('Optional. filter by user id.'),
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
      'isAiring?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by programs that are currently airing, or not.'),
      ),
      'hasAired?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by programs that have completed airing, or not.'),
      ),
      'isSeries?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for series.'),
      ),
      'isMovie?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for movies.'),
      ),
      'isNews?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for news.'),
      ),
      'isKids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for kids.'),
      ),
      'isSports?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for sports.'),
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
      'genreIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe('The genres to return guide information for.'),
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
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. include user data.'),
      ),
      'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Retrieve total record count.'),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvProgramsProgramId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Programs/{programId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv program.',
    successDescription: 'Program returned.',
  })
  .input(
    type({
      programId: type('string').describe('Program id.'),
      'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordings = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings',
    tags: ['LiveTv'],
    summary: 'Gets live tv recordings.',
    successDescription: 'Live tv recordings returned.',
  })
  .input(
    type({
      'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user and attach user data.',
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
      'status?': RecordingStatusSchema,
      'isInProgress?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by recordings that are in progress, or not.'),
      ),
      'seriesTimerId?': type('string | null').describe(
        'Optional. Filter by recordings belonging to a series timer.',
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
      'isMovie?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for movies.'),
      ),
      'isSeries?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for series.'),
      ),
      'isKids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for kids.'),
      ),
      'isSports?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for sports.'),
      ),
      'isNews?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for news.'),
      ),
      'isLibraryItem?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter for is library item.'),
      ),
      'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Optional. Return total record count.'),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsFolders = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Folders',
    tags: ['LiveTv'],
    summary: 'Gets recording folders.',
    successDescription: 'Recording folders returned.',
  })
  .input(
    type({
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user and attach user data.',
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsGroups = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Groups',
    tags: ['LiveTv'],
    summary: 'Gets live tv recording groups.',
    deprecated: true,
    successDescription: 'Recording groups returned.',
  })
  .input(
    type({
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user and attach user data.',
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Groups/{groupId}',
    tags: ['LiveTv'],
    summary: 'Get recording group.',
    deprecated: true,
  })
  .input(type({ groupId: type('string.uuid').describe('Group id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsSeries = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/Series',
    tags: ['LiveTv'],
    summary: 'Gets live tv recording series.',
    deprecated: true,
    successDescription: 'Live tv recordings returned.',
  })
  .input(
    type({
      'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user and attach user data.',
      ),
      'groupId?': type('string | null').describe('Optional. Filter by recording group.'),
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
      'status?': RecordingStatusSchema,
      'isInProgress?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by recordings that are in progress, or not.'),
      ),
      'seriesTimerId?': type('string | null').describe(
        'Optional. Filter by recordings belonging to a series timer.',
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
        .describe('Optional. Return total record count.'),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvRecordingsRecordingId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Recordings/{recordingId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv recording.',
    successDescription: 'Recording returned.',
  })
  .input(
    type({
      recordingId: type('string.uuid').describe('Recording id.'),
      'userId?': type('string.uuid | null').describe('Optional. Attach user data.'),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvRecordingsRecordingId = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/Recordings/{recordingId}',
    tags: ['LiveTv'],
    summary: 'Deletes a live tv recording.',
    successStatus: 204,
    successDescription: 'Recording deleted.',
  })
  .input(type({ recordingId: type('string.uuid').describe('Recording id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvSeriesTimers = os
  .route({
    method: 'GET',
    path: '/LiveTv/SeriesTimers',
    tags: ['LiveTv'],
    summary: 'Gets live tv series timers.',
    successDescription: 'Timers returned.',
  })
  .input(
    type({
      'sortBy?': type('string | null').describe('Optional. Sort by SortName or Priority.'),
      'sortOrder?': SortOrderSchema,
    }),
  )
  .output(SeriesTimerInfoDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvSeriesTimers = os
  .route({
    method: 'POST',
    path: '/LiveTv/SeriesTimers',
    tags: ['LiveTv'],
    summary: 'Creates a live tv series timer.',
    successStatus: 204,
    successDescription: 'Series timer info created.',
  })
  .input(SeriesTimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvSeriesTimersTimerId = os
  .route({
    method: 'GET',
    path: '/LiveTv/SeriesTimers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Gets a live tv series timer.',
    successDescription: 'Series timer returned.',
  })
  .input(type({ timerId: type('string').describe('Timer id.') }))
  .output(SeriesTimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvSeriesTimersTimerId = os
  .route({
    method: 'POST',
    path: '/LiveTv/SeriesTimers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Updates a live tv series timer.',
    successStatus: 204,
    successDescription: 'Series timer updated.',
  })
  .input(
    type({
      timerId: type('string').describe('Timer id.'),
      'ChannelId?': type('string.uuid').describe('ChannelId of the recording.'),
      'ChannelName?': type('string | null').describe('ChannelName of the recording.'),
      'ChannelPrimaryImageTag?': type('string | null'),
      'DayPattern?': DayPatternSchema,
      'Days?': type(type(DayOfWeekSchema).array()).or('null').describe('Gets or sets the days.'),
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end date of the recording, in UTC.'),
      'ExternalChannelId?': type('string | null').describe(
        'Gets or sets the external channel identifier.',
      ),
      'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
      'ExternalProgramId?': type('string | null').describe(
        'Gets or sets the external program identifier.',
      ),
      'Id?': type('string | null').describe('Id of the recording.'),
      'ImageTags?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe('Gets or sets the image tags.'),
      'IsPostPaddingRequired?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance is post padding required.',
      ),
      'IsPrePaddingRequired?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance is pre padding required.',
      ),
      'KeepUntil?': KeepUntilSchema,
      'KeepUpTo?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Name?': type('string | null').describe('Name of the recording.'),
      'Overview?': type('string | null').describe('Description of the recording.'),
      'ParentBackdropImageTags?': type('string[] | null').describe(
        'Gets or sets the parent backdrop image tags.',
      ),
      'ParentBackdropItemId?': type('string | null').describe(
        'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
      ),
      'ParentPrimaryImageItemId?': type('string | null').describe(
        'Gets or sets the parent primary image item identifier.',
      ),
      'ParentPrimaryImageTag?': type('string | null').describe(
        'Gets or sets the parent primary image tag.',
      ),
      'ParentThumbImageTag?': type('string | null').describe(
        'Gets or sets the parent thumb image tag.',
      ),
      'ParentThumbItemId?': type('string | null').describe(
        'Gets or sets the parent thumb item id.',
      ),
      'PostPaddingSeconds?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the post padding seconds.'),
      'PrePaddingSeconds?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the pre padding seconds.'),
      'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets or sets the priority.',
      ),
      'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
      'RecordAnyChannel?': type('boolean').describe(
        'Gets or sets a value indicating whether [record any channel].',
      ),
      'RecordAnyTime?': type('boolean').describe(
        'Gets or sets a value indicating whether [record any time].',
      ),
      'RecordNewOnly?': type('boolean').describe(
        'Gets or sets a value indicating whether [record new only].',
      ),
      'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
      'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
      'SkipEpisodesInLibrary?': type('boolean'),
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The start date of the recording, in UTC.'),
      'Type?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvSeriesTimersTimerId = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/SeriesTimers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Cancels a live tv series timer.',
    successStatus: 204,
    successDescription: 'Timer cancelled.',
  })
  .input(type({ timerId: type('string').describe('Timer id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimers = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers',
    tags: ['LiveTv'],
    summary: 'Gets the live tv timers.',
    successDescription: 'Success',
  })
  .input(
    type({
      'channelId?': type('string | null').describe('Optional. Filter by channel id.'),
      'seriesTimerId?': type('string | null').describe(
        'Optional. Filter by timers belonging to a series timer.',
      ),
      'isActive?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by timers that are active.'),
      ),
      'isScheduled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter by timers that are scheduled.'),
      ),
    }),
  )
  .output(TimerInfoDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvTimers = os
  .route({
    method: 'POST',
    path: '/LiveTv/Timers',
    tags: ['LiveTv'],
    summary: 'Creates a live tv timer.',
    successStatus: 204,
    successDescription: 'Timer created.',
  })
  .input(TimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimersDefaults = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers/Defaults',
    tags: ['LiveTv'],
    summary: 'Gets the default values for a new timer.',
    successDescription: 'Default values returned.',
  })
  .input(
    type({
      'programId?': type('string | null').describe(
        'Optional. To attach default values based on a program.',
      ),
    }),
  )
  .output(SeriesTimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTimersTimerId = os
  .route({
    method: 'GET',
    path: '/LiveTv/Timers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Gets a timer.',
    successDescription: 'Timer returned.',
  })
  .input(type({ timerId: type('string').describe('Timer id.') }))
  .output(TimerInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvTimersTimerId = os
  .route({
    method: 'POST',
    path: '/LiveTv/Timers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Updates a live tv timer.',
    successStatus: 204,
    successDescription: 'Timer updated.',
  })
  .input(
    type({
      timerId: type('string').describe('Timer id.'),
      'ChannelId?': type('string.uuid').describe('ChannelId of the recording.'),
      'ChannelName?': type('string | null').describe('ChannelName of the recording.'),
      'ChannelPrimaryImageTag?': type('string | null'),
      'EndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end date of the recording, in UTC.'),
      'ExternalChannelId?': type('string | null').describe(
        'Gets or sets the external channel identifier.',
      ),
      'ExternalId?': type('string | null').describe('Gets or sets the external identifier.'),
      'ExternalProgramId?': type('string | null').describe(
        'Gets or sets the external program identifier.',
      ),
      'ExternalSeriesTimerId?': type('string | null').describe(
        'Gets or sets the external series timer identifier.',
      ),
      'Id?': type('string | null').describe('Id of the recording.'),
      'IsPostPaddingRequired?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance is post padding required.',
      ),
      'IsPrePaddingRequired?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance is pre padding required.',
      ),
      'KeepUntil?': KeepUntilSchema,
      'Name?': type('string | null').describe('Name of the recording.'),
      'Overview?': type('string | null').describe('Description of the recording.'),
      'ParentBackdropImageTags?': type('string[] | null').describe(
        'Gets or sets the parent backdrop image tags.',
      ),
      'ParentBackdropItemId?': type('string | null').describe(
        'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
      ),
      'PostPaddingSeconds?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the post padding seconds.'),
      'PrePaddingSeconds?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the pre padding seconds.'),
      'Priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Gets or sets the priority.',
      ),
      'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
      'ProgramInfo?': BaseItemDtoSchema,
      'RunTimeTicks?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('Gets or sets the run time ticks.'),
      'SeriesTimerId?': type('string | null').describe('Gets or sets the series timer identifier.'),
      'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
      'ServiceName?': type('string | null').describe('Gets or sets the name of the service.'),
      'StartDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The start date of the recording, in UTC.'),
      'Status?': RecordingStatusSchema,
      'Type?': type('string | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvTimersTimerId = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/Timers/{timerId}',
    tags: ['LiveTv'],
    summary: 'Cancels a live tv timer.',
    successStatus: 204,
    successDescription: 'Timer deleted.',
  })
  .input(type({ timerId: type('string').describe('Timer id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvTunerHosts = os
  .route({
    method: 'POST',
    path: '/LiveTv/TunerHosts',
    tags: ['LiveTv'],
    summary: 'Adds a tuner host.',
    successDescription: 'Created tuner host returned.',
  })
  .input(TunerHostInfoSchema)
  .output(TunerHostInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveTvTunerHosts = os
  .route({
    method: 'DELETE',
    path: '/LiveTv/TunerHosts',
    tags: ['LiveTv'],
    summary: 'Deletes a tuner host.',
    successStatus: 204,
    successDescription: 'Tuner host deleted.',
  })
  .input(type({ 'id?': type('string | null').describe('Tuner host id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunerHostsTypes = os
  .route({
    method: 'GET',
    path: '/LiveTv/TunerHosts/Types',
    tags: ['LiveTv'],
    summary: 'Get tuner host types.',
    successDescription: 'Tuner host types returned.',
  })
  .output(type(NameIdPairSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunersDiscover = os
  .route({
    method: 'GET',
    path: '/LiveTv/Tuners/Discover',
    tags: ['LiveTv'],
    summary: 'Discover tuners.',
    successDescription: 'Tuners returned.',
  })
  .input(
    type({
      'newDevicesOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only discover new tuners.'),
    }),
  )
  .output(type(TunerHostInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunersDiscvover = os
  .route({
    method: 'GET',
    path: '/LiveTv/Tuners/Discvover',
    tags: ['LiveTv'],
    summary: 'Discover tuners.',
    successDescription: 'Tuners returned.',
  })
  .input(
    type({
      'newDevicesOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only discover new tuners.'),
    }),
  )
  .output(type(TunerHostInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveTvTunersTunerIdReset = os
  .route({
    method: 'POST',
    path: '/LiveTv/Tuners/{tunerId}/Reset',
    tags: ['LiveTv'],
    summary: 'Resets a tv tuner.',
    successStatus: 204,
    successDescription: 'Tuner reset.',
  })
  .input(type({ tunerId: type('string').describe('Tuner id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
