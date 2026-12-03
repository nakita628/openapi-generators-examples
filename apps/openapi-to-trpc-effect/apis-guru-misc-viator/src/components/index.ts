import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const _401UNAUTHORIZEDSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Literal('UNAUTHORIZED')),
  message: Schema.optionalKey(Schema.Literal('Invalid API key')),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tracking identifier for this error response' }),
  ),
})

export type _401UNAUTHORIZEDSchema = Schema.Schema.Type<typeof _401UNAUTHORIZEDSchema>

export const _406NOTACCEPTABLESchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Literal('INVALID_HEADER_VALUE')),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Describes which in-header parameter was not acceptable to this system; e.g., 'Invalid value for header: exp-api-key'",
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tracking identifier for this error response' }),
  ),
})

export type _406NOTACCEPTABLESchema = Schema.Schema.Type<typeof _406NOTACCEPTABLESchema>

export const _500INTERNALSERVERERRORSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Literal('INTERNAL_SERVER_ERROR')),
  message: Schema.optionalKey(Schema.Literal('Internal server error')),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tracking identifier for this error response' }),
  ),
})

export type _500INTERNALSERVERERRORSchema = Schema.Schema.Type<typeof _500INTERNALSERVERERRORSchema>

export const _503SERVICEUNAVAILABLESchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Literal('SERVICE_UNAVAILABLE')),
  message: Schema.optionalKey(Schema.Literal('Internal server error')),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the request\ne.g.: `2019-09-17T03:20:45.737043Z`\n',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tracking identifier for this error response' }),
  ),
})

export type _503SERVICEUNAVAILABLESchema = Schema.Schema.Type<typeof _503SERVICEUNAVAILABLESchema>

export const RefundDetailsSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
    }),
  ),
  itemPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The merchant net price at the time this product was booked',
    }),
  ),
  refundAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Numeric currency amount that will be refunded if this booking is cancelled now',
    }),
  ),
  refundPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of the item price that will be refunded if this booking is cancelled now',
    }),
  ),
}).annotate({
  description:
    'Details of the refund\n\n**Note**: Bookings that have not been confirmed by the supplier and have a status of `"PENDING"` will report an `itemPrice`, `refundAmount` and `refundPercentage` of `0`, as no fees are charged until the booking has been accepted by the supplier and its status is `"CONFIRMED"`.\n',
})

export type RefundDetailsSchema = Schema.Schema.Type<typeof RefundDetailsSchema>

export const CancelBookingQuoteResponseSchema = Schema.Struct({
  bookingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The booking reference number, prepended with `BR-`' }),
  ),
  refundDetails: Schema.optionalKey(RefundDetailsSchema),
  status: Schema.optionalKey(
    Schema.Literals(['CANCELLABLE', 'CANCELLED', 'NOT_CANCELLABLE']).annotate({
      description:
        "String indicating the cancellation status of this itinerary item:\n\n  * `CANCELLABLE` - this booking is available to be cancelled\n  * `CANCELLED` - this booking has already been cancelled\n  * `NOT_CANCELLABLE` - this booking cannot be cancelled (because the product's operation date is now in the past)\n",
    }),
  ),
})

export type CancelBookingQuoteResponseSchema = Schema.Schema.Type<
  typeof CancelBookingQuoteResponseSchema
>

export const CancelBookingResponseSchema = Schema.Struct({
  bookingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Booking reference number for this booking, prepended with `BR-`',
      jsonSchemaExamples: ['BR-580254558'],
    }),
  ),
  reason: Schema.optionalKey(Schema.Literals(['ALREADY_CANCELLED', 'NOT_CANCELLABLE'])),
  status: Schema.optionalKey(
    Schema.Literals(['ACCEPTED', 'DECLINED']).annotate({
      description:
        'String indicating the outcome of the booking cancellation request.\n\n  * `ACCEPTED`: The cancellation was successful\n  * `DECLINED`: The cancellation failed\n',
      jsonSchemaExamples: ['DECLINED'],
    }),
  ),
})

export type CancelBookingResponseSchema = Schema.Schema.Type<typeof CancelBookingResponseSchema>

export const CancellationReasonSchema = Schema.Struct({
  cancellationReasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Machine-interpretable identification code for this cancellation',
      jsonSchemaExamples: ['Customer_Service.Weather'],
    }),
  ),
  cancellationReasonText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Natural-language description of this cancellation reason',
      jsonSchemaExamples: ['The weather conditions were unsuitable'],
    }),
  ),
})

export type CancellationReasonSchema = Schema.Schema.Type<typeof CancellationReasonSchema>

export const CancellationReasonsResponseSchema = Schema.Struct({
  reasons: Schema.optionalKey(
    Schema.Array(CancellationReasonSchema).annotate({
      description:
        'Array of cancellation reason codes and their asssociated texts for display to the user',
    }),
  ),
})

export type CancellationReasonsResponseSchema = Schema.Schema.Type<
  typeof CancellationReasonsResponseSchema
>

export const CancellationRequestSchema = Schema.Struct({
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
      jsonSchemaExamples: ['Customer_Service.I_canceled_my_entire_trip'],
    }),
  ),
})

export type CancellationRequestSchema = Schema.Schema.Type<typeof CancellationRequestSchema>

export const SearchFreetextResponseSchema = Schema.Struct({
  searchType: Schema.optionalKey(
    Schema.Literals(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION']).annotate({
      description:
        '**indicator** of the entity type for *this* result that is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**sort order** for *this* data object',
    }),
  ),
})

export type SearchFreetextResponseSchema = Schema.Schema.Type<typeof SearchFreetextResponseSchema>

export const WebURLSchema = Schema.NullOr(Schema.String).annotate({
  description: 'ignore (Viator only)',
})

export type WebURLSchema = Schema.Schema.Type<typeof WebURLSchema>

export const SearchFreetextResponseAttractionSchema = (() => {
  const M0 = SearchFreetextResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        attractionCity: Schema.optionalKey(
          Schema.Number.annotate({ description: 'City in which this attraction is located' }),
        ),
        attractionLatitude: Schema.optionalKey(
          Schema.Number.annotate({ description: "Latitude of this attraction's location" }),
        ),
        attractionLongitude: Schema.optionalKey(
          Schema.Number.annotate({ description: "Longitude of this attraction's location" }),
        ),
        attractionState: Schema.optionalKey(
          Schema.Number.annotate({ description: 'State in which this attraction is located' }),
        ),
        attractionStreetAddress: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Street address of this attraction' }),
        ),
        descriptionIntro: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description introduction text' }),
        ),
        descriptionText: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description of this attraction' }),
        ),
        destinationId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Destination ID for the destination in which this attraction is located',
          }),
        ),
        editorsPick: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        keywordCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        keywords: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ description: 'ignore (Viator only)' })).annotate({
            description: 'ignore (Viator only)',
          }),
        ),
        overviewSummary: Schema.optionalKey(
          Schema.String.annotate({
            description: 'HTML-formatted summary overview of this attraction',
          }),
        ),
        pagePrimaryLanguage: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Language of the natural-language elements in this response',
          }),
        ),
        pageTitle: Schema.optionalKey(Schema.String.annotate({ description: 'Title of page' })),
        pageUrlName: Schema.optionalKey(
          Schema.String.annotate({ description: 'URL path fragment for attraction' }),
        ),
        panoramaCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        photoCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of photos available for this attraction',
          }),
        ),
        primaryDestinationId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Primary destination ID for the destination in which this attraction is located',
          }),
        ),
        primaryDestinationName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Primary destination ID for the destination in which this attraction is located',
          }),
        ),
        primaryDestinationUrlName: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of primary destination for this attraction',
          }),
        ),
        productCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        publishedDate: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
        ),
        rating: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Numeric rating for this attraction' }),
        ),
        reviewCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of reviews for this attraction',
          }),
        ),
        seoId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        seoType: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of result; i.e. `"ATTRACTION"`' }),
        ),
        showPhotos: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        showReviews: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        sortOrder: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        tabTitle: Schema.optionalKey(
          Schema.String.annotate({ description: 'Tab title for this attraction' }),
        ),
        thumbnailHiResURL: Schema.optionalKey(
          Schema.String.annotate({
            description: 'URL for high-resolution image for this attraction',
          }),
        ),
        thumbnailURL: Schema.optionalKey(
          Schema.String.annotate({
            description: 'URL for medium-resolution image for this attraction',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'Title of this attraction' }),
        ),
        userName: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        webURL: Schema.optionalKey(WebURLSchema),
      }).annotate({
        description: '**object** detailing **an attraction** that matches the search criteria',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SearchFreetextResponseAttractionSchema = Schema.Schema.Type<
  typeof SearchFreetextResponseAttractionSchema
>

export const DestinationTypeSchema = Schema.Literals(['CITY', 'COUNTRY', 'REGION']).annotate({
  description:
    '**destination type specifier**\n- `"COUNTRY"`: destination is a country\n- `"REGION"`: destination is a recognized region of a country, such as a state, island within a country, stretch of coastline, etc.\n- `"CITY"`: destination is a city\n',
})

export type DestinationTypeSchema = Schema.Schema.Type<typeof DestinationTypeSchema>

export const IataCodeSchema = Schema.NullOr(Schema.String).annotate({
  description:
    "**IATA airport code** for the destination\n- a three-letter code defined by the International Air Transport Association (IATA) used to identify many airports around the world\n- the IATA code is also known as an 'IATA location identifier', 'IATA station code' or simply a 'location identifier'\n- the IATA code is &lt;u&gt;not available&lt;/u&gt; for destinations with a destination type of `'COUNTRY'` or `'REGION'`, as there could be more than one airport within a destination\n",
})

export type IataCodeSchema = Schema.Schema.Type<typeof IataCodeSchema>

export const SearchFreetextResponseDestinationSchema = (() => {
  const M0 = SearchFreetextResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        defaultCurrencyCode: Schema.optionalKey(
          Schema.String.annotate({
            description: '**currency code** for the currency in which pricing is displayed',
          }),
        ),
        destinationId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
          }),
        ),
        destinationName: Schema.optionalKey(
          Schema.String.annotate({ description: '**natural-language name** of the destination' }),
        ),
        destinationType: Schema.optionalKey(DestinationTypeSchema),
        destinationUrlName: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore - (Viator only)' }),
        ),
        iataCode: Schema.optionalKey(IataCodeSchema),
        latitude: Schema.optionalKey(
          Schema.Number.annotate({
            description: "**latitude component** of the destination's geolocation",
          }),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.annotate({
            description: "**longitude component** of the destination's geolocation",
          }),
        ),
        lookupId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
          }),
        ),
        parentId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "**unique numeric identifier** of the destination's parent destination",
          }),
        ),
        selectable: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore - (Viator only)' }),
        ),
        sortOrder: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: '**sort order** for this response',
          }),
        ),
        timeZone: Schema.optionalKey(
          Schema.String.annotate({ description: '**time zone** of the destination' }),
        ),
      }).annotate({
        description: '**object** detailing **a destination** that matches the search criteria',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SearchFreetextResponseDestinationSchema = Schema.Schema.Type<
  typeof SearchFreetextResponseDestinationSchema
>

export const BookingEngineIdSchema = Schema.Literals([
  'FreesaleBE',
  'UnconditionalBE',
  'DeferredCRMBE',
  'FreesaleOnRequestBE',
]).annotate({
  description:
    '**booking type specifier** for *this* product that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"FreesaleBE"` – *this* product will be confirmed immediately and the supplier will be sent a notification\n- `"UnconditionalBE"` - *this* product will be confirmed immediately and the supplier will not be notified\n- `"DeferredCRMBE"` - *this* product is an on-request product and will not be confirmed immediately. *this* product will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FreesaleOnRequestBE"` - *this* product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n\nIf a booking is made within the on-request period, *this* product will be an on-request product. Once the booking has been made, the `bookingEngineId` will change to either `"FreesaleOnRequestBE:OnRequest"` or `"FreesaleOnRequestBE:Freesold"` depending on the travel date and the on-request period                        \n',
})

export type BookingEngineIdSchema = Schema.Schema.Type<typeof BookingEngineIdSchema>

export const MerchantNetPriceFromSchema = Schema.Number.annotate({
  description:
    "Numeric 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee; i.e. the merchant net rate\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
})

export type MerchantNetPriceFromSchema = Schema.Schema.Type<typeof MerchantNetPriceFromSchema>

export const MerchantNetPriceFromFormattedSchema = Schema.String.annotate({
  description:
    "Currency-formatted 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee (i.e. the merchant net rate)\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
})

export type MerchantNetPriceFromFormattedSchema = Schema.Schema.Type<
  typeof MerchantNetPriceFromFormattedSchema
>

export const OnRequestPeriodSchema = Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
  description:
    "**number** of hours before the travel date that *this* product will be 'on-request' for\n- this field will contain a value if the `bookingEngineId` is `'FreesaleOnRequestBE'`\n- an `onRequestPeriod` of 48 hours means that *this* product is freesale up until 48 hours before the travel date, and is on-request for 48 hours or less until the travel date\n- **note**: 'hours in advance' (the number of hours a product is available for booking before the travel date) may also affect this; however, this value is not available in the API\n",
})

export type OnRequestPeriodSchema = Schema.Schema.Type<typeof OnRequestPeriodSchema>

export const OnSaleSchema = Schema.Boolean.annotate({ description: 'Ignore (Viator only)\n' })

export type OnSaleSchema = Schema.Schema.Type<typeof OnSaleSchema>

export const PriceSchema = Schema.Number.annotate({
  description:
    "**suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter. This is the cheapest sell price, taking into consideration off-peak periods and discounts on larger groups.\n\n\n  - For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
})

export type PriceSchema = Schema.Schema.Type<typeof PriceSchema>

export const PriceFormattedSchema = Schema.String.annotate({
  description:
    "**currency-formatted suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter\n\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
})

export type PriceFormattedSchema = Schema.Schema.Type<typeof PriceFormattedSchema>

export const RatingSchema = Schema.Number.annotate({
  description:
    '**average user rating** of *this* product\n\nusers rate products by assigning a star-rating from 1-5; this value shows the average of the star ratings provided by users;\n\nthe `ratingCounts` associative array in this response provides a breakdown of how many submissions for each star rating have been received\n',
})

export type RatingSchema = Schema.Schema.Type<typeof RatingSchema>

export const ReviewCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    '**number** of user reviews that have been submitted by users for *this* product\n\nIf your account has been configured to limit the number of reviews you can receive, this value will never be higher than that. Otherwise, this value will show the total number of reviews available for this product. If there are more than 24 reviews available, you will need to use the [/product/reviews](#operation/productReviews) service to retrieve the remainder of the reviews.\n',
})

export type ReviewCountSchema = Schema.Schema.Type<typeof ReviewCountSchema>

export const RrpSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    '**numeric original price** for this product if the product is on special / a discount has been applied. `0` if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
})

export type RrpSchema = Schema.Schema.Type<typeof RrpSchema>

export const RrpFormattedSchema = Schema.String.annotate({
  description:
    '**currency-formatted original price** for this product if the product is on special / a discount has been applied. Empty string if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
})

export type RrpFormattedSchema = Schema.Schema.Type<typeof RrpFormattedSchema>

export const SavingAmountSchema = Schema.String.annotate({ description: 'Ignore (Viator only)\n' })

export type SavingAmountSchema = Schema.Schema.Type<typeof SavingAmountSchema>

export const SavingAmountFormatedSchema = Schema.String.annotate({
  description: 'Ignore (Viator only)\n',
})

export type SavingAmountFormatedSchema = Schema.Schema.Type<typeof SavingAmountFormatedSchema>

export const SpecialOfferAvailableSchema = Schema.Boolean.annotate({
  description:
    "**indicator**: `true` if a special offer is available for *this* product. If `true` the `specialOffer` field will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.",
})

export type SpecialOfferAvailableSchema = Schema.Schema.Type<typeof SpecialOfferAvailableSchema>

export const TranslationLevelSchema = Schema.Literals([0, 80, 100]).annotate({
  description:
    '**numeric indicator** of the language translation level for *this* product that is one of:\n- `0`: no translation (English only)\n- `80`: full machine translation\n- `100`: full human translation\n\nSee: [Working with human and machine translations](#section/Appendices/Working-with-human-and-machine-translations) for more information\n',
})

export type TranslationLevelSchema = Schema.Schema.Type<typeof TranslationLevelSchema>

export const SearchFreetextResponseProductSchema = (() => {
  const M0 = SearchFreetextResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        admission: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        attractionLatitude: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
        ),
        attractionLongitude: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
        ),
        available: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        bookingEngineId: Schema.optionalKey(BookingEngineIdSchema),
        catIds: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description:
              '**list** of unique numeric product category identifiers \n- `categoryId` is available for the destination from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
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
            description: '**natural-language duration** of *this* product',
          }),
        ),
        essential: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        merchantCancellable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
          }),
        ),
        merchantNetPriceFrom: Schema.optionalKey(MerchantNetPriceFromSchema),
        merchantNetPriceFromFormatted: Schema.optionalKey(MerchantNetPriceFromFormattedSchema),
        onRequestPeriod: Schema.optionalKey(OnRequestPeriodSchema),
        onSale: Schema.optionalKey(OnSaleSchema),
        panoramaCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: '**number** of panoramic images available for *this* product',
          }),
        ),
        pas: Schema.optionalKey(
          Schema.Struct({}).annotate({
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
            description: "**unique numeric identifier** of *this* product's primary destination",
          }),
        ),
        primaryDestinationName: Schema.optionalKey(
          Schema.String.annotate({
            description: "**natural-language name** of *this* product's primary destination",
          }),
        ),
        primaryDestinationUrlName: Schema.optionalKey(
          Schema.String.annotate({
            description: "**URL-formatted name** of *this* product's primary destination",
          }),
        ),
        primaryGroupId: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        productURLName: Schema.optionalKey(
          Schema.String.annotate({ description: '**URL-formatted name** of *this* product' }),
        ),
        publishedDate: Schema.optionalKey(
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
            description: '**natural-language description** (shortened) of *this* product',
          }),
        ),
        shortTitle: Schema.optionalKey(
          Schema.String.annotate({
            description: '**natural-language title** (shortened) of *this* product',
          }),
        ),
        sortOrder: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        specialOfferAvailable: Schema.optionalKey(SpecialOfferAvailableSchema),
        specialReservation: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        specialReservationDetails: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        sslSupported: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        subCatIds: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description:
              '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from [/taxonomy/categories](#operation/taxonomyCategories) service"\n',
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
            description: '**high-resolution thumbnail image URL** for *this* product',
          }),
        ),
        thumbnailURL: Schema.optionalKey(
          Schema.String.annotate({ description: "**URL** of *this* product's thumbnail image" }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: '**natural-language title** of *this* product' }),
        ),
        translationLevel: Schema.optionalKey(TranslationLevelSchema),
        uniqueShortDescription: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        videoCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'ignore (Viator only) – videos are not available to partners',
          }),
        ),
        webURL: Schema.optionalKey(WebURLSchema),
      }).annotate({
        description: '**object** detailing a **product** that matches the search criteria',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SearchFreetextResponseProductSchema = Schema.Schema.Type<
  typeof SearchFreetextResponseProductSchema
>

export const SearchFreetextResponseRecommendationSchema = (() => {
  const M0 = SearchFreetextResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        attractionCity: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
        ),
        attractionLatitude: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({ description: 'ignore (Viator only)' }),
        ),
        attractionLongitude: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({ description: 'ignore (Viator only)' }),
        ),
        attractionState: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        attractionStreetAddress: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
        ),
        descriptionIntro: Schema.optionalKey(
          Schema.String.annotate({ description: 'Introductory text for this recommendation' }),
        ),
        descriptionText: Schema.optionalKey(
          Schema.String.annotate({ description: 'Text for this recommendation' }),
        ),
        destinationId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Destination Id for the destination of this recommendation',
          }),
        ),
        editorsPick: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        keywordCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        keywords: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ description: 'ignore (Viator only)' })).annotate({
            description: 'ignore (Viator only)',
          }),
        ),
        overviewSummary: Schema.optionalKey(
          Schema.String.annotate({ description: 'HTML-formatted overview of recommendation' }),
        ),
        pagePrimaryLanguage: Schema.optionalKey(
          Schema.String.annotate({
            description: 'language for the natural-language text in this response',
          }),
        ),
        pageTitle: Schema.optionalKey(
          Schema.String.annotate({ description: 'Title of this page' }),
        ),
        pageUrlName: Schema.optionalKey(
          Schema.String.annotate({ description: 'URL path fragment for this recommendation' }),
        ),
        panoramaCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        photoCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        primaryDestinationId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Destination Id for the primary destination of this recommendation',
          }),
        ),
        primaryDestinationName: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of primary destination for this recommendation',
          }),
        ),
        primaryDestinationUrlName: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        productCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of products that this recommendation refers to',
          }),
        ),
        publishedDate: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'ignore (Viator only)' }),
        ),
        rating: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Numeric average rating for this recommendation' }),
        ),
        reviewCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'number of reviews for this recommendation',
          }),
        ),
        seoId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        seoType: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of response; i.e. `"RECOMMENDATION"`' }),
        ),
        showPhotos: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        showReviews: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
        ),
        sortOrder: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'ignore (Viator only)' }),
        ),
        tabTitle: Schema.optionalKey(
          Schema.String.annotate({ description: 'Tab-title for this recommendation' }),
        ),
        thumbnailHiResURL: Schema.optionalKey(
          Schema.String.annotate({
            description: 'URL for the high-resolution image for this recommendation',
          }),
        ),
        thumbnailURL: Schema.optionalKey(
          Schema.String.annotate({
            description: 'URL for medium-resolution image for this recommendation',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'Title of this recommendation' }),
        ),
        userName: Schema.optionalKey(
          Schema.String.annotate({ description: 'ignore (Viator only)' }),
        ),
        webURL: Schema.optionalKey(WebURLSchema),
      }).annotate({
        description: '**object** detailing a **recommendation** that matches the search criteria',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SearchFreetextResponseRecommendationSchema = Schema.Schema.Type<
  typeof SearchFreetextResponseRecommendationSchema
>

export const AgeBandIdSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
})

export type AgeBandIdSchema = Schema.Schema.Type<typeof AgeBandIdSchema>

export const BandIdSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
})

export type BandIdSchema = Schema.Schema.Type<typeof BandIdSchema>

export const BasicErrorModelSchema = Schema.Struct({
  dateStamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '**timestamp** of *this* response' }),
  ),
  errorCodes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        '**array** of error codes pertaining to *this* error\n- See: [Viator API error codes](#section/Appendices/Viator-API-error-codes) for a list of possible error codes\n',
      jsonSchemaExamples: [[]],
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description: '**array** of error message strings',
    }),
  ),
  errorMessageText: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '**array** of error message strings in plain text',
    }),
  ),
  errorName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '**name** of *this* type of error' }),
  ),
  errorReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '**reference number** of *this* error' }),
  ),
  errorType: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '**code** specifying the type of error' }),
  ),
  extraInfo: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'ignore (Viator only)' }),
  ),
  extraObject: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'ignore (Viator only)' }),
  ),
  success: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "**boolean indicator** of *this* request's outcome\n- `true`: the request was successful with no errors\n- `false`: an error was encountered\n",
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: '**number** of results available for *this* service\n',
    }),
  ),
  vmid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '**unique numeric id** of the server that processed *this* request',
    }),
  ),
})

export type BasicErrorModelSchema = Schema.Schema.Type<typeof BasicErrorModelSchema>

export const BookingEngineIdResponseSchema = Schema.Literals(['UF', 'OR', 'FO']).annotate({
  description:
    '[booking type indicator](#section/Key-concepts/Booking-concepts) that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"UF"` (FreesaleBE and UnconditionalBE) – this booking will be confirmed immediately\n- `"OR"` (DeferredCRMBE) – the booked product is an on-request product, will not be confirmed immediately and will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FO"` (FreesaleOnRequestBE) – the booked product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n',
})

export type BookingEngineIdResponseSchema = Schema.Schema.Type<typeof BookingEngineIdResponseSchema>

export const BookingStatusItemSchema = Schema.Struct({
  amended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* item's booking has been amended",
    }),
  ),
  cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* item's booking has been cancelled",
    }),
  ),
  confirmed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* item's booking is confirmed",
    }),
  ),
  failed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* item's booking has failed",
    }),
  ),
  level: Schema.optionalKey(
    Schema.Literals(['ITEM', 'ITINERARY']).annotate({
      description: "**level** of *this* item's booking status",
    }),
  ),
  pending: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* item's booking is pending",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "**numeric identifier** of *this* item's booking status",
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "**natural-language description** of *this* item's booking status; e.g., 'Waiting to be booked'",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'WAITING',
      'CONFIRMED',
      'UNAVAILABLE',
      'PENDING',
      'FAILED',
      'CANCELLED',
      'EXPIRED',
      'AMENDED',
      'PENDING_AMEND',
      'REJECTED',
      'ON_HOLD',
    ]).annotate({
      description:
        "**specifier** of *this* item's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
    }),
  ),
}).annotate({ description: '**object** containing item booking status information' })

export type BookingStatusItemSchema = Schema.Schema.Type<typeof BookingStatusItemSchema>

export const BookingStatusItinerarySchema = Schema.Struct({
  amended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* itinerary's booking has been amended",
    }),
  ),
  cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* itinerary's booking has been cancelled",
    }),
  ),
  confirmed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* itinerary's booking is confirmed",
    }),
  ),
  failed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* itinerary's booking has failed",
    }),
  ),
  level: Schema.optionalKey(
    Schema.Literals(['ITEM', 'ITINERARY']).annotate({
      description: "**level** of *this* itinerary's booking status",
    }),
  ),
  pending: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "**indicator**: `true` if *this* itinerary's booking is pending",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "**numeric identifier** of *this* itinerary's booking status",
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: "**natural-language description** of *this* itinerary's booking status",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'WAITING',
      'CONFIRMED',
      'PENDING',
      'FAILED',
      'CANCELLED',
      'AMENDED',
      'PENDING_AMEND',
    ]).annotate({
      description:
        "**specifier** of *this* itinerary's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
    }),
  ),
}).annotate({ description: '**object** containing itinerary booking status information' })

export type BookingStatusItinerarySchema = Schema.Schema.Type<typeof BookingStatusItinerarySchema>

export const CurrencyCodeSchema = Schema.String.annotate({
  description:
    'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
  jsonSchemaExamples: ['USD'],
})

export type CurrencyCodeSchema = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const PhotoObjectSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**HTML-formatted caption** for *this* photograph\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
    }),
  ),
  editorsPick: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "**indicator**: `true` if *this* photograph has been tagged as an *editor's pick*; i.e., can be given preference for display",
    }),
  ),
  ownerAvatarURL: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '**URL** for the avatar image of the user that submitted *this* photograph',
    }),
  ),
  ownerCountry: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '**country** in which the owner of *this* photograph is located',
    }),
  ),
  ownerId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**unique numeric identifier** of the user that owns the photograph',
    }),
  ),
  ownerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "**handle** of the user that submitted *this* photograph; e.g., 'Husker1k'",
    }),
  ),
  photoHiResURL: Schema.optionalKey(
    Schema.String.annotate({
      description: '**URL** of the high-resolution version of *this* photograph',
    }),
  ),
  photoId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**unique numeric identifier** of *this* photograph',
    }),
  ),
  photoMediumResURL: Schema.optionalKey(
    Schema.String.annotate({
      description: '**URL** of the medium-resolution version of *this* photograph',
    }),
  ),
  photoURL: Schema.optionalKey(
    Schema.String.annotate({
      description: '**URL** for the standard-resolution version of *this* photograph',
    }),
  ),
  productCode: Schema.optionalKey(
    Schema.String.annotate({
      description: '**product code** for the product that *this* photograph is of',
    }),
  ),
  productTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "**natural-language title** of the product associated with *this* photograph; e.g., 'Sydney and Bondi Hop-on Hop-off Tour'",
    }),
  ),
  productUrlName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**URL-formatted title** of the product associated with *this* photograph; e.g., `Sydney-and-Bondi-Hop-on-Hop-off-Tour`',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**sort order** for *this* photograph; e.g., `3`',
    }),
  ),
  sslSupported: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
  ),
  thumbnailURL: Schema.optionalKey(
    Schema.String.annotate({ description: "**URL** of *this* product's thumbnail image" }),
  ),
  timeUploaded: Schema.optionalKey(
    Schema.String.annotate({ description: '**date** on which *this* photograph was submitted' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '**title** of *this* photograph' }),
  ),
}).annotate({ description: '**object** detailing a single photo from a user' })

export type PhotoObjectSchema = Schema.Schema.Type<typeof PhotoObjectSchema>

export const RatingCountsSchema = Schema.Struct({
  '1': Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of reviews with a one star rating' }),
  ),
  '2': Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of reviews with a two star rating' }),
  ),
  '3': Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of reviews with a three star rating' }),
  ),
  '4': Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of reviews with a four star rating' }),
  ),
  '5': Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of reviews with a five star rating' }),
  ),
}).annotate({
  description:
    '**dictionary** of rating (stars) to number of reviews with each rating for *this* product"\n\nusers rate products by assigning a star-rating from 1-5; these values show the total number of reviews for each of the star ratings (up to a maximum given in the `reviewCount` field in this response)\n\n- **note**: see response sample for structure\n',
})

export type RatingCountsSchema = Schema.Schema.Type<typeof RatingCountsSchema>

export const ReviewObjectSchema = Schema.Struct({
  ownerAvatarURL: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "**URL** of the reviewer's avatar image",
    }),
  ),
  ownerCountry: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '**country** in which the reviewer is located',
    }),
  ),
  ownerId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**unique numeric identifier** of the user that submitted *this* review',
    }),
  ),
  ownerName: Schema.optionalKey(
    Schema.String.annotate({ description: '**name** of the user that submitted *this* review' }),
  ),
  productCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**product code** of the product that *this* review is about; e.g., `5010SYDNEY`',
    }),
  ),
  productTitle: Schema.optionalKey(
    Schema.String.annotate({ description: '**title** of the product that *this* review is about' }),
  ),
  productUrlName: Schema.optionalKey(
    Schema.String.annotate({
      description: '**URL-formatted title** of the product that *this* review is about',
    }),
  ),
  publishedDate: Schema.optionalKey(
    Schema.String.annotate({ description: '**date** that *this* review was published' }),
  ),
  rating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**rating** given by the reviewer',
    }),
  ),
  review: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**HTML-formatted content** of the review\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
    }),
  ),
  reviewId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**unique numeric identifier** of *this* review',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '**sort order** for *this* review',
    }),
  ),
  sslSupported: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'ignore (Viator only)' }),
  ),
  submissionDate: Schema.optionalKey(
    Schema.String.annotate({ description: '**date** that *this* review was submitted' }),
  ),
  viatorFeedback: Schema.optionalKey(
    Schema.String.annotate({ description: 'ignore (Viator only)' }),
  ),
  viatorNotes: Schema.optionalKey(Schema.String.annotate({ description: 'ignore (Viator only)' })),
}).annotate({ description: '**object** containing a single user review' })

export type ReviewObjectSchema = Schema.Schema.Type<typeof ReviewObjectSchema>

export const ReviewsSchema = Schema.Array(ReviewObjectSchema).annotate({
  description:
    '**array** of user review objects\n\nThe number of reviews returned here will either be the number of reviews you are entitled to according to your account configuration; or, if you are not limited in the number of reviews you can receive, will be a maxiumum of 24 reviews. If the value of `reviewCount` in this response exceeds 24, you can use the [/product/reviews](#operation/productReviews) endpoint to retrieve the remainder of the reviews.\n',
})

export type ReviewsSchema = Schema.Schema.Type<typeof ReviewsSchema>

export const SortOrderSchema = Schema.Literals([
  'TOP_SELLERS',
  'REVIEW_AVG_RATING_A',
  'REVIEW_AVG_RATING_D',
  'PRICE_FROM_A',
  'PRICE_FROM_D',
]).annotate({
  description:
    "**sort order** in which to return the results that is *one of*:\n\n  - `'TOP_SELLERS'`: the top sellers\n  - `'REVIEW_AVG_RATING_A'`: ascending by average traveler rating (low -&gt; high)\n  - `'REVIEW_AVG_RATING_D'`: descending by average traveler rating (high -&gt; low)\n  - `'PRICE_FROM_A'`: ascending by price (low -&gt; high)\n  - `'PRICE_FROM_D'`: descending by price (high -&gt; low)\n",
})

export type SortOrderSchema = Schema.Schema.Type<typeof SortOrderSchema>

export const SpecialOfferSchema = Schema.String.annotate({
  description:
    '**natural-language description** of any special offers available for *this* product when `specialOfferAvailable` is `true`.\n- empty string if there are no specials available\n- See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.\n',
})

export type SpecialOfferSchema = Schema.Schema.Type<typeof SpecialOfferSchema>

export const TopXSchema = Schema.String.annotate({
  description:
    "**start and end rows** to return in the format {start}-{end}\n- e.g. `'1-10'`, `'11-20'`\n\n**Note**: \n- the maximum number of rows per request is 100; therefore, `'100-400'` will return the same as `'100-200'`\n- if `topX` is not specified, the default is `'1-100'`\n",
})

export type TopXSchema = Schema.Schema.Type<typeof TopXSchema>
