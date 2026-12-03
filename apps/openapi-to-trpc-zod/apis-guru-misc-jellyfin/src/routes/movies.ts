import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ItemFieldsSchema,
  RecommendationDtoSchema,
} from '../components'

const t = initTRPC.create()

export const MoviesRouter = t.router({
  getMoviesRecommendations: t.procedure
    .input(
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({ description: 'Optional. The fields to return.' })
          .exactOptional(),
        categoryLimit: z
          .int32()
          .default(5)
          .meta({ description: 'The max number of categories to return.' })
          .exactOptional(),
        itemLimit: z
          .int32()
          .default(8)
          .meta({ description: 'The max number of items to return per category.' })
          .exactOptional(),
      }),
    )
    .output(z.array(RecommendationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesItemIdSimilar: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        excludeArtistIds: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'Exclude artist ids.' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
