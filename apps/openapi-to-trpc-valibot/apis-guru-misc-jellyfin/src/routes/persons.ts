import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        searchTerm: v.optional(v.pipe(v.nullable(v.string()), v.description('The search term.'))),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFilterSchema)),
            v.description('Optional. Specify additional filters to apply.'),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional filter by items that are marked as favorite, or not. userId is required.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional, include user data.')),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional, the max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        excludePersonTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified results will be filtered to exclude those containing the specified PersonType. Allows multiple, comma-delimited.',
            ),
          ),
        ),
        personTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified results will be filtered to include only those containing the specified PersonType. Allows multiple, comma-delimited.',
            ),
          ),
        ),
        appearsInItemId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Optional. If specified, person results will be filtered on items related to said persons.',
            ),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('User id.'),
          ),
        ),
        enableImages: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description('Optional, include image information in output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Person name.')),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id, and attach user data.'),
          ),
        ),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsNameImagesImageType: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Person name.')),
        imageType: ImageTypeSchema,
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
        imageIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Image index.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headPersonsNameImagesImageType: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Person name.')),
        imageType: ImageTypeSchema,
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
        imageIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Image index.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonsNameImagesImageTypeImageIndex: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Person name.')),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image index.'),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headPersonsNameImagesImageTypeImageIndex: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Person name.')),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image index.'),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
