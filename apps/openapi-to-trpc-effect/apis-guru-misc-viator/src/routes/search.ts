import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BasicErrorModelSchema,
  BookingEngineIdSchema,
  MerchantNetPriceFromFormattedSchema,
  MerchantNetPriceFromSchema,
  OnRequestPeriodSchema,
  OnSaleSchema,
  PriceFormattedSchema,
  PriceSchema,
  RatingSchema,
  ReviewCountSchema,
  RrpFormattedSchema,
  RrpSchema,
  SavingAmountFormatedSchema,
  SavingAmountSchema,
  SearchFreetextResponseSchema,
  SortOrderSchema,
  TopXSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearchFreetext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**currency code** for the currency in which to display product pricing information',
            }),
          ),
          destId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
            }),
          ),
          searchTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION']),
            ).annotate({
              description:
                '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
            }),
          ),
          sortOrder: Schema.optionalKey(SortOrderSchema),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: '**text** to search for' }),
          ),
          topX: Schema.optionalKey(TopXSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BasicErrorModelSchema
          const M1 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(SearchFreetextResponseSchema).annotate({
                description: '**array** of search results',
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: '**currency** in which to display product prices',
            }),
          ),
          destId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
            }),
          ),
          seoId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Literals([
              'TOP_SELLERS',
              'REVIEW_AVG_RATING_A',
              'REVIEW_AVG_RATING_D',
              'PRICE_FROM_A',
              'PRICE_FROM_D',
            ]).annotate({
              description:
                '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
            }),
          ),
          subCatId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
            }),
          ),
          topX: Schema.optionalKey(TopXSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BasicErrorModelSchema
          const M1 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  admission: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  available: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                  ),
                  bookingEngineId: Schema.optionalKey(BookingEngineIdSchema),
                  catIds: Schema.optionalKey(
                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        '**list** of unique numeric category identifiers for *this* product\n- the `categoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                    }),
                  ),
                  code: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '**unique alphanumeric identifier** of *this* product',
                    }),
                  ),
                  currencyCode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "**indicator** of the currency in which *this* product's prices are displayed",
                      jsonSchemaExamples: ['EUR'],
                    }),
                  ),
                  duration: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '**natural-language description** of the duration of *this* product',
                    }),
                  ),
                  essential: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  merchantCancellable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                    }),
                  ),
                  merchantNetPriceFrom: Schema.optionalKey(MerchantNetPriceFromSchema),
                  merchantNetPriceFromFormatted: Schema.optionalKey(
                    MerchantNetPriceFromFormattedSchema,
                  ),
                  onRequestPeriod: Schema.optionalKey(OnRequestPeriodSchema),
                  onSale: Schema.optionalKey(OnSaleSchema),
                  panoramaCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: '**number** of panoramic images available for *this* product',
                    }),
                  ),
                  pas: Schema.optionalKey(
                    Schema.NullOr(Schema.Struct({})).annotate({
                      description:
                        '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
                    }),
                  ),
                  photoCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: '**number** of user photos published for *this* product',
                    }),
                  ),
                  price: Schema.optionalKey(PriceSchema),
                  priceFormatted: Schema.optionalKey(PriceFormattedSchema),
                  primaryDestinationId: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        "**unique numeric identifier** of *this* product's primary destination",
                    }),
                  ),
                  primaryDestinationName: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "**natural-language name** of *this* product's primary destination",
                    }),
                  ),
                  primaryDestinationUrlName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**URL-formatted name** of *this* product's primary destination",
                    }),
                  ),
                  primaryGroupId: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'ignore (Viator only)',
                    }),
                  ),
                  productUrlName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '**URL-formatted name** of *this* product',
                    }),
                  ),
                  rating: Schema.optionalKey(RatingSchema),
                  reviewCount: Schema.optionalKey(ReviewCountSchema),
                  rrp: Schema.optionalKey(RrpSchema),
                  rrpformatted: Schema.optionalKey(RrpFormattedSchema),
                  savingAmount: Schema.optionalKey(SavingAmountSchema),
                  savingAmountFormated: Schema.optionalKey(SavingAmountFormatedSchema),
                  shortDescription: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '**HTML-formatted natural-language description** of *this* product',
                    }),
                  ),
                  shortTitle: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '**short natural-language title** of *this* product (for use when there is a need to conserve space)',
                    }),
                  ),
                  sortOrder: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: '**sort order** for *this* product',
                    }),
                  ),
                  specialOfferAvailable: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                  ),
                  specialReservation: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                  ),
                  specialReservationDetails: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  sslSupported: Schema.optionalKey(
                    Schema.Unknown.annotate({ description: 'ignore (Viator only)' }),
                  ),
                  subCatIds: Schema.optionalKey(
                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        '**list** of unique numeric subcategory identifiers for *this* product\n- the `subcategoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                    }),
                  ),
                  supplierCode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "**unique identifier** of *this* product's supplier in text string format",
                    }),
                  ),
                  supplierName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**natural-language name** of *this* product's supplier",
                      jsonSchemaExamples: ['V Theater Group, LLC'],
                    }),
                  ),
                  thumbnailHiResURL: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '**URL** for the high resolution thumbnail for *this* product',
                    }),
                  ),
                  thumbnailURL: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**URL** for *this* product's thumbnail image",
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '**natural-language title** of *this* product',
                    }),
                  ),
                  translationLevel: Schema.optionalKey(TranslationLevelSchema),
                  uniqueShortDescription: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  videoCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'ignore (Viator only) – videos are not available to partners',
                    }),
                  ),
                  webURL: Schema.optionalKey(WebURLSchema),
                }),
              ).annotate({ description: '**array** of product objects' }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchProductsCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: '**currency code** for the currency in which to display product pricing',
            }),
          ),
          productCodes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: '**array** of product codes to search for',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BasicErrorModelSchema
          const M1 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  admission: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  bookingEngineId: Schema.optionalKey(BookingEngineIdSchema),
                  catIds: Schema.optionalKey(
                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        '**list** of category identifiers *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                    }),
                  ),
                  code: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '**unique alphanumeric identifier** of *this* product',
                    }),
                  ),
                  currencyCode: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**currency** in which *this* product's pricing is displayed",
                    }),
                  ),
                  duration: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**natural-language description** of *this* product's duration",
                    }),
                  ),
                  essential: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  merchantCancellable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                    }),
                  ),
                  merchantNetPriceFrom: Schema.optionalKey(MerchantNetPriceFromSchema),
                  merchantNetPriceFromFormatted: Schema.optionalKey(
                    MerchantNetPriceFromFormattedSchema,
                  ),
                  onRequestPeriod: Schema.optionalKey(OnRequestPeriodSchema),
                  onSale: Schema.optionalKey(OnSaleSchema),
                  panoramaCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: '**number** of panoramic images available for *this* product',
                    }),
                  ),
                  pas: Schema.optionalKey(
                    Schema.NullOr(Schema.Struct({})).annotate({
                      description: 'ignore (Viator only)',
                    }),
                  ),
                  photoCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: '**number** of user photos published for *this* product',
                    }),
                  ),
                  price: Schema.optionalKey(PriceSchema),
                  priceFormatted: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "**currency-formatted suggested sell 'from' price** of *this* product",
                    }),
                  ),
                  primaryDestinationId: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        "**unique numeric identifier** of *this* product's primary destination",
                    }),
                  ),
                  primaryDestinationName: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "**natural-language name** of *this* product's primary destination",
                    }),
                  ),
                  primaryGroupId: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  rating: Schema.optionalKey(RatingSchema),
                  reviewCount: Schema.optionalKey(ReviewCountSchema),
                  rrp: Schema.optionalKey(RrpSchema),
                  rrpformatted: Schema.optionalKey(RrpFormattedSchema),
                  savingAmount: Schema.optionalKey(SavingAmountSchema),
                  savingAmountFormated: Schema.optionalKey(SavingAmountFormatedSchema),
                  shortDescription: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '**natural-language description** of *this* product (short)',
                      jsonSchemaExamples: [
                        "Enjoy a fun filled day out, the whole family can enjoy Manly SEA LIFE Sanctuary! You'll see a vast array of marine life and meet some of Australia's most deadly animals. Learn all about these animals during the daily live shows and guided tours. The expert staff will share stories, interesting facts and answer all of your questions about these often misunderstood creatures.",
                      ],
                    }),
                  ),
                  shortTitle: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '**natural-language title** (shortened) of *this* product',
                    }),
                  ),
                  sortOrder: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: '**sort order** for *this* search result',
                    }),
                  ),
                  specialOfferAvailable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "**indicator**: `true` if a special offer is available for *this* product. If `true`, this means that the `specialOffer` field in the response from the [/product] service will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'",
                    }),
                  ),
                  specialReservation: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
                  ),
                  specialReservationDetails: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  subCatIds: Schema.optionalKey(
                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        '**list** of subcategory identifiers that *this* product falls under \n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                    }),
                  ),
                  supplierCode: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**unique identifier** of *this* product's supplier",
                    }),
                  ),
                  supplierName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**natural-language name** of *this* product's supplier",
                    }),
                  ),
                  thumbnailHiResURL: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**URL** for *this* product's high-resolution thumbnail image",
                    }),
                  ),
                  thumbnailURL: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "**URL** for *this* product's thumbnail image",
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '**natural-language title** of *this* product',
                    }),
                  ),
                  translationLevel: Schema.optionalKey(TranslationLevelSchema),
                  uniqueShortDescription: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
                  ),
                  videoCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'ignore (Viator only) – videos are not available to partners',
                    }),
                  ),
                  webURL: Schema.optionalKey(WebURLSchema),
                }),
              ).annotate({ description: '**array** of product objects' }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
