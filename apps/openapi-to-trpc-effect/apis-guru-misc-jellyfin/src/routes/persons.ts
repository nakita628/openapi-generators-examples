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
  getPersons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          searchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The search term.' }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFilterSchema)).annotate({
              description: 'Optional. Specify additional filters to apply.',
            }),
          ),
          isFavorite: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional filter by items that are marked as favorite, or not. userId is required.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional, include user data.' }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional, the max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          excludePersonTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified results will be filtered to exclude those containing the specified PersonType. Allows multiple, comma-delimited.',
            }),
          ),
          personTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified results will be filtered to include only those containing the specified PersonType. Allows multiple, comma-delimited.',
            }),
          ),
          appearsInItemId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Optional. If specified, person results will be filtered on items related to said persons.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'User id.',
            }),
          ),
          enableImages: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({ description: 'Optional, include image information in output.' }),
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
          name: Schema.String.annotate({ description: 'Person name.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsNameImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Person name.' }),
          imageType: ImageTypeSchema,
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
          imageIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Image index.',
            }),
          ),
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
          name: Schema.String.annotate({ description: 'Person name.' }),
          imageType: ImageTypeSchema,
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
          imageIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Image index.',
            }),
          ),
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
          name: Schema.String.annotate({ description: 'Person name.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Image index.',
          }),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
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
          name: Schema.String.annotate({ description: 'Person name.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Image index.',
          }),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
