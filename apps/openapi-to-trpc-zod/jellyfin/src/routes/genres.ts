import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const GenresRouter = t.router({
  getGenres: t.procedure
    .input(
      z.object({
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        excludeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        includeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        isFavorite: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        userId: z.uuid().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        sortBy: z.array(ItemSortBySchema).exactOptional(),
        sortOrder: z.array(SortOrderSchema).exactOptional(),
        enableImages: z.boolean().default(true).exactOptional(),
        enableTotalRecordCount: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresGenreName: t.procedure
    .input(z.object({ genreName: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresNameImagesImageType: t.procedure
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        percentPlayed: z.number().exactOptional(),
        unplayedCount: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        quality: z.int32().exactOptional(),
        fillWidth: z.int32().exactOptional(),
        fillHeight: z.int32().exactOptional(),
        blur: z.int32().exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z.int32().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headGenresNameImagesImageType: t.procedure
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        percentPlayed: z.number().exactOptional(),
        unplayedCount: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        quality: z.int32().exactOptional(),
        fillWidth: z.int32().exactOptional(),
        fillHeight: z.int32().exactOptional(),
        blur: z.int32().exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
        imageIndex: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresNameImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.int32(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        percentPlayed: z.number().exactOptional(),
        unplayedCount: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        quality: z.int32().exactOptional(),
        fillWidth: z.int32().exactOptional(),
        fillHeight: z.int32().exactOptional(),
        blur: z.int32().exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headGenresNameImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.int32(),
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z.int32().exactOptional(),
        maxHeight: z.int32().exactOptional(),
        percentPlayed: z.number().exactOptional(),
        unplayedCount: z.int32().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        quality: z.int32().exactOptional(),
        fillWidth: z.int32().exactOptional(),
        fillHeight: z.int32().exactOptional(),
        blur: z.int32().exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
