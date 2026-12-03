import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const YearsRouter = t.router({
  getYears: t.procedure
    .input(
      z.object({
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description: 'Skips over a given number of items within the results. Use for paging.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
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
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        excludeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be excluded based on item type. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        includeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be included based on item type. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        mediaTypes: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.' })
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User Id.' }).exactOptional(),
        recursive: z
          .boolean()
          .default(true)
          .meta({ description: 'Search recursively.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .default(true)
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYearsYear: t.procedure
    .input(
      z.object({
        year: z.int32().meta({ description: 'The year.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
