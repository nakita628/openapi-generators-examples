import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
          imageIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headMusicGenresNameImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
          imageIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMusicGenresNameImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageIndex: Schema.Number.check(Schema.isInt32()),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headMusicGenresNameImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          imageIndex: Schema.Number.check(Schema.isInt32()),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMusicGenresNameInstantMix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          enableImages: Schema.optionalKey(Schema.Boolean),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMusicGenresInstantMix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          enableImages: Schema.optionalKey(Schema.Boolean),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMusicGenresGenreName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genreName: Schema.String,
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
