import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      providerId: v.optional(v.pipe(v.nullable(v.string()), v.description('Provider id.'))),
    }),
  )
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
    v.object({
      type: v.optional(ChannelTypeSchema),
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Filter by user and attach user data.'),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
        ),
      ),
      isMovie: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for movies.'),
        ),
      ),
      isSeries: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for series.'),
        ),
      ),
      isNews: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for news.'),
        ),
      ),
      isKids: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for kids.'),
        ),
      ),
      isSports: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for sports.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The maximum number of records to return.'),
        ),
      ),
      isFavorite: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by channels that are favorites, or not.'),
        ),
      ),
      isLiked: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by channels that are liked, or not.'),
        ),
      ),
      isDisliked: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by channels that are disliked, or not.'),
        ),
      ),
      enableImages: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include image information in output.'),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The max number of images to return, per image type.'),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ImageTypeSchema),
              ),
            ),
          ),
          v.description('"Optional. The image types to include in the output.'),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ItemFieldsSchema),
              ),
            ),
          ),
          v.description(
            'Optional. Specify additional fields of information to return in the output.',
          ),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include user data.'),
        ),
      ),
      sortBy: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
          ),
          v.description('Optional. Key to sort by.'),
        ),
      ),
      sortOrder: v.optional(SortOrderSchema),
      enableFavoriteSorting: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Optional. Incorporate favorite and like status into channel sorting.'),
        ),
      ),
      addCurrentProgram: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Optional. Adds current program info to each channel.'),
        ),
      ),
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
    v.object({
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Channel id.'),
      ),
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Attach user data.'),
        ),
      ),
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
    v.object({
      pw: v.optional(v.pipe(v.nullable(v.string()), v.description('Password.'))),
      validateListings: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Validate listings.'),
        ),
      ),
      validateLogin: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Validate login.'),
        ),
      ),
      ChannelMappings: v.optional(v.nullable(v.array(NameValuePairSchema))),
      Country: v.optional(v.nullable(v.string())),
      EnableAllTuners: v.optional(v.boolean()),
      EnabledTuners: v.optional(v.nullable(v.array(v.string()))),
      Id: v.optional(v.nullable(v.string())),
      KidsCategories: v.optional(v.nullable(v.array(v.string()))),
      ListingsId: v.optional(v.nullable(v.string())),
      MovieCategories: v.optional(v.nullable(v.array(v.string()))),
      MoviePrefix: v.optional(v.nullable(v.string())),
      NewsCategories: v.optional(v.nullable(v.array(v.string()))),
      Password: v.optional(v.nullable(v.string())),
      Path: v.optional(v.nullable(v.string())),
      PreferredLanguage: v.optional(v.nullable(v.string())),
      SportsCategories: v.optional(v.nullable(v.array(v.string()))),
      Type: v.optional(v.nullable(v.string())),
      UserAgent: v.optional(v.nullable(v.string())),
      Username: v.optional(v.nullable(v.string())),
      ZipCode: v.optional(v.nullable(v.string())),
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
  .input(
    v.object({
      id: v.optional(v.pipe(v.nullable(v.string()), v.description('Listing provider id.'))),
    }),
  )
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
    v.object({
      id: v.optional(v.pipe(v.nullable(v.string()), v.description('Provider id.'))),
      type: v.optional(v.pipe(v.nullable(v.string()), v.description('Provider type.'))),
      location: v.optional(v.pipe(v.nullable(v.string()), v.description('Location.'))),
      country: v.optional(v.pipe(v.nullable(v.string()), v.description('Country.'))),
    }),
  )
  .output(v.array(NameIdPairSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvListingProvidersSchedulesDirectCountries = os
  .route({
    method: 'GET',
    path: '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    tags: ['LiveTv'],
    summary: 'Gets available countries.',
    successDescription: 'Available countries returned.',
  })
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvLiveRecordingsRecordingIdStream = os
  .route({
    method: 'GET',
    path: '/LiveTv/LiveRecordings/{recordingId}/stream',
    tags: ['LiveTv'],
    summary: 'Gets a live tv recording stream.',
    successDescription: 'Recording stream returned.',
  })
  .input(v.object({ recordingId: v.pipe(v.string(), v.description('Recording id.')) }))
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
    v.object({
      streamId: v.pipe(v.string(), v.description('Stream id.')),
      container: v.pipe(v.string(), v.description('Container type.')),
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
    v.object({
      channelIds: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
              ),
            ),
          ),
          v.description('The channels to return guide information for.'),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Filter by user id.'),
        ),
      ),
      minStartDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Optional. The minimum premiere start date.'),
        ),
      ),
      hasAired: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by programs that have completed airing, or not.'),
        ),
      ),
      isAiring: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by programs that are currently airing, or not.'),
        ),
      ),
      maxStartDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Optional. The maximum premiere start date.'),
        ),
      ),
      minEndDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Optional. The minimum premiere end date.'),
        ),
      ),
      maxEndDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Optional. The maximum premiere end date.'),
        ),
      ),
      isMovie: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for movies.'),
        ),
      ),
      isSeries: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for series.'),
        ),
      ),
      isNews: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for news.'),
        ),
      ),
      isKids: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for kids.'),
        ),
      ),
      isSports: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for sports.'),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The maximum number of records to return.'),
        ),
      ),
      sortBy: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
          ),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Sort Order - Ascending,Descending.')),
      ),
      genres: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
          ),
          v.description('The genres to return guide information for.'),
        ),
      ),
      genreIds: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
              ),
            ),
          ),
          v.description('The genre ids to return guide information for.'),
        ),
      ),
      enableImages: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include image information in output.'),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The max number of images to return, per image type.'),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ImageTypeSchema),
              ),
            ),
          ),
          v.description('Optional. The image types to include in the output.'),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include user data.'),
        ),
      ),
      seriesTimerId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional. Filter by series timer id.')),
      ),
      librarySeriesId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Filter by library series id.'),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ItemFieldsSchema),
              ),
            ),
          ),
          v.description(
            'Optional. Specify additional fields of information to return in the output.',
          ),
        ),
      ),
      enableTotalRecordCount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Retrieve total record count.'),
        ),
      ),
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
    v.object({
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. filter by user id.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The maximum number of records to return.'),
        ),
      ),
      isAiring: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by programs that are currently airing, or not.'),
        ),
      ),
      hasAired: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by programs that have completed airing, or not.'),
        ),
      ),
      isSeries: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for series.'),
        ),
      ),
      isMovie: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for movies.'),
        ),
      ),
      isNews: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for news.'),
        ),
      ),
      isKids: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for kids.'),
        ),
      ),
      isSports: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for sports.'),
        ),
      ),
      enableImages: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include image information in output.'),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The max number of images to return, per image type.'),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ImageTypeSchema),
              ),
            ),
          ),
          v.description('Optional. The image types to include in the output.'),
        ),
      ),
      genreIds: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
              ),
            ),
          ),
          v.description('The genres to return guide information for.'),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ItemFieldsSchema),
              ),
            ),
          ),
          v.description(
            'Optional. Specify additional fields of information to return in the output.',
          ),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. include user data.'),
        ),
      ),
      enableTotalRecordCount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Retrieve total record count.'),
        ),
      ),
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
    v.object({
      programId: v.pipe(v.string(), v.description('Program id.')),
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Attach user data.'),
        ),
      ),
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
    v.object({
      channelId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional. Filter by channel id.')),
      ),
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Filter by user and attach user data.'),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The maximum number of records to return.'),
        ),
      ),
      status: v.optional(RecordingStatusSchema),
      isInProgress: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by recordings that are in progress, or not.'),
        ),
      ),
      seriesTimerId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Optional. Filter by recordings belonging to a series timer.'),
        ),
      ),
      enableImages: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include image information in output.'),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The max number of images to return, per image type.'),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ImageTypeSchema),
              ),
            ),
          ),
          v.description('Optional. The image types to include in the output.'),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ItemFieldsSchema),
              ),
            ),
          ),
          v.description(
            'Optional. Specify additional fields of information to return in the output.',
          ),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include user data.'),
        ),
      ),
      isMovie: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for movies.'),
        ),
      ),
      isSeries: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for series.'),
        ),
      ),
      isKids: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for kids.'),
        ),
      ),
      isSports: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for sports.'),
        ),
      ),
      isNews: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for news.'),
        ),
      ),
      isLibraryItem: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter for is library item.'),
        ),
      ),
      enableTotalRecordCount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Optional. Return total record count.'),
        ),
      ),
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
    v.object({
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Filter by user and attach user data.'),
        ),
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
    v.object({
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Filter by user and attach user data.'),
        ),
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
  .input(
    v.object({
      groupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Group id.'),
      ),
    }),
  )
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
    v.object({
      channelId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional. Filter by channel id.')),
      ),
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Filter by user and attach user data.'),
        ),
      ),
      groupId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional. Filter by recording group.')),
      ),
      startIndex: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The maximum number of records to return.'),
        ),
      ),
      status: v.optional(RecordingStatusSchema),
      isInProgress: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by recordings that are in progress, or not.'),
        ),
      ),
      seriesTimerId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Optional. Filter by recordings belonging to a series timer.'),
        ),
      ),
      enableImages: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include image information in output.'),
        ),
      ),
      imageTypeLimit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Optional. The max number of images to return, per image type.'),
        ),
      ),
      enableImageTypes: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ImageTypeSchema),
              ),
            ),
          ),
          v.description('Optional. The image types to include in the output.'),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(ItemFieldsSchema),
              ),
            ),
          ),
          v.description(
            'Optional. Specify additional fields of information to return in the output.',
          ),
        ),
      ),
      enableUserData: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Include user data.'),
        ),
      ),
      enableTotalRecordCount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Optional. Return total record count.'),
        ),
      ),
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
    v.object({
      recordingId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Recording id.'),
      ),
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional. Attach user data.'),
        ),
      ),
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
  .input(
    v.object({
      recordingId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Recording id.'),
      ),
    }),
  )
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
    v.object({
      sortBy: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional. Sort by SortName or Priority.')),
      ),
      sortOrder: v.optional(SortOrderSchema),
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
  .input(v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) }))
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
    v.object({
      timerId: v.pipe(v.string(), v.description('Timer id.')),
      ChannelId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('ChannelId of the recording.'),
        ),
      ),
      ChannelName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('ChannelName of the recording.')),
      ),
      ChannelPrimaryImageTag: v.optional(v.nullable(v.string())),
      DayPattern: v.optional(DayPatternSchema),
      Days: v.optional(
        v.pipe(v.nullable(v.array(DayOfWeekSchema)), v.description('Gets or sets the days.')),
      ),
      EndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end date of the recording, in UTC.'),
        ),
      ),
      ExternalChannelId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external channel identifier.'),
        ),
      ),
      ExternalId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the external identifier.')),
      ),
      ExternalProgramId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external program identifier.'),
        ),
      ),
      Id: v.optional(v.pipe(v.nullable(v.string()), v.description('Id of the recording.'))),
      ImageTags: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description('Gets or sets the image tags.'),
        ),
      ),
      IsPostPaddingRequired: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is post padding required.',
          ),
        ),
      ),
      IsPrePaddingRequired: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is pre padding required.',
          ),
        ),
      ),
      KeepUntil: v.optional(KeepUntilSchema),
      KeepUpTo: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Name of the recording.'))),
      Overview: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Description of the recording.')),
      ),
      ParentBackdropImageTags: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the parent backdrop image tags.'),
        ),
      ),
      ParentBackdropItemId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
          ),
        ),
      ),
      ParentPrimaryImageItemId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the parent primary image item identifier.'),
        ),
      ),
      ParentPrimaryImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent primary image tag.')),
      ),
      ParentThumbImageTag: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent thumb image tag.')),
      ),
      ParentThumbItemId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the parent thumb item id.')),
      ),
      PostPaddingSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the post padding seconds.'),
        ),
      ),
      PrePaddingSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the pre padding seconds.'),
        ),
      ),
      Priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the priority.'),
        ),
      ),
      ProgramId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the program identifier.')),
      ),
      RecordAnyChannel: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record any channel].'),
        ),
      ),
      RecordAnyTime: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record any time].'),
        ),
      ),
      RecordNewOnly: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [record new only].'),
        ),
      ),
      ServerId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the server identifier.')),
      ),
      ServiceName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the service.')),
      ),
      SkipEpisodesInLibrary: v.optional(v.boolean()),
      StartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start date of the recording, in UTC.'),
        ),
      ),
      Type: v.optional(v.nullable(v.string())),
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
  .input(v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) }))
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
    v.object({
      channelId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Optional. Filter by channel id.')),
      ),
      seriesTimerId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Optional. Filter by timers belonging to a series timer.'),
        ),
      ),
      isActive: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by timers that are active.'),
        ),
      ),
      isScheduled: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by timers that are scheduled.'),
        ),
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
    v.object({
      programId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Optional. To attach default values based on a program.'),
        ),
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
  .input(v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) }))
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
    v.object({
      timerId: v.pipe(v.string(), v.description('Timer id.')),
      ChannelId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('ChannelId of the recording.'),
        ),
      ),
      ChannelName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('ChannelName of the recording.')),
      ),
      ChannelPrimaryImageTag: v.optional(v.nullable(v.string())),
      EndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end date of the recording, in UTC.'),
        ),
      ),
      ExternalChannelId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external channel identifier.'),
        ),
      ),
      ExternalId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the external identifier.')),
      ),
      ExternalProgramId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external program identifier.'),
        ),
      ),
      ExternalSeriesTimerId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Gets or sets the external series timer identifier.'),
        ),
      ),
      Id: v.optional(v.pipe(v.nullable(v.string()), v.description('Id of the recording.'))),
      IsPostPaddingRequired: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is post padding required.',
          ),
        ),
      ),
      IsPrePaddingRequired: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether this instance is pre padding required.',
          ),
        ),
      ),
      KeepUntil: v.optional(KeepUntilSchema),
      Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Name of the recording.'))),
      Overview: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Description of the recording.')),
      ),
      ParentBackdropImageTags: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the parent backdrop image tags.'),
        ),
      ),
      ParentBackdropItemId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
          ),
        ),
      ),
      PostPaddingSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the post padding seconds.'),
        ),
      ),
      PrePaddingSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the pre padding seconds.'),
        ),
      ),
      Priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the priority.'),
        ),
      ),
      ProgramId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the program identifier.')),
      ),
      ProgramInfo: v.optional(BaseItemDtoSchema),
      RunTimeTicks: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Gets or sets the run time ticks.'),
        ),
      ),
      SeriesTimerId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the series timer identifier.')),
      ),
      ServerId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the server identifier.')),
      ),
      ServiceName: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the name of the service.')),
      ),
      StartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start date of the recording, in UTC.'),
        ),
      ),
      Status: v.optional(RecordingStatusSchema),
      Type: v.optional(v.nullable(v.string())),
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
  .input(v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) }))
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
  .input(
    v.object({ id: v.optional(v.pipe(v.nullable(v.string()), v.description('Tuner host id.'))) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveTvTunerHostsTypes = os
  .route({
    method: 'GET',
    path: '/LiveTv/TunerHosts/Types',
    tags: ['LiveTv'],
    summary: 'Get tuner host types.',
    successDescription: 'Tuner host types returned.',
  })
  .output(v.array(NameIdPairSchema))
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
    v.object({
      newDevicesOnly: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Only discover new tuners.'),
        ),
      ),
    }),
  )
  .output(v.array(TunerHostInfoSchema))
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
    v.object({
      newDevicesOnly: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Only discover new tuners.'),
        ),
      ),
    }),
  )
  .output(v.array(TunerHostInfoSchema))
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
  .input(v.object({ tunerId: v.pipe(v.string(), v.description('Tuner id.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
