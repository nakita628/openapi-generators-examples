import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AiDisclosuresSchema,
  AiDisclosuresUpdateSchema,
  CarouselSlotSchema,
  CreativeTypeSchema,
  MultiPinsAnalyticsMetricTypesItemSchema,
  PinAnalyticsResponseSchema,
  PinFilterSchema,
  PinMediaSourceSchema,
  PinSchema,
  PinTypeSchema,
  PinterestLibIntegerFormatTypeSchema,
  ProductTagItemSchema,
  ProductTagsResponseSchema,
  QuerypinanalyticsmetrictypesItemsSchema,
} from '../components'

const t = initTRPC.create()

export const pinsRouter = t.router({
  getPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_filter: Schema.optionalKey(PinFilterSchema),
          pin_metrics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_protected_pins: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pin_type: Schema.optionalKey(PinTypeSchema),
          creative_types: Schema.optionalKey(Schema.Array(CreativeTypeSchema)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          domain: Schema.optionalKey(Schema.String),
          domains: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          ),
          include_product_tag_obj: Schema.optionalKey(Schema.Boolean),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(PinSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          ai_disclosures: Schema.optionalKey(
            AiDisclosuresSchema.annotate({
              description: 'AI disclosure declarations the creator has made about this Pin.',
            }),
          ),
          alt_text: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ),
          ),
          board_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description: 'The board to which this Pin belongs.',
            }),
          ),
          board_section_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$/))).annotate({
              description: 'The board section to which this Pin belongs.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 800, {
                  expected: 'a string of at most 800 characters',
                }),
              ),
            ),
          ),
          dominant_color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Dominant pin color. Hex number, e.g. `#6E7874`.',
            }),
          ),
          is_removable: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'If you set it to `true`, the Pin becomes ad-only and is automatically added to an "Ad-only Pins" board; so, you do not have to specify a `board_id`.\n**Note:** Ad-only pins cannot be repinned.',
            }),
          ),
          link: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ),
            ),
          ),
          media_source: Schema.optionalKey(PinMediaSourceSchema),
          parent_pin_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$/))).annotate({
              description:
                'The source pin id if this pin was saved from another pin. [Learn more](https://help.pinterest.com/article/save-pins-on-pinterest).',
            }),
          ),
          sponsor_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$/))).annotate({
              description:
                'The sponsor account id to request paid partnership from.  Currently the field is only available to a list of users in a closed beta.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          metric_types: Schema.Array(MultiPinsAnalyticsMetricTypesItemSchema),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, PinAnalyticsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          pin_metrics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePinsPinId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPinsPinId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          ai_disclosures: Schema.optionalKey(
            AiDisclosuresUpdateSchema.annotate({
              description: 'AI disclosure declarations the creator has made about this Pin.',
            }),
          ),
          alt_text: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ),
          ),
          board_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description: 'The board to which this Pin belongs.',
            }),
          ),
          board_section_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$/))).annotate({
              description: 'The board section to which this Pin belongs.',
            }),
          ),
          carousel_slots: Schema.optionalKey(
            Schema.Array(CarouselSlotSchema).annotate({ description: 'Carousel Pin slots data.' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 800, {
                  expected: 'a string of at most 800 characters',
                }),
              ),
            ),
          ),
          link: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ),
            ),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinIdAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_id: Schema.String,
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          app_types: Schema.Literals(['ALL', 'MOBILE', 'TABLET', 'WEB']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
          metric_types: Schema.Array(QuerypinanalyticsmetrictypesItemsSchema),
          split_field: Schema.Literals(['NO_SPLIT', 'APP_TYPE']).pipe(
            Schema.withDecodingDefault(Effect.succeed('NO_SPLIT')),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinIdProductTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductTagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdProductTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          product_tags: Schema.Array(ProductTagItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(24))
            .annotate({ description: 'List of product tags to add. Maximum 24 items allowed.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdProductTagsBulkDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          product_tags: Schema.Array(ProductTagItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(24))
            .annotate({ description: 'List of product tags to delete.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdSave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_id: Schema.String,
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          board_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$/))).annotate({
              description: 'Unique identifier of the board to which the pin will be saved.',
            }),
          ),
          board_section_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$/))).annotate({
              description: 'Unique identifier of the board section to which the pin will be saved.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
