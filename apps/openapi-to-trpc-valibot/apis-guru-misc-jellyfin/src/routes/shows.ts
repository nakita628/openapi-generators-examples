import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

const t = initTRPC.create()

export const ShowsRouter = t.router({
  getShowsNextUp: t.procedure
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
            v.description('The user id of the user to get the next up episodes for.'),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        seriesId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by series id.')),
        ),
        parentId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
            ),
          ),
        ),
        enableImges: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to enable the total records count. Defaults to true.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsUpcoming: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The user id of the user to get the upcoming episodes for.'),
          ),
          startIndex: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
          limit: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
          fields: v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
          parentId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
            ),
          ),
          enableImges: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
          imageTypeLimit: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
          enableImageTypes: v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
          enableUserData: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include user data.'),
          ),
        }),
      ),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsItemIdSimilar: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The item id.'),
        ),
        excludeArtistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description('Exclude artist ids.'),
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
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
          ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdEpisodes: t.procedure
    .input(
      v.object({
        seriesId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The series id.'),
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
            v.description('The user id.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
          ),
        ),
        season: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional filter by season number.'),
          ),
        ),
        seasonId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by season id.'),
          ),
        ),
        isMissing: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by items that are missing episodes or not.'),
          ),
        ),
        adjacentTo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Return items that are siblings of a supplied item.'),
          ),
        ),
        startItemId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Skip through the list until a given item is found.'),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional, include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional, the max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        sortBy: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
            ),
          ),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdSeasons: t.procedure
    .input(
      v.object({
        seriesId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The series id.'),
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
            v.description('The user id.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            ),
          ),
        ),
        isSpecialSeason: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Filter by special season.')),
        ),
        isMissing: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by items that are missing episodes or not.'),
          ),
        ),
        adjacentTo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Return items that are siblings of a supplied item.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
