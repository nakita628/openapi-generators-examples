import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  headPersonsNameImagesImageType: t.procedure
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
  getPersonsNameImagesImageTypeImageIndex: t.procedure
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
  headPersonsNameImagesImageTypeImageIndex: t.procedure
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
  getPersons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchTerm: Schema.optionalKey(Schema.String),
          nameStartsWith: Schema.optionalKey(Schema.String),
          nameLessThan: Schema.optionalKey(Schema.String),
          nameStartsWithOrGreater: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          filters: Schema.optionalKey(Schema.Array(ItemFilterSchema)),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          excludePersonTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          personTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          appearsInItemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          enableImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
