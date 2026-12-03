import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const MusicGenresRouter = t.router({
  getMusicGenresNameImagesImageType: t.procedure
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
  headMusicGenresNameImagesImageType: t.procedure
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
  getMusicGenresNameImagesImageTypeImageIndex: t.procedure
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
  headMusicGenresNameImagesImageTypeImageIndex: t.procedure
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
  getMusicGenresNameInstantMix: t.procedure
    .input(
      z.object({
        name: z.string(),
        userId: z.uuid().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableImages: z.boolean().exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMusicGenresInstantMix: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableImages: z.boolean().exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMusicGenresGenreName: t.procedure
    .input(z.object({ genreName: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
