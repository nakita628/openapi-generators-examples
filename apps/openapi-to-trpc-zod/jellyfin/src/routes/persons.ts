import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
} from '../components'

const t = initTRPC.create()

export const PersonsRouter = t.router({
  getPersonsNameImagesImageType: t.procedure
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
  headPersonsNameImagesImageType: t.procedure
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
  getPersonsNameImagesImageTypeImageIndex: t.procedure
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
  headPersonsNameImagesImageTypeImageIndex: t.procedure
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
  getPersons: t.procedure
    .input(
      z.object({
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        searchTerm: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        filters: z.array(ItemFilterSchema).exactOptional(),
        isFavorite: z.boolean().exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        excludePersonTypes: z.array(z.string()).exactOptional(),
        personTypes: z.array(z.string()).exactOptional(),
        parentId: z.uuid().exactOptional(),
        appearsInItemId: z.uuid().exactOptional(),
        userId: z.uuid().exactOptional(),
        enableImages: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsName: t.procedure
    .input(z.object({ name: z.string(), userId: z.uuid().exactOptional() }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
