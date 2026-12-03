import { os } from '@orpc/server'
import * as z from 'zod'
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The fields to return.' }),
        )
        .exactOptional(),
      categoryLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .meta({ description: 'The max number of categories to return.' })
        .exactOptional(),
      itemLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(8)
        .meta({ description: 'The max number of items to return per category.' })
        .exactOptional(),
    }),
  )
  .output(z.array(RecommendationDtoSchema))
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
    z.object({
      itemId: z.uuid().meta({ description: 'The item id.' }),
      excludeArtistIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({ description: 'Exclude artist ids.' }),
        )
        .exactOptional(),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user id, and attach user data.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
