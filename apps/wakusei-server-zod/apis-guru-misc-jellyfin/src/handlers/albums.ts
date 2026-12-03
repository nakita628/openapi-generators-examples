import { os } from '@orpc/server'
import * as z from 'zod'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

export const getAlbumsIdInstantMix = os
  .route({
    method: 'GET',
    path: '/Albums/{id}/InstantMix',
    tags: ['InstantMix'],
    summary: 'Creates an instant playlist based on a given song.',
    successDescription: 'Instant playlist returned.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'The item id.' }),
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
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlbumsItemIdSimilar = os
  .route({
    method: 'GET',
    path: '/Albums/{itemId}/Similar',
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
