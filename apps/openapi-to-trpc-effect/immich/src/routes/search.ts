import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AssetOrderSchema,
  AssetResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  PersonResponseDtoSchema,
  PlacesResponseDtoSchema,
  RandomSearchDtoSchema,
  SearchExploreResponseDtoSchema,
  SearchFilterSchema,
  SearchOrderSchema,
  SearchResponseDtoSchema,
  SearchStatisticsResponseDtoSchema,
  SearchSuggestionTypeSchema,
  SmartSearchDtoSchema,
  StatisticsSearchDtoSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchCities: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchExplore: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SearchExploreResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchLargeAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          albumIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
          ),
          city: Schema.optionalKey(Schema.NullOr(Schema.String)),
          country: Schema.optionalKey(Schema.NullOr(Schema.String)),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          ),
          isEncoded: Schema.optionalKey(Schema.Boolean),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          isMotion: Schema.optionalKey(Schema.Boolean),
          isNotInAlbum: Schema.optionalKey(Schema.Boolean),
          isOffline: Schema.optionalKey(Schema.Boolean),
          lensModel: Schema.optionalKey(Schema.NullOr(Schema.String)),
          libraryId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
          ),
          make: Schema.optionalKey(Schema.NullOr(Schema.String)),
          minFileSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(9007199254740991),
            ),
          ),
          model: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ocr: Schema.optionalKey(Schema.String),
          personIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
          ),
          rating: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(5),
              ),
            ),
          ),
          size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(250))),
          state: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tagIds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isUUID(),
                  Schema.isPattern(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                  ),
                ),
              ),
            ),
          ),
          takenAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          ),
          takenBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          ),
          trashedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          ),
          trashedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          ),
          type: Schema.optionalKey(AssetTypeEnumSchema),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          ),
          visibility: Schema.optionalKey(AssetVisibilitySchema),
          withDeleted: Schema.optionalKey(Schema.Boolean),
          withExif: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetResponseDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          albumIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ).annotate({ description: 'Filter by album IDs', jsonSchemaDeprecated: true }),
          ),
          checksum: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by file checksum',
              jsonSchemaDeprecated: true,
            }),
          ),
          city: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter by city name',
              jsonSchemaDeprecated: true,
            }),
          ),
          country: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter by country name',
              jsonSchemaDeprecated: true,
            }),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter by creation date (after)',
              jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
              jsonSchemaDeprecated: true,
            }),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter by creation date (before)',
              jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
              jsonSchemaDeprecated: true,
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Cursor for the next page of results' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by description text',
              jsonSchemaDeprecated: true,
            }),
          ),
          encodedVideoPath: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by encoded video file path',
              jsonSchemaDeprecated: true,
            }),
          ),
          filter: Schema.optionalKey(SearchFilterSchema),
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ).annotate({ description: 'Filter by asset ID', jsonSchemaDeprecated: true }),
          ),
          isEncoded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Filter by encoded status',
              jsonSchemaDeprecated: true,
            }),
          ),
          isFavorite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Filter by favorite status',
              jsonSchemaDeprecated: true,
            }),
          ),
          isMotion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Filter by motion photo status',
              jsonSchemaDeprecated: true,
            }),
          ),
          isNotInAlbum: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Filter assets not in any album',
              jsonSchemaDeprecated: true,
            }),
          ),
          isOffline: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Filter by offline status',
              jsonSchemaDeprecated: true,
            }),
          ),
          lensModel: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter by lens model',
              jsonSchemaDeprecated: true,
            }),
          ),
          libraryId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ).annotate({ description: 'Library ID to filter by', jsonSchemaDeprecated: true }),
          ),
          make: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter by camera make',
              jsonSchemaDeprecated: true,
            }),
          ),
          model: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter by camera model',
              jsonSchemaDeprecated: true,
            }),
          ),
          ocr: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by OCR text content',
              jsonSchemaDeprecated: true,
            }),
          ),
          order: Schema.optionalKey(
            AssetOrderSchema.annotate({ description: 'Sort order', jsonSchemaDeprecated: true }),
          ),
          orderBy: Schema.optionalKey(SearchOrderSchema),
          originalFileName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by original file name',
              jsonSchemaDeprecated: true,
            }),
          ),
          originalPath: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by original file path',
              jsonSchemaDeprecated: true,
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(9007199254740991),
            ).annotate({ description: 'Page number', jsonSchemaDeprecated: true }),
          ),
          personIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isUUID(),
                Schema.isPattern(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ).annotate({ description: 'Filter by person IDs', jsonSchemaDeprecated: true }),
          ),
          previewPath: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by preview file path',
              jsonSchemaDeprecated: true,
            }),
          ),
          rating: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(5),
              ),
            ).annotate({
              description: 'Filter by rating [1-5], or null for unrated',
              jsonSchemaDeprecated: true,
            }),
          ),
          size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250)))
            .annotate({ description: 'Number of results to return' }),
          state: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter by state/province name',
              jsonSchemaDeprecated: true,
            }),
          ),
          tagIds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isUUID(),
                  Schema.isPattern(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                  ),
                ),
              ),
            ).annotate({ description: 'Filter by tag IDs', jsonSchemaDeprecated: true }),
          ),
          takenAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter by taken date (after)',
              jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
              jsonSchemaDeprecated: true,
            }),
          ),
          takenBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter by taken date (before)',
              jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
              jsonSchemaDeprecated: true,
            }),
          ),
          thumbnailPath: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by thumbnail file path',
              jsonSchemaDeprecated: true,
            }),
          ),
          trashedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter by trash date (after)',
              jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
              jsonSchemaDeprecated: true,
            }),
          ),
          trashedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter by trash date (before)',
              jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
              jsonSchemaDeprecated: true,
            }),
          ),
          type: Schema.optionalKey(AssetTypeEnumSchema.annotate({ jsonSchemaDeprecated: true })),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter by update date (after)',
              jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
              jsonSchemaDeprecated: true,
            }),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter by update date (before)',
              jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
              jsonSchemaDeprecated: true,
            }),
          ),
          visibility: Schema.optionalKey(
            AssetVisibilitySchema.annotate({ jsonSchemaDeprecated: true }),
          ),
          withDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Include deleted assets',
              jsonSchemaDeprecated: true,
            }),
          ),
          withExif: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Include EXIF data in response' }),
          ),
          withPeople: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Include people data in response' }),
          ),
          withStacked: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Include stacked assets' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPerson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, withHidden: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPlaces: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PlacesResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchRandom: t.procedure
    .input(Schema.toStandardSchemaV1(RandomSearchDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetResponseDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchSmart: t.procedure
    .input(Schema.toStandardSchemaV1(SmartSearchDtoSchema))
    .output(Schema.toStandardSchemaV1(SearchResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(StatisticsSearchDtoSchema))
    .output(Schema.toStandardSchemaV1(SearchStatisticsResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          includeNull: Schema.optionalKey(Schema.Boolean),
          lensModel: Schema.optionalKey(Schema.String),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          type: SearchSuggestionTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
