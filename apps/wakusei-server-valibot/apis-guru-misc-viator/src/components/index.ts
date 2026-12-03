import * as v from 'valibot'

export const _401UNAUTHORIZEDSchema = v.partial(
  v.object({
    code: v.literal('UNAUTHORIZED'),
    message: v.literal('Invalid API key'),
    timestamp: v.pipe(
      v.string(),
      v.description('Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n'),
    ),
    trackingId: v.pipe(v.string(), v.description('Tracking identifier for this error response')),
  }),
)

export type _401UNAUTHORIZEDSchema = v.InferOutput<typeof _401UNAUTHORIZEDSchema>

export const _406NOTACCEPTABLESchema = v.partial(
  v.object({
    code: v.literal('INVALID_HEADER_VALUE'),
    message: v.pipe(
      v.string(),
      v.description(
        "Describes which in-header parameter was not acceptable to this system; e.g., 'Invalid value for header: exp-api-key'",
      ),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n'),
    ),
    trackingId: v.pipe(v.string(), v.description('Tracking identifier for this error response')),
  }),
)

export type _406NOTACCEPTABLESchema = v.InferOutput<typeof _406NOTACCEPTABLESchema>

export const _500INTERNALSERVERERRORSchema = v.partial(
  v.object({
    code: v.literal('INTERNAL_SERVER_ERROR'),
    message: v.literal('Internal server error'),
    timestamp: v.pipe(
      v.string(),
      v.description('Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n'),
    ),
    trackingId: v.pipe(v.string(), v.description('Tracking identifier for this error response')),
  }),
)

export type _500INTERNALSERVERERRORSchema = v.InferOutput<typeof _500INTERNALSERVERERRORSchema>

export const _503SERVICEUNAVAILABLESchema = v.partial(
  v.object({
    code: v.literal('SERVICE_UNAVAILABLE'),
    message: v.literal('Internal server error'),
    timestamp: v.pipe(
      v.string(),
      v.description('Timestamp of the request\ne.g.: `2019-09-17T03:20:45.737043Z`\n'),
    ),
    trackingId: v.pipe(v.string(), v.description('Tracking identifier for this error response')),
  }),
)

export type _503SERVICEUNAVAILABLESchema = v.InferOutput<typeof _503SERVICEUNAVAILABLESchema>

export const RefundDetailsSchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
        ),
      ),
      itemPrice: v.pipe(
        v.number(),
        v.description('The merchant net price at the time this product was booked'),
      ),
      refundAmount: v.pipe(
        v.number(),
        v.description(
          'Numeric currency amount that will be refunded if this booking is cancelled now',
        ),
      ),
      refundPercentage: v.pipe(
        v.number(),
        v.description(
          'Percentage of the item price that will be refunded if this booking is cancelled now',
        ),
      ),
    }),
  ),
  v.description(
    'Details of the refund\n\n**Note**: Bookings that have not been confirmed by the supplier and have a status of `"PENDING"` will report an `itemPrice`, `refundAmount` and `refundPercentage` of `0`, as no fees are charged until the booking has been accepted by the supplier and its status is `"CONFIRMED"`.\n',
  ),
)

export type RefundDetailsSchema = v.InferOutput<typeof RefundDetailsSchema>

export const CancelBookingQuoteResponseSchema = v.partial(
  v.object({
    bookingId: v.pipe(
      v.string(),
      v.description('The booking reference number, prepended with `BR-`'),
    ),
    refundDetails: RefundDetailsSchema,
    status: v.pipe(
      v.picklist(['CANCELLABLE', 'CANCELLED', 'NOT_CANCELLABLE']),
      v.description(
        "String indicating the cancellation status of this itinerary item:\n\n  * `CANCELLABLE` - this booking is available to be cancelled\n  * `CANCELLED` - this booking has already been cancelled\n  * `NOT_CANCELLABLE` - this booking cannot be cancelled (because the product's operation date is now in the past)\n",
      ),
    ),
  }),
)

export type CancelBookingQuoteResponseSchema = v.InferOutput<
  typeof CancelBookingQuoteResponseSchema
>

export const CancelBookingResponseSchema = v.partial(
  v.object({
    bookingId: v.pipe(
      v.string(),
      v.description('Booking reference number for this booking, prepended with `BR-`'),
      v.metadata({ examples: ['BR-580254558'] }),
    ),
    reason: v.picklist(['ALREADY_CANCELLED', 'NOT_CANCELLABLE']),
    status: v.pipe(
      v.picklist(['ACCEPTED', 'DECLINED']),
      v.description(
        'String indicating the outcome of the booking cancellation request.\n\n  * `ACCEPTED`: The cancellation was successful\n  * `DECLINED`: The cancellation failed\n',
      ),
      v.metadata({ examples: ['DECLINED'] }),
    ),
  }),
)

export type CancelBookingResponseSchema = v.InferOutput<typeof CancelBookingResponseSchema>

export const CancellationReasonSchema = v.partial(
  v.object({
    cancellationReasonCode: v.pipe(
      v.string(),
      v.description('Machine-interpretable identification code for this cancellation'),
      v.metadata({ examples: ['Customer_Service.Weather'] }),
    ),
    cancellationReasonText: v.pipe(
      v.string(),
      v.description('Natural-language description of this cancellation reason'),
      v.metadata({ examples: ['The weather conditions were unsuitable'] }),
    ),
  }),
)

export type CancellationReasonSchema = v.InferOutput<typeof CancellationReasonSchema>

export const CancellationReasonsResponseSchema = v.partial(
  v.object({
    reasons: v.pipe(
      v.array(CancellationReasonSchema),
      v.description(
        'Array of cancellation reason codes and their asssociated texts for display to the user',
      ),
    ),
  }),
)

export type CancellationReasonsResponseSchema = v.InferOutput<
  typeof CancellationReasonsResponseSchema
>

export const CancellationRequestSchema = v.partial(
  v.object({
    reasonCode: v.pipe(
      v.string(),
      v.description(
        'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
      ),
      v.metadata({ examples: ['Customer_Service.I_canceled_my_entire_trip'] }),
    ),
  }),
)

export type CancellationRequestSchema = v.InferOutput<typeof CancellationRequestSchema>

export const SearchFreetextResponseSchema = v.partial(
  v.object({
    searchType: v.pipe(
      v.picklist(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION']),
      v.description(
        '**indicator** of the entity type for *this* result that is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
      ),
    ),
    sortOrder: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('**sort order** for *this* data object'),
    ),
  }),
)

export type SearchFreetextResponseSchema = v.InferOutput<typeof SearchFreetextResponseSchema>

export const WebURLSchema = v.pipe(v.nullable(v.string()), v.description('ignore (Viator only)'))

export type WebURLSchema = v.InferOutput<typeof WebURLSchema>

export const SearchFreetextResponseAttractionSchema = v.intersect([
  SearchFreetextResponseSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.partial(
          v.object({
            attractionCity: v.pipe(
              v.number(),
              v.description('City in which this attraction is located'),
            ),
            attractionLatitude: v.pipe(
              v.number(),
              v.description("Latitude of this attraction's location"),
            ),
            attractionLongitude: v.pipe(
              v.number(),
              v.description("Longitude of this attraction's location"),
            ),
            attractionState: v.pipe(
              v.number(),
              v.description('State in which this attraction is located'),
            ),
            attractionStreetAddress: v.pipe(
              v.number(),
              v.description('Street address of this attraction'),
            ),
            descriptionIntro: v.pipe(v.string(), v.description('Description introduction text')),
            descriptionText: v.pipe(v.string(), v.description('Description of this attraction')),
            destinationId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Destination ID for the destination in which this attraction is located',
              ),
            ),
            editorsPick: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            keywordCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            keywords: v.pipe(
              v.array(v.pipe(v.string(), v.description('ignore (Viator only)'))),
              v.description('ignore (Viator only)'),
            ),
            overviewSummary: v.pipe(
              v.string(),
              v.description('HTML-formatted summary overview of this attraction'),
            ),
            pagePrimaryLanguage: v.pipe(
              v.string(),
              v.description('Language of the natural-language elements in this response'),
            ),
            pageTitle: v.pipe(v.string(), v.description('Title of page')),
            pageUrlName: v.pipe(v.string(), v.description('URL path fragment for attraction')),
            panoramaCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            photoCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of photos available for this attraction'),
            ),
            primaryDestinationId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Primary destination ID for the destination in which this attraction is located',
              ),
            ),
            primaryDestinationName: v.pipe(
              v.string(),
              v.description(
                'Primary destination ID for the destination in which this attraction is located',
              ),
            ),
            primaryDestinationUrlName: v.pipe(
              v.string(),
              v.description('Name of primary destination for this attraction'),
            ),
            productCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            publishedDate: v.pipe(v.nullable(v.string()), v.description('ignore (Viator only)')),
            rating: v.pipe(v.number(), v.description('Numeric rating for this attraction')),
            reviewCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of reviews for this attraction'),
            ),
            seoId: v.pipe(v.pipe(v.number(), v.integer()), v.description('ignore (Viator only)')),
            seoType: v.pipe(v.string(), v.description('Type of result; i.e. `"ATTRACTION"`')),
            showPhotos: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            showReviews: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            sortOrder: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            tabTitle: v.pipe(v.string(), v.description('Tab title for this attraction')),
            thumbnailHiResURL: v.pipe(
              v.string(),
              v.description('URL for high-resolution image for this attraction'),
            ),
            thumbnailURL: v.pipe(
              v.string(),
              v.description('URL for medium-resolution image for this attraction'),
            ),
            title: v.pipe(v.string(), v.description('Title of this attraction')),
            userName: v.pipe(v.string(), v.description('ignore (Viator only)')),
            webURL: WebURLSchema,
          }),
        ),
        v.description('**object** detailing **an attraction** that matches the search criteria'),
      ),
    }),
  ),
])

export type SearchFreetextResponseAttractionSchema = v.InferOutput<
  typeof SearchFreetextResponseAttractionSchema
>

export const DestinationTypeSchema = v.pipe(
  v.picklist(['CITY', 'COUNTRY', 'REGION']),
  v.description(
    '**destination type specifier**\n- `"COUNTRY"`: destination is a country\n- `"REGION"`: destination is a recognized region of a country, such as a state, island within a country, stretch of coastline, etc.\n- `"CITY"`: destination is a city\n',
  ),
)

export type DestinationTypeSchema = v.InferOutput<typeof DestinationTypeSchema>

export const IataCodeSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    "**IATA airport code** for the destination\n- a three-letter code defined by the International Air Transport Association (IATA) used to identify many airports around the world\n- the IATA code is also known as an 'IATA location identifier', 'IATA station code' or simply a 'location identifier'\n- the IATA code is &lt;u&gt;not available&lt;/u&gt; for destinations with a destination type of `'COUNTRY'` or `'REGION'`, as there could be more than one airport within a destination\n",
  ),
)

export type IataCodeSchema = v.InferOutput<typeof IataCodeSchema>

export const SearchFreetextResponseDestinationSchema = v.intersect([
  SearchFreetextResponseSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.partial(
          v.object({
            defaultCurrencyCode: v.pipe(
              v.string(),
              v.description('**currency code** for the currency in which pricing is displayed'),
            ),
            destinationId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
              ),
            ),
            destinationName: v.pipe(
              v.string(),
              v.description('**natural-language name** of the destination'),
            ),
            destinationType: DestinationTypeSchema,
            destinationUrlName: v.pipe(v.string(), v.description('ignore - (Viator only)')),
            iataCode: IataCodeSchema,
            latitude: v.pipe(
              v.number(),
              v.description("**latitude component** of the destination's geolocation"),
            ),
            longitude: v.pipe(
              v.number(),
              v.description("**longitude component** of the destination's geolocation"),
            ),
            lookupId: v.pipe(
              v.string(),
              v.description(
                "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
              ),
            ),
            parentId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "**unique numeric identifier** of the destination's parent destination",
              ),
            ),
            selectable: v.pipe(v.boolean(), v.description('ignore - (Viator only)')),
            sortOrder: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('**sort order** for this response'),
            ),
            timeZone: v.pipe(v.string(), v.description('**time zone** of the destination')),
          }),
        ),
        v.description('**object** detailing **a destination** that matches the search criteria'),
      ),
    }),
  ),
])

export type SearchFreetextResponseDestinationSchema = v.InferOutput<
  typeof SearchFreetextResponseDestinationSchema
>

export const BookingEngineIdSchema = v.pipe(
  v.picklist(['FreesaleBE', 'UnconditionalBE', 'DeferredCRMBE', 'FreesaleOnRequestBE']),
  v.description(
    '**booking type specifier** for *this* product that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"FreesaleBE"` – *this* product will be confirmed immediately and the supplier will be sent a notification\n- `"UnconditionalBE"` - *this* product will be confirmed immediately and the supplier will not be notified\n- `"DeferredCRMBE"` - *this* product is an on-request product and will not be confirmed immediately. *this* product will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FreesaleOnRequestBE"` - *this* product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n\nIf a booking is made within the on-request period, *this* product will be an on-request product. Once the booking has been made, the `bookingEngineId` will change to either `"FreesaleOnRequestBE:OnRequest"` or `"FreesaleOnRequestBE:Freesold"` depending on the travel date and the on-request period                        \n',
  ),
)

export type BookingEngineIdSchema = v.InferOutput<typeof BookingEngineIdSchema>

export const MerchantNetPriceFromSchema = v.pipe(
  v.number(),
  v.description(
    "Numeric 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee; i.e. the merchant net rate\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
  ),
)

export type MerchantNetPriceFromSchema = v.InferOutput<typeof MerchantNetPriceFromSchema>

export const MerchantNetPriceFromFormattedSchema = v.pipe(
  v.string(),
  v.description(
    "Currency-formatted 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee (i.e. the merchant net rate)\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
  ),
)

export type MerchantNetPriceFromFormattedSchema = v.InferOutput<
  typeof MerchantNetPriceFromFormattedSchema
>

export const OnRequestPeriodSchema = v.pipe(
  v.nullable(v.pipe(v.number(), v.integer())),
  v.description(
    "**number** of hours before the travel date that *this* product will be 'on-request' for\n- this field will contain a value if the `bookingEngineId` is `'FreesaleOnRequestBE'`\n- an `onRequestPeriod` of 48 hours means that *this* product is freesale up until 48 hours before the travel date, and is on-request for 48 hours or less until the travel date\n- **note**: 'hours in advance' (the number of hours a product is available for booking before the travel date) may also affect this; however, this value is not available in the API\n",
  ),
)

export type OnRequestPeriodSchema = v.InferOutput<typeof OnRequestPeriodSchema>

export const OnSaleSchema = v.pipe(v.boolean(), v.description('Ignore (Viator only)\n'))

export type OnSaleSchema = v.InferOutput<typeof OnSaleSchema>

export const PriceSchema = v.pipe(
  v.number(),
  v.description(
    "**suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter. This is the cheapest sell price, taking into consideration off-peak periods and discounts on larger groups.\n\n\n  - For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
  ),
)

export type PriceSchema = v.InferOutput<typeof PriceSchema>

export const PriceFormattedSchema = v.pipe(
  v.string(),
  v.description(
    "**currency-formatted suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter\n\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
  ),
)

export type PriceFormattedSchema = v.InferOutput<typeof PriceFormattedSchema>

export const RatingSchema = v.pipe(
  v.number(),
  v.description(
    '**average user rating** of *this* product\n\nusers rate products by assigning a star-rating from 1-5; this value shows the average of the star ratings provided by users;\n\nthe `ratingCounts` associative array in this response provides a breakdown of how many submissions for each star rating have been received\n',
  ),
)

export type RatingSchema = v.InferOutput<typeof RatingSchema>

export const ReviewCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    '**number** of user reviews that have been submitted by users for *this* product\n\nIf your account has been configured to limit the number of reviews you can receive, this value will never be higher than that. Otherwise, this value will show the total number of reviews available for this product. If there are more than 24 reviews available, you will need to use the [/product/reviews](#operation/productReviews) service to retrieve the remainder of the reviews.\n',
  ),
)

export type ReviewCountSchema = v.InferOutput<typeof ReviewCountSchema>

export const RrpSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    '**numeric original price** for this product if the product is on special / a discount has been applied. `0` if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
  ),
)

export type RrpSchema = v.InferOutput<typeof RrpSchema>

export const RrpFormattedSchema = v.pipe(
  v.string(),
  v.description(
    '**currency-formatted original price** for this product if the product is on special / a discount has been applied. Empty string if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
  ),
)

export type RrpFormattedSchema = v.InferOutput<typeof RrpFormattedSchema>

export const SavingAmountSchema = v.pipe(v.string(), v.description('Ignore (Viator only)\n'))

export type SavingAmountSchema = v.InferOutput<typeof SavingAmountSchema>

export const SavingAmountFormatedSchema = v.pipe(
  v.string(),
  v.description('Ignore (Viator only)\n'),
)

export type SavingAmountFormatedSchema = v.InferOutput<typeof SavingAmountFormatedSchema>

export const SpecialOfferAvailableSchema = v.pipe(
  v.boolean(),
  v.description(
    "**indicator**: `true` if a special offer is available for *this* product. If `true` the `specialOffer` field will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.",
  ),
)

export type SpecialOfferAvailableSchema = v.InferOutput<typeof SpecialOfferAvailableSchema>

export const TranslationLevelSchema = v.pipe(
  v.union([v.literal(0), v.literal(80), v.literal(100)]),
  v.description(
    '**numeric indicator** of the language translation level for *this* product that is one of:\n- `0`: no translation (English only)\n- `80`: full machine translation\n- `100`: full human translation\n\nSee: [Working with human and machine translations](#section/Appendices/Working-with-human-and-machine-translations) for more information\n',
  ),
)

export type TranslationLevelSchema = v.InferOutput<typeof TranslationLevelSchema>

export const SearchFreetextResponseProductSchema = v.intersect([
  SearchFreetextResponseSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.partial(
          v.object({
            admission: v.pipe(v.string(), v.description('ignore (Viator only)')),
            attractionLatitude: v.pipe(
              v.nullable(v.string()),
              v.description('ignore (Viator only)'),
            ),
            attractionLongitude: v.pipe(
              v.nullable(v.string()),
              v.description('ignore (Viator only)'),
            ),
            available: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            bookingEngineId: BookingEngineIdSchema,
            catIds: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                '**list** of unique numeric product category identifiers \n- `categoryId` is available for the destination from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
            ),
            code: v.pipe(
              v.string(),
              v.description('**unique alphanumeric identifier** of *this* product'),
            ),
            currencyCode: v.pipe(
              v.string(),
              v.description("**currency** in which *this* product's pricing is displayed"),
            ),
            duration: v.pipe(
              v.string(),
              v.description('**natural-language duration** of *this* product'),
            ),
            essential: v.pipe(v.string(), v.description('ignore (Viator only)')),
            merchantCancellable: v.pipe(
              v.boolean(),
              v.description(
                'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              ),
            ),
            merchantNetPriceFrom: MerchantNetPriceFromSchema,
            merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
            onRequestPeriod: OnRequestPeriodSchema,
            onSale: OnSaleSchema,
            panoramaCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('**number** of panoramic images available for *this* product'),
            ),
            pas: v.pipe(
              v.object({}),
              v.description(
                '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
              ),
            ),
            photoCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('**number** of user photos published for *this* product'),
            ),
            price: PriceSchema,
            priceFormatted: PriceFormattedSchema,
            primaryDestinationId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "**unique numeric identifier** of *this* product's primary destination",
              ),
            ),
            primaryDestinationName: v.pipe(
              v.string(),
              v.description("**natural-language name** of *this* product's primary destination"),
            ),
            primaryDestinationUrlName: v.pipe(
              v.string(),
              v.description("**URL-formatted name** of *this* product's primary destination"),
            ),
            primaryGroupId: v.pipe(v.string(), v.description('ignore (Viator only)')),
            productURLName: v.pipe(
              v.string(),
              v.description('**URL-formatted name** of *this* product'),
            ),
            publishedDate: v.pipe(v.nullable(v.string()), v.description('ignore (Viator only)')),
            rating: RatingSchema,
            reviewCount: ReviewCountSchema,
            rrp: RrpSchema,
            rrpformatted: RrpFormattedSchema,
            savingAmount: SavingAmountSchema,
            savingAmountFormated: SavingAmountFormatedSchema,
            shortDescription: v.pipe(
              v.string(),
              v.description('**natural-language description** (shortened) of *this* product'),
            ),
            shortTitle: v.pipe(
              v.string(),
              v.description('**natural-language title** (shortened) of *this* product'),
            ),
            sortOrder: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            specialOfferAvailable: SpecialOfferAvailableSchema,
            specialReservation: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            specialReservationDetails: v.pipe(v.string(), v.description('ignore (Viator only)')),
            sslSupported: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            subCatIds: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from [/taxonomy/categories](#operation/taxonomyCategories) service"\n',
              ),
            ),
            supplierCode: v.pipe(
              v.string(),
              v.description("**unique identifier** of *this* product's supplier"),
            ),
            supplierName: v.pipe(
              v.string(),
              v.description("**natural-language name** of *this* product's supplier"),
            ),
            thumbnailHiResURL: v.pipe(
              v.string(),
              v.description('**high-resolution thumbnail image URL** for *this* product'),
            ),
            thumbnailURL: v.pipe(
              v.string(),
              v.description("**URL** of *this* product's thumbnail image"),
            ),
            title: v.pipe(
              v.string(),
              v.description('**natural-language title** of *this* product'),
            ),
            translationLevel: TranslationLevelSchema,
            uniqueShortDescription: v.pipe(v.string(), v.description('ignore (Viator only)')),
            videoCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only) – videos are not available to partners'),
            ),
            webURL: WebURLSchema,
          }),
        ),
        v.description('**object** detailing a **product** that matches the search criteria'),
      ),
    }),
  ),
])

export type SearchFreetextResponseProductSchema = v.InferOutput<
  typeof SearchFreetextResponseProductSchema
>

export const SearchFreetextResponseRecommendationSchema = v.intersect([
  SearchFreetextResponseSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.partial(
          v.object({
            attractionCity: v.pipe(v.nullable(v.string()), v.description('ignore (Viator only)')),
            attractionLatitude: v.pipe(
              v.nullable(v.number()),
              v.description('ignore (Viator only)'),
            ),
            attractionLongitude: v.pipe(
              v.nullable(v.number()),
              v.description('ignore (Viator only)'),
            ),
            attractionState: v.pipe(v.string(), v.description('ignore (Viator only)')),
            attractionStreetAddress: v.pipe(
              v.nullable(v.string()),
              v.description('ignore (Viator only)'),
            ),
            descriptionIntro: v.pipe(
              v.string(),
              v.description('Introductory text for this recommendation'),
            ),
            descriptionText: v.pipe(v.string(), v.description('Text for this recommendation')),
            destinationId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Destination Id for the destination of this recommendation'),
            ),
            editorsPick: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            keywordCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            keywords: v.pipe(
              v.array(v.pipe(v.string(), v.description('ignore (Viator only)'))),
              v.description('ignore (Viator only)'),
            ),
            overviewSummary: v.pipe(
              v.string(),
              v.description('HTML-formatted overview of recommendation'),
            ),
            pagePrimaryLanguage: v.pipe(
              v.string(),
              v.description('language for the natural-language text in this response'),
            ),
            pageTitle: v.pipe(v.string(), v.description('Title of this page')),
            pageUrlName: v.pipe(
              v.string(),
              v.description('URL path fragment for this recommendation'),
            ),
            panoramaCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            photoCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            primaryDestinationId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Destination Id for the primary destination of this recommendation'),
            ),
            primaryDestinationName: v.pipe(
              v.string(),
              v.description('Name of primary destination for this recommendation'),
            ),
            primaryDestinationUrlName: v.pipe(v.string(), v.description('ignore (Viator only)')),
            productCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of products that this recommendation refers to'),
            ),
            publishedDate: v.pipe(v.nullable(v.string()), v.description('ignore (Viator only)')),
            rating: v.pipe(
              v.number(),
              v.description('Numeric average rating for this recommendation'),
            ),
            reviewCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('number of reviews for this recommendation'),
            ),
            seoId: v.pipe(v.pipe(v.number(), v.integer()), v.description('ignore (Viator only)')),
            seoType: v.pipe(v.string(), v.description('Type of response; i.e. `"RECOMMENDATION"`')),
            showPhotos: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            showReviews: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
            sortOrder: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ignore (Viator only)'),
            ),
            tabTitle: v.pipe(v.string(), v.description('Tab-title for this recommendation')),
            thumbnailHiResURL: v.pipe(
              v.string(),
              v.description('URL for the high-resolution image for this recommendation'),
            ),
            thumbnailURL: v.pipe(
              v.string(),
              v.description('URL for medium-resolution image for this recommendation'),
            ),
            title: v.pipe(v.string(), v.description('Title of this recommendation')),
            userName: v.pipe(v.string(), v.description('ignore (Viator only)')),
            webURL: WebURLSchema,
          }),
        ),
        v.description('**object** detailing a **recommendation** that matches the search criteria'),
      ),
    }),
  ),
])

export type SearchFreetextResponseRecommendationSchema = v.InferOutput<
  typeof SearchFreetextResponseRecommendationSchema
>

export const AgeBandIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
  ),
)

export type AgeBandIdSchema = v.InferOutput<typeof AgeBandIdSchema>

export const BandIdSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
  ),
)

export type BandIdSchema = v.InferOutput<typeof BandIdSchema>

export const BasicErrorModelSchema = v.partial(
  v.object({
    dateStamp: v.pipe(v.nullable(v.string()), v.description('**timestamp** of *this* response')),
    errorCodes: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '**array** of error codes pertaining to *this* error\n- See: [Viator API error codes](#section/Appendices/Viator-API-error-codes) for a list of possible error codes\n',
      ),
      v.metadata({ examples: [[]] }),
    ),
    errorMessage: v.pipe(
      v.nullable(v.array(v.any())),
      v.description('**array** of error message strings'),
    ),
    errorMessageText: v.pipe(
      v.nullable(v.string()),
      v.description('**array** of error message strings in plain text'),
    ),
    errorName: v.pipe(v.nullable(v.string()), v.description('**name** of *this* type of error')),
    errorReference: v.pipe(
      v.nullable(v.string()),
      v.description('**reference number** of *this* error'),
    ),
    errorType: v.pipe(
      v.nullable(v.string()),
      v.description('**code** specifying the type of error'),
    ),
    extraInfo: v.pipe(v.nullable(v.object({})), v.description('ignore (Viator only)')),
    extraObject: v.pipe(v.nullable(v.object({})), v.description('ignore (Viator only)')),
    success: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "**boolean indicator** of *this* request's outcome\n- `true`: the request was successful with no errors\n- `false`: an error was encountered\n",
      ),
    ),
    totalCount: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('**number** of results available for *this* service\n'),
    ),
    vmid: v.pipe(
      v.nullable(v.string()),
      v.description('**unique numeric id** of the server that processed *this* request'),
    ),
  }),
)

export type BasicErrorModelSchema = v.InferOutput<typeof BasicErrorModelSchema>

export const BookingEngineIdResponseSchema = v.pipe(
  v.picklist(['UF', 'OR', 'FO']),
  v.description(
    '[booking type indicator](#section/Key-concepts/Booking-concepts) that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"UF"` (FreesaleBE and UnconditionalBE) – this booking will be confirmed immediately\n- `"OR"` (DeferredCRMBE) – the booked product is an on-request product, will not be confirmed immediately and will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FO"` (FreesaleOnRequestBE) – the booked product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n',
  ),
)

export type BookingEngineIdResponseSchema = v.InferOutput<typeof BookingEngineIdResponseSchema>

export const BookingStatusItemSchema = v.pipe(
  v.partial(
    v.object({
      amended: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* item's booking has been amended"),
      ),
      cancelled: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* item's booking has been cancelled"),
      ),
      confirmed: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* item's booking is confirmed"),
      ),
      failed: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* item's booking has failed"),
      ),
      level: v.pipe(
        v.picklist(['ITEM', 'ITINERARY']),
        v.description("**level** of *this* item's booking status"),
      ),
      pending: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* item's booking is pending"),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("**numeric identifier** of *this* item's booking status"),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          "**natural-language description** of *this* item's booking status; e.g., 'Waiting to be booked'",
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "**specifier** of *this* item's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
        ),
      ),
    }),
  ),
  v.description('**object** containing item booking status information'),
)

export type BookingStatusItemSchema = v.InferOutput<typeof BookingStatusItemSchema>

export const BookingStatusItinerarySchema = v.pipe(
  v.partial(
    v.object({
      amended: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* itinerary's booking has been amended"),
      ),
      cancelled: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* itinerary's booking has been cancelled"),
      ),
      confirmed: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* itinerary's booking is confirmed"),
      ),
      failed: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* itinerary's booking has failed"),
      ),
      level: v.pipe(
        v.picklist(['ITEM', 'ITINERARY']),
        v.description("**level** of *this* itinerary's booking status"),
      ),
      pending: v.pipe(
        v.boolean(),
        v.description("**indicator**: `true` if *this* itinerary's booking is pending"),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("**numeric identifier** of *this* itinerary's booking status"),
      ),
      text: v.pipe(
        v.string(),
        v.description("**natural-language description** of *this* itinerary's booking status"),
      ),
      type: v.pipe(
        v.picklist([
          'WAITING',
          'CONFIRMED',
          'PENDING',
          'FAILED',
          'CANCELLED',
          'AMENDED',
          'PENDING_AMEND',
        ]),
        v.description(
          "**specifier** of *this* itinerary's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
        ),
      ),
    }),
  ),
  v.description('**object** containing itinerary booking status information'),
)

export type BookingStatusItinerarySchema = v.InferOutput<typeof BookingStatusItinerarySchema>

export const CurrencyCodeSchema = v.pipe(
  v.string(),
  v.description(
    'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
  ),
  v.metadata({ examples: ['USD'] }),
)

export type CurrencyCodeSchema = v.InferOutput<typeof CurrencyCodeSchema>

export const PhotoObjectSchema = v.pipe(
  v.partial(
    v.object({
      caption: v.pipe(
        v.string(),
        v.description(
          '**HTML-formatted caption** for *this* photograph\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
        ),
      ),
      editorsPick: v.pipe(
        v.boolean(),
        v.description(
          "**indicator**: `true` if *this* photograph has been tagged as an *editor's pick*; i.e., can be given preference for display",
        ),
      ),
      ownerAvatarURL: v.pipe(
        v.nullable(v.string()),
        v.description('**URL** for the avatar image of the user that submitted *this* photograph'),
      ),
      ownerCountry: v.pipe(
        v.nullable(v.string()),
        v.description('**country** in which the owner of *this* photograph is located'),
      ),
      ownerId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('**unique numeric identifier** of the user that owns the photograph'),
      ),
      ownerName: v.pipe(
        v.string(),
        v.description("**handle** of the user that submitted *this* photograph; e.g., 'Husker1k'"),
      ),
      photoHiResURL: v.pipe(
        v.string(),
        v.description('**URL** of the high-resolution version of *this* photograph'),
      ),
      photoId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('**unique numeric identifier** of *this* photograph'),
      ),
      photoMediumResURL: v.pipe(
        v.string(),
        v.description('**URL** of the medium-resolution version of *this* photograph'),
      ),
      photoURL: v.pipe(
        v.string(),
        v.description('**URL** for the standard-resolution version of *this* photograph'),
      ),
      productCode: v.pipe(
        v.string(),
        v.description('**product code** for the product that *this* photograph is of'),
      ),
      productTitle: v.pipe(
        v.string(),
        v.description(
          "**natural-language title** of the product associated with *this* photograph; e.g., 'Sydney and Bondi Hop-on Hop-off Tour'",
        ),
      ),
      productUrlName: v.pipe(
        v.string(),
        v.description(
          '**URL-formatted title** of the product associated with *this* photograph; e.g., `Sydney-and-Bondi-Hop-on-Hop-off-Tour`',
        ),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('**sort order** for *this* photograph; e.g., `3`'),
      ),
      sslSupported: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
      thumbnailURL: v.pipe(
        v.string(),
        v.description("**URL** of *this* product's thumbnail image"),
      ),
      timeUploaded: v.pipe(
        v.string(),
        v.description('**date** on which *this* photograph was submitted'),
      ),
      title: v.pipe(v.string(), v.description('**title** of *this* photograph')),
    }),
  ),
  v.description('**object** detailing a single photo from a user'),
)

export type PhotoObjectSchema = v.InferOutput<typeof PhotoObjectSchema>

export const RatingCountsSchema = v.pipe(
  v.partial(
    v.object({
      '1': v.pipe(v.number(), v.description('Number of reviews with a one star rating')),
      '2': v.pipe(v.number(), v.description('Number of reviews with a two star rating')),
      '3': v.pipe(v.number(), v.description('Number of reviews with a three star rating')),
      '4': v.pipe(v.number(), v.description('Number of reviews with a four star rating')),
      '5': v.pipe(v.number(), v.description('Number of reviews with a five star rating')),
    }),
  ),
  v.description(
    '**dictionary** of rating (stars) to number of reviews with each rating for *this* product"\n\nusers rate products by assigning a star-rating from 1-5; these values show the total number of reviews for each of the star ratings (up to a maximum given in the `reviewCount` field in this response)\n\n- **note**: see response sample for structure\n',
  ),
)

export type RatingCountsSchema = v.InferOutput<typeof RatingCountsSchema>

export const ReviewObjectSchema = v.pipe(
  v.partial(
    v.object({
      ownerAvatarURL: v.pipe(
        v.nullable(v.string()),
        v.description("**URL** of the reviewer's avatar image"),
      ),
      ownerCountry: v.pipe(
        v.nullable(v.string()),
        v.description('**country** in which the reviewer is located'),
      ),
      ownerId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('**unique numeric identifier** of the user that submitted *this* review'),
      ),
      ownerName: v.pipe(
        v.string(),
        v.description('**name** of the user that submitted *this* review'),
      ),
      productCode: v.pipe(
        v.string(),
        v.description(
          '**product code** of the product that *this* review is about; e.g., `5010SYDNEY`',
        ),
      ),
      productTitle: v.pipe(
        v.string(),
        v.description('**title** of the product that *this* review is about'),
      ),
      productUrlName: v.pipe(
        v.string(),
        v.description('**URL-formatted title** of the product that *this* review is about'),
      ),
      publishedDate: v.pipe(v.string(), v.description('**date** that *this* review was published')),
      rating: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('**rating** given by the reviewer'),
      ),
      review: v.pipe(
        v.string(),
        v.description(
          '**HTML-formatted content** of the review\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
        ),
      ),
      reviewId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('**unique numeric identifier** of *this* review'),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('**sort order** for *this* review'),
      ),
      sslSupported: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
      submissionDate: v.pipe(
        v.string(),
        v.description('**date** that *this* review was submitted'),
      ),
      viatorFeedback: v.pipe(v.string(), v.description('ignore (Viator only)')),
      viatorNotes: v.pipe(v.string(), v.description('ignore (Viator only)')),
    }),
  ),
  v.description('**object** containing a single user review'),
)

export type ReviewObjectSchema = v.InferOutput<typeof ReviewObjectSchema>

export const ReviewsSchema = v.pipe(
  v.array(ReviewObjectSchema),
  v.description(
    '**array** of user review objects\n\nThe number of reviews returned here will either be the number of reviews you are entitled to according to your account configuration; or, if you are not limited in the number of reviews you can receive, will be a maxiumum of 24 reviews. If the value of `reviewCount` in this response exceeds 24, you can use the [/product/reviews](#operation/productReviews) endpoint to retrieve the remainder of the reviews.\n',
  ),
)

export type ReviewsSchema = v.InferOutput<typeof ReviewsSchema>

export const SortOrderSchema = v.pipe(
  v.picklist([
    'TOP_SELLERS',
    'REVIEW_AVG_RATING_A',
    'REVIEW_AVG_RATING_D',
    'PRICE_FROM_A',
    'PRICE_FROM_D',
  ]),
  v.description(
    "**sort order** in which to return the results that is *one of*:\n\n  - `'TOP_SELLERS'`: the top sellers\n  - `'REVIEW_AVG_RATING_A'`: ascending by average traveler rating (low -&gt; high)\n  - `'REVIEW_AVG_RATING_D'`: descending by average traveler rating (high -&gt; low)\n  - `'PRICE_FROM_A'`: ascending by price (low -&gt; high)\n  - `'PRICE_FROM_D'`: descending by price (high -&gt; low)\n",
  ),
)

export type SortOrderSchema = v.InferOutput<typeof SortOrderSchema>

export const SpecialOfferSchema = v.pipe(
  v.string(),
  v.description(
    '**natural-language description** of any special offers available for *this* product when `specialOfferAvailable` is `true`.\n- empty string if there are no specials available\n- See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.\n',
  ),
)

export type SpecialOfferSchema = v.InferOutput<typeof SpecialOfferSchema>

export const TopXSchema = v.pipe(
  v.string(),
  v.description(
    "**start and end rows** to return in the format {start}-{end}\n- e.g. `'1-10'`, `'11-20'`\n\n**Note**: \n- the maximum number of rows per request is 100; therefore, `'100-400'` will return the same as `'100-200'`\n- if `topX` is not specified, the default is `'1-100'`\n",
  ),
)

export type TopXSchema = v.InferOutput<typeof TopXSchema>
