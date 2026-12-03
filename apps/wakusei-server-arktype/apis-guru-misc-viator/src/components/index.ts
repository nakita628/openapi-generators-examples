import { type } from 'arktype'

export const _401UNAUTHORIZEDSchema = type({
  'code?': "'UNAUTHORIZED'",
  'message?': "'Invalid API key'",
  'timestamp?': type('string').describe(
    'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
  ),
  'trackingId?': type('string').describe('Tracking identifier for this error response'),
})

export type _401UNAUTHORIZEDSchema = typeof _401UNAUTHORIZEDSchema.infer

export const _406NOTACCEPTABLESchema = type({
  'code?': "'INVALID_HEADER_VALUE'",
  'message?': type('string').describe(
    "Describes which in-header parameter was not acceptable to this system; e.g., 'Invalid value for header: exp-api-key'",
  ),
  'timestamp?': type('string').describe(
    'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
  ),
  'trackingId?': type('string').describe('Tracking identifier for this error response'),
})

export type _406NOTACCEPTABLESchema = typeof _406NOTACCEPTABLESchema.infer

export const _500INTERNALSERVERERRORSchema = type({
  'code?': "'INTERNAL_SERVER_ERROR'",
  'message?': "'Internal server error'",
  'timestamp?': type('string').describe(
    'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n',
  ),
  'trackingId?': type('string').describe('Tracking identifier for this error response'),
})

export type _500INTERNALSERVERERRORSchema = typeof _500INTERNALSERVERERRORSchema.infer

export const _503SERVICEUNAVAILABLESchema = type({
  'code?': "'SERVICE_UNAVAILABLE'",
  'message?': "'Internal server error'",
  'timestamp?': type('string').describe(
    'Timestamp of the request\ne.g.: `2019-09-17T03:20:45.737043Z`\n',
  ),
  'trackingId?': type('string').describe('Tracking identifier for this error response'),
})

export type _503SERVICEUNAVAILABLESchema = typeof _503SERVICEUNAVAILABLESchema.infer

export const RefundDetailsSchema = type({
  'currencyCode?': type('string').describe(
    'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
  ),
  'itemPrice?': type('number').describe(
    'The merchant net price at the time this product was booked',
  ),
  'refundAmount?': type('number').describe(
    'Numeric currency amount that will be refunded if this booking is cancelled now',
  ),
  'refundPercentage?': type('number').describe(
    'Percentage of the item price that will be refunded if this booking is cancelled now',
  ),
}).describe(
  'Details of the refund\n\n**Note**: Bookings that have not been confirmed by the supplier and have a status of `"PENDING"` will report an `itemPrice`, `refundAmount` and `refundPercentage` of `0`, as no fees are charged until the booking has been accepted by the supplier and its status is `"CONFIRMED"`.\n',
)

export type RefundDetailsSchema = typeof RefundDetailsSchema.infer

export const CancelBookingQuoteResponseSchema = type({
  'bookingId?': type('string').describe('The booking reference number, prepended with `BR-`'),
  'refundDetails?': RefundDetailsSchema,
  'status?': type("'CANCELLABLE' | 'CANCELLED' | 'NOT_CANCELLABLE'").describe(
    "String indicating the cancellation status of this itinerary item:\n\n  * `CANCELLABLE` - this booking is available to be cancelled\n  * `CANCELLED` - this booking has already been cancelled\n  * `NOT_CANCELLABLE` - this booking cannot be cancelled (because the product's operation date is now in the past)\n",
  ),
})

export type CancelBookingQuoteResponseSchema = typeof CancelBookingQuoteResponseSchema.infer

export const CancelBookingResponseSchema = type({
  'bookingId?': type('string').describe(
    'Booking reference number for this booking, prepended with `BR-`',
  ),
  'reason?': "'ALREADY_CANCELLED' | 'NOT_CANCELLABLE'",
  'status?': type("'ACCEPTED' | 'DECLINED'").describe(
    'String indicating the outcome of the booking cancellation request.\n\n  * `ACCEPTED`: The cancellation was successful\n  * `DECLINED`: The cancellation failed\n',
  ),
})

export type CancelBookingResponseSchema = typeof CancelBookingResponseSchema.infer

export const CancellationReasonSchema = type({
  'cancellationReasonCode?': type('string').describe(
    'Machine-interpretable identification code for this cancellation',
  ),
  'cancellationReasonText?': type('string').describe(
    'Natural-language description of this cancellation reason',
  ),
})

export type CancellationReasonSchema = typeof CancellationReasonSchema.infer

export const CancellationReasonsResponseSchema = type({
  'reasons?': type(CancellationReasonSchema)
    .array()
    .describe(
      'Array of cancellation reason codes and their asssociated texts for display to the user',
    ),
})

export type CancellationReasonsResponseSchema = typeof CancellationReasonsResponseSchema.infer

export const CancellationRequestSchema = type({
  'reasonCode?': type('string').describe(
    'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
  ),
})

export type CancellationRequestSchema = typeof CancellationRequestSchema.infer

export const SearchFreetextResponseSchema = type({
  'searchType?': type("'PRODUCT' | 'DESTINATION' | 'ATTRACTION' | 'RECOMMENDATION'").describe(
    '**indicator** of the entity type for *this* result that is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
  ),
  'sortOrder?': type('number.integer').describe('**sort order** for *this* data object'),
})

export type SearchFreetextResponseSchema = typeof SearchFreetextResponseSchema.infer

export const WebURLSchema = type('string | null').describe('ignore (Viator only)')

export type WebURLSchema = typeof WebURLSchema.infer

export const SearchFreetextResponseAttractionSchema = type(SearchFreetextResponseSchema).and(
  type({
    'data?': type({
      'attractionCity?': type('number').describe('City in which this attraction is located'),
      'attractionLatitude?': type('number').describe("Latitude of this attraction's location"),
      'attractionLongitude?': type('number').describe("Longitude of this attraction's location"),
      'attractionState?': type('number').describe('State in which this attraction is located'),
      'attractionStreetAddress?': type('number').describe('Street address of this attraction'),
      'descriptionIntro?': type('string').describe('Description introduction text'),
      'descriptionText?': type('string').describe('Description of this attraction'),
      'destinationId?': type('number.integer').describe(
        'Destination ID for the destination in which this attraction is located',
      ),
      'editorsPick?': type('boolean').describe('ignore (Viator only)'),
      'keywordCount?': type('number.integer').describe('ignore (Viator only)'),
      'keywords?': type(type('string').describe('ignore (Viator only)'))
        .array()
        .describe('ignore (Viator only)'),
      'overviewSummary?': type('string').describe(
        'HTML-formatted summary overview of this attraction',
      ),
      'pagePrimaryLanguage?': type('string').describe(
        'Language of the natural-language elements in this response',
      ),
      'pageTitle?': type('string').describe('Title of page'),
      'pageUrlName?': type('string').describe('URL path fragment for attraction'),
      'panoramaCount?': type('number.integer').describe('ignore (Viator only)'),
      'photoCount?': type('number.integer').describe(
        'Number of photos available for this attraction',
      ),
      'primaryDestinationId?': type('number.integer').describe(
        'Primary destination ID for the destination in which this attraction is located',
      ),
      'primaryDestinationName?': type('string').describe(
        'Primary destination ID for the destination in which this attraction is located',
      ),
      'primaryDestinationUrlName?': type('string').describe(
        'Name of primary destination for this attraction',
      ),
      'productCount?': type('number.integer').describe('ignore (Viator only)'),
      'publishedDate?': type('string | null').describe('ignore (Viator only)'),
      'rating?': type('number').describe('Numeric rating for this attraction'),
      'reviewCount?': type('number.integer').describe('Number of reviews for this attraction'),
      'seoId?': type('number.integer').describe('ignore (Viator only)'),
      'seoType?': type('string').describe('Type of result; i.e. `"ATTRACTION"`'),
      'showPhotos?': type('boolean').describe('ignore (Viator only)'),
      'showReviews?': type('boolean').describe('ignore (Viator only)'),
      'sortOrder?': type('number.integer').describe('ignore (Viator only)'),
      'tabTitle?': type('string').describe('Tab title for this attraction'),
      'thumbnailHiResURL?': type('string').describe(
        'URL for high-resolution image for this attraction',
      ),
      'thumbnailURL?': type('string').describe(
        'URL for medium-resolution image for this attraction',
      ),
      'title?': type('string').describe('Title of this attraction'),
      'userName?': type('string').describe('ignore (Viator only)'),
      'webURL?': WebURLSchema,
    }).describe('**object** detailing **an attraction** that matches the search criteria'),
  }),
)

export type SearchFreetextResponseAttractionSchema =
  typeof SearchFreetextResponseAttractionSchema.infer

export const DestinationTypeSchema = type("'CITY' | 'COUNTRY' | 'REGION'").describe(
  '**destination type specifier**\n- `"COUNTRY"`: destination is a country\n- `"REGION"`: destination is a recognized region of a country, such as a state, island within a country, stretch of coastline, etc.\n- `"CITY"`: destination is a city\n',
)

export type DestinationTypeSchema = typeof DestinationTypeSchema.infer

export const IataCodeSchema = type('string | null').describe(
  "**IATA airport code** for the destination\n- a three-letter code defined by the International Air Transport Association (IATA) used to identify many airports around the world\n- the IATA code is also known as an 'IATA location identifier', 'IATA station code' or simply a 'location identifier'\n- the IATA code is &lt;u&gt;not available&lt;/u&gt; for destinations with a destination type of `'COUNTRY'` or `'REGION'`, as there could be more than one airport within a destination\n",
)

export type IataCodeSchema = typeof IataCodeSchema.infer

export const SearchFreetextResponseDestinationSchema = type(SearchFreetextResponseSchema).and(
  type({
    'data?': type({
      'defaultCurrencyCode?': type('string').describe(
        '**currency code** for the currency in which pricing is displayed',
      ),
      'destinationId?': type('number.integer').describe(
        '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
      ),
      'destinationName?': type('string').describe('**natural-language name** of the destination'),
      'destinationType?': DestinationTypeSchema,
      'destinationUrlName?': type('string').describe('ignore - (Viator only)'),
      'iataCode?': IataCodeSchema,
      'latitude?': type('number').describe(
        "**latitude component** of the destination's geolocation",
      ),
      'longitude?': type('number').describe(
        "**longitude component** of the destination's geolocation",
      ),
      'lookupId?': type('string').describe(
        "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
      ),
      'parentId?': type('number.integer').describe(
        "**unique numeric identifier** of the destination's parent destination",
      ),
      'selectable?': type('boolean').describe('ignore - (Viator only)'),
      'sortOrder?': type('number.integer').describe('**sort order** for this response'),
      'timeZone?': type('string').describe('**time zone** of the destination'),
    }).describe('**object** detailing **a destination** that matches the search criteria'),
  }),
)

export type SearchFreetextResponseDestinationSchema =
  typeof SearchFreetextResponseDestinationSchema.infer

export const BookingEngineIdSchema = type(
  "'FreesaleBE' | 'UnconditionalBE' | 'DeferredCRMBE' | 'FreesaleOnRequestBE'",
).describe(
  '**booking type specifier** for *this* product that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"FreesaleBE"` – *this* product will be confirmed immediately and the supplier will be sent a notification\n- `"UnconditionalBE"` - *this* product will be confirmed immediately and the supplier will not be notified\n- `"DeferredCRMBE"` - *this* product is an on-request product and will not be confirmed immediately. *this* product will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FreesaleOnRequestBE"` - *this* product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n\nIf a booking is made within the on-request period, *this* product will be an on-request product. Once the booking has been made, the `bookingEngineId` will change to either `"FreesaleOnRequestBE:OnRequest"` or `"FreesaleOnRequestBE:Freesold"` depending on the travel date and the on-request period                        \n',
)

export type BookingEngineIdSchema = typeof BookingEngineIdSchema.infer

export const MerchantNetPriceFromSchema = type('number').describe(
  "Numeric 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee; i.e. the merchant net rate\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
)

export type MerchantNetPriceFromSchema = typeof MerchantNetPriceFromSchema.infer

export const MerchantNetPriceFromFormattedSchema = type('string').describe(
  "Currency-formatted 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee (i.e. the merchant net rate)\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
)

export type MerchantNetPriceFromFormattedSchema = typeof MerchantNetPriceFromFormattedSchema.infer

export const OnRequestPeriodSchema = type('number.integer | null').describe(
  "**number** of hours before the travel date that *this* product will be 'on-request' for\n- this field will contain a value if the `bookingEngineId` is `'FreesaleOnRequestBE'`\n- an `onRequestPeriod` of 48 hours means that *this* product is freesale up until 48 hours before the travel date, and is on-request for 48 hours or less until the travel date\n- **note**: 'hours in advance' (the number of hours a product is available for booking before the travel date) may also affect this; however, this value is not available in the API\n",
)

export type OnRequestPeriodSchema = typeof OnRequestPeriodSchema.infer

export const OnSaleSchema = type('boolean').describe('Ignore (Viator only)\n')

export type OnSaleSchema = typeof OnSaleSchema.infer

export const PriceSchema = type('number').describe(
  "**suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter. This is the cheapest sell price, taking into consideration off-peak periods and discounts on larger groups.\n\n\n  - For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
)

export type PriceSchema = typeof PriceSchema.infer

export const PriceFormattedSchema = type('string').describe(
  "**currency-formatted suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter\n\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
)

export type PriceFormattedSchema = typeof PriceFormattedSchema.infer

export const RatingSchema = type('number').describe(
  '**average user rating** of *this* product\n\nusers rate products by assigning a star-rating from 1-5; this value shows the average of the star ratings provided by users;\n\nthe `ratingCounts` associative array in this response provides a breakdown of how many submissions for each star rating have been received\n',
)

export type RatingSchema = typeof RatingSchema.infer

export const ReviewCountSchema = type('number.integer').describe(
  '**number** of user reviews that have been submitted by users for *this* product\n\nIf your account has been configured to limit the number of reviews you can receive, this value will never be higher than that. Otherwise, this value will show the total number of reviews available for this product. If there are more than 24 reviews available, you will need to use the [/product/reviews](#operation/productReviews) service to retrieve the remainder of the reviews.\n',
)

export type ReviewCountSchema = typeof ReviewCountSchema.infer

export const RrpSchema = type('number.integer').describe(
  '**numeric original price** for this product if the product is on special / a discount has been applied. `0` if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
)

export type RrpSchema = typeof RrpSchema.infer

export const RrpFormattedSchema = type('string').describe(
  '**currency-formatted original price** for this product if the product is on special / a discount has been applied. Empty string if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
)

export type RrpFormattedSchema = typeof RrpFormattedSchema.infer

export const SavingAmountSchema = type('string').describe('Ignore (Viator only)\n')

export type SavingAmountSchema = typeof SavingAmountSchema.infer

export const SavingAmountFormatedSchema = type('string').describe('Ignore (Viator only)\n')

export type SavingAmountFormatedSchema = typeof SavingAmountFormatedSchema.infer

export const SpecialOfferAvailableSchema = type('boolean').describe(
  "**indicator**: `true` if a special offer is available for *this* product. If `true` the `specialOffer` field will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.",
)

export type SpecialOfferAvailableSchema = typeof SpecialOfferAvailableSchema.infer

export const TranslationLevelSchema = type('0 | 80 | 100').describe(
  '**numeric indicator** of the language translation level for *this* product that is one of:\n- `0`: no translation (English only)\n- `80`: full machine translation\n- `100`: full human translation\n\nSee: [Working with human and machine translations](#section/Appendices/Working-with-human-and-machine-translations) for more information\n',
)

export type TranslationLevelSchema = typeof TranslationLevelSchema.infer

export const SearchFreetextResponseProductSchema = type(SearchFreetextResponseSchema).and(
  type({
    'data?': type({
      'admission?': type('string').describe('ignore (Viator only)'),
      'attractionLatitude?': type('string | null').describe('ignore (Viator only)'),
      'attractionLongitude?': type('string | null').describe('ignore (Viator only)'),
      'available?': type('boolean').describe('ignore (Viator only)'),
      'bookingEngineId?': BookingEngineIdSchema,
      'catIds?': type('number.integer[]').describe(
        '**list** of unique numeric product category identifiers \n- `categoryId` is available for the destination from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
      ),
      'code?': type('string').describe('**unique alphanumeric identifier** of *this* product'),
      'currencyCode?': type('string').describe(
        "**currency** in which *this* product's pricing is displayed",
      ),
      'duration?': type('string').describe('**natural-language duration** of *this* product'),
      'essential?': type('string').describe('ignore (Viator only)'),
      'merchantCancellable?': type('boolean').describe(
        'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
      ),
      'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
      'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
      'onRequestPeriod?': OnRequestPeriodSchema,
      'onSale?': OnSaleSchema,
      'panoramaCount?': type('number.integer').describe(
        '**number** of panoramic images available for *this* product',
      ),
      'pas?': type({}).describe(
        '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
      ),
      'photoCount?': type('number.integer').describe(
        '**number** of user photos published for *this* product',
      ),
      'price?': PriceSchema,
      'priceFormatted?': PriceFormattedSchema,
      'primaryDestinationId?': type('number.integer').describe(
        "**unique numeric identifier** of *this* product's primary destination",
      ),
      'primaryDestinationName?': type('string').describe(
        "**natural-language name** of *this* product's primary destination",
      ),
      'primaryDestinationUrlName?': type('string').describe(
        "**URL-formatted name** of *this* product's primary destination",
      ),
      'primaryGroupId?': type('string').describe('ignore (Viator only)'),
      'productURLName?': type('string').describe('**URL-formatted name** of *this* product'),
      'publishedDate?': type('string | null').describe('ignore (Viator only)'),
      'rating?': RatingSchema,
      'reviewCount?': ReviewCountSchema,
      'rrp?': RrpSchema,
      'rrpformatted?': RrpFormattedSchema,
      'savingAmount?': SavingAmountSchema,
      'savingAmountFormated?': SavingAmountFormatedSchema,
      'shortDescription?': type('string').describe(
        '**natural-language description** (shortened) of *this* product',
      ),
      'shortTitle?': type('string').describe(
        '**natural-language title** (shortened) of *this* product',
      ),
      'sortOrder?': type('number.integer').describe('ignore (Viator only)'),
      'specialOfferAvailable?': SpecialOfferAvailableSchema,
      'specialReservation?': type('boolean').describe('ignore (Viator only)'),
      'specialReservationDetails?': type('string').describe('ignore (Viator only)'),
      'sslSupported?': type('boolean').describe('ignore (Viator only)'),
      'subCatIds?': type('number.integer[]').describe(
        '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from [/taxonomy/categories](#operation/taxonomyCategories) service"\n',
      ),
      'supplierCode?': type('string').describe(
        "**unique identifier** of *this* product's supplier",
      ),
      'supplierName?': type('string').describe(
        "**natural-language name** of *this* product's supplier",
      ),
      'thumbnailHiResURL?': type('string').describe(
        '**high-resolution thumbnail image URL** for *this* product',
      ),
      'thumbnailURL?': type('string').describe("**URL** of *this* product's thumbnail image"),
      'title?': type('string').describe('**natural-language title** of *this* product'),
      'translationLevel?': TranslationLevelSchema,
      'uniqueShortDescription?': type('string').describe('ignore (Viator only)'),
      'videoCount?': type('number.integer').describe(
        'ignore (Viator only) – videos are not available to partners',
      ),
      'webURL?': WebURLSchema,
    }).describe('**object** detailing a **product** that matches the search criteria'),
  }),
)

export type SearchFreetextResponseProductSchema = typeof SearchFreetextResponseProductSchema.infer

export const SearchFreetextResponseRecommendationSchema = type(SearchFreetextResponseSchema).and(
  type({
    'data?': type({
      'attractionCity?': type('string | null').describe('ignore (Viator only)'),
      'attractionLatitude?': type('number | null').describe('ignore (Viator only)'),
      'attractionLongitude?': type('number | null').describe('ignore (Viator only)'),
      'attractionState?': type('string').describe('ignore (Viator only)'),
      'attractionStreetAddress?': type('string | null').describe('ignore (Viator only)'),
      'descriptionIntro?': type('string').describe('Introductory text for this recommendation'),
      'descriptionText?': type('string').describe('Text for this recommendation'),
      'destinationId?': type('number.integer').describe(
        'Destination Id for the destination of this recommendation',
      ),
      'editorsPick?': type('boolean').describe('ignore (Viator only)'),
      'keywordCount?': type('number.integer').describe('ignore (Viator only)'),
      'keywords?': type(type('string').describe('ignore (Viator only)'))
        .array()
        .describe('ignore (Viator only)'),
      'overviewSummary?': type('string').describe('HTML-formatted overview of recommendation'),
      'pagePrimaryLanguage?': type('string').describe(
        'language for the natural-language text in this response',
      ),
      'pageTitle?': type('string').describe('Title of this page'),
      'pageUrlName?': type('string').describe('URL path fragment for this recommendation'),
      'panoramaCount?': type('number.integer').describe('ignore (Viator only)'),
      'photoCount?': type('number.integer').describe('ignore (Viator only)'),
      'primaryDestinationId?': type('number.integer').describe(
        'Destination Id for the primary destination of this recommendation',
      ),
      'primaryDestinationName?': type('string').describe(
        'Name of primary destination for this recommendation',
      ),
      'primaryDestinationUrlName?': type('string').describe('ignore (Viator only)'),
      'productCount?': type('number.integer').describe(
        'Number of products that this recommendation refers to',
      ),
      'publishedDate?': type('string | null').describe('ignore (Viator only)'),
      'rating?': type('number').describe('Numeric average rating for this recommendation'),
      'reviewCount?': type('number.integer').describe('number of reviews for this recommendation'),
      'seoId?': type('number.integer').describe('ignore (Viator only)'),
      'seoType?': type('string').describe('Type of response; i.e. `"RECOMMENDATION"`'),
      'showPhotos?': type('boolean').describe('ignore (Viator only)'),
      'showReviews?': type('boolean').describe('ignore (Viator only)'),
      'sortOrder?': type('number.integer').describe('ignore (Viator only)'),
      'tabTitle?': type('string').describe('Tab-title for this recommendation'),
      'thumbnailHiResURL?': type('string').describe(
        'URL for the high-resolution image for this recommendation',
      ),
      'thumbnailURL?': type('string').describe(
        'URL for medium-resolution image for this recommendation',
      ),
      'title?': type('string').describe('Title of this recommendation'),
      'userName?': type('string').describe('ignore (Viator only)'),
      'webURL?': WebURLSchema,
    }).describe('**object** detailing a **recommendation** that matches the search criteria'),
  }),
)

export type SearchFreetextResponseRecommendationSchema =
  typeof SearchFreetextResponseRecommendationSchema.infer

export const AgeBandIdSchema = type('number.integer').describe(
  '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
)

export type AgeBandIdSchema = typeof AgeBandIdSchema.infer

export const BandIdSchema = type('number.integer').describe(
  '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
)

export type BandIdSchema = typeof BandIdSchema.infer

export const BasicErrorModelSchema = type({
  'dateStamp?': type('string | null').describe('**timestamp** of *this* response'),
  'errorCodes?': type('string[] | null').describe(
    '**array** of error codes pertaining to *this* error\n- See: [Viator API error codes](#section/Appendices/Viator-API-error-codes) for a list of possible error codes\n',
  ),
  'errorMessage?': type('unknown[] | null').describe('**array** of error message strings'),
  'errorMessageText?': type('string | null').describe(
    '**array** of error message strings in plain text',
  ),
  'errorName?': type('string | null').describe('**name** of *this* type of error'),
  'errorReference?': type('string | null').describe('**reference number** of *this* error'),
  'errorType?': type('string | null').describe('**code** specifying the type of error'),
  'extraInfo?': type(type({})).or('null').describe('ignore (Viator only)'),
  'extraObject?': type(type({})).or('null').describe('ignore (Viator only)'),
  'success?': type('boolean | null').describe(
    "**boolean indicator** of *this* request's outcome\n- `true`: the request was successful with no errors\n- `false`: an error was encountered\n",
  ),
  'totalCount?': type('number.integer | null').describe(
    '**number** of results available for *this* service\n',
  ),
  'vmid?': type('string | null').describe(
    '**unique numeric id** of the server that processed *this* request',
  ),
})

export type BasicErrorModelSchema = typeof BasicErrorModelSchema.infer

export const BookingEngineIdResponseSchema = type("'UF' | 'OR' | 'FO'").describe(
  '[booking type indicator](#section/Key-concepts/Booking-concepts) that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"UF"` (FreesaleBE and UnconditionalBE) – this booking will be confirmed immediately\n- `"OR"` (DeferredCRMBE) – the booked product is an on-request product, will not be confirmed immediately and will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FO"` (FreesaleOnRequestBE) – the booked product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n',
)

export type BookingEngineIdResponseSchema = typeof BookingEngineIdResponseSchema.infer

export const BookingStatusItemSchema = type({
  'amended?': type('boolean').describe(
    "**indicator**: `true` if *this* item's booking has been amended",
  ),
  'cancelled?': type('boolean').describe(
    "**indicator**: `true` if *this* item's booking has been cancelled",
  ),
  'confirmed?': type('boolean').describe(
    "**indicator**: `true` if *this* item's booking is confirmed",
  ),
  'failed?': type('boolean').describe("**indicator**: `true` if *this* item's booking has failed"),
  'level?': type("'ITEM' | 'ITINERARY'").describe("**level** of *this* item's booking status"),
  'pending?': type('boolean').describe("**indicator**: `true` if *this* item's booking is pending"),
  'status?': type('number.integer').describe(
    "**numeric identifier** of *this* item's booking status",
  ),
  'text?': type('string').describe(
    "**natural-language description** of *this* item's booking status; e.g., 'Waiting to be booked'",
  ),
  'type?': type(
    "'WAITING' | 'CONFIRMED' | 'UNAVAILABLE' | 'PENDING' | 'FAILED' | 'CANCELLED' | 'EXPIRED' | 'AMENDED' | 'PENDING_AMEND' | 'REJECTED' | 'ON_HOLD'",
  ).describe(
    "**specifier** of *this* item's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
  ),
}).describe('**object** containing item booking status information')

export type BookingStatusItemSchema = typeof BookingStatusItemSchema.infer

export const BookingStatusItinerarySchema = type({
  'amended?': type('boolean').describe(
    "**indicator**: `true` if *this* itinerary's booking has been amended",
  ),
  'cancelled?': type('boolean').describe(
    "**indicator**: `true` if *this* itinerary's booking has been cancelled",
  ),
  'confirmed?': type('boolean').describe(
    "**indicator**: `true` if *this* itinerary's booking is confirmed",
  ),
  'failed?': type('boolean').describe(
    "**indicator**: `true` if *this* itinerary's booking has failed",
  ),
  'level?': type("'ITEM' | 'ITINERARY'").describe("**level** of *this* itinerary's booking status"),
  'pending?': type('boolean').describe(
    "**indicator**: `true` if *this* itinerary's booking is pending",
  ),
  'status?': type('number.integer').describe(
    "**numeric identifier** of *this* itinerary's booking status",
  ),
  'text?': type('string').describe(
    "**natural-language description** of *this* itinerary's booking status",
  ),
  'type?': type(
    "'WAITING' | 'CONFIRMED' | 'PENDING' | 'FAILED' | 'CANCELLED' | 'AMENDED' | 'PENDING_AMEND'",
  ).describe(
    "**specifier** of *this* itinerary's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
  ),
}).describe('**object** containing itinerary booking status information')

export type BookingStatusItinerarySchema = typeof BookingStatusItinerarySchema.infer

export const CurrencyCodeSchema = type('string').describe(
  'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
)

export type CurrencyCodeSchema = typeof CurrencyCodeSchema.infer

export const PhotoObjectSchema = type({
  'caption?': type('string').describe(
    '**HTML-formatted caption** for *this* photograph\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
  ),
  'editorsPick?': type('boolean').describe(
    "**indicator**: `true` if *this* photograph has been tagged as an *editor's pick*; i.e., can be given preference for display",
  ),
  'ownerAvatarURL?': type('string | null').describe(
    '**URL** for the avatar image of the user that submitted *this* photograph',
  ),
  'ownerCountry?': type('string | null').describe(
    '**country** in which the owner of *this* photograph is located',
  ),
  'ownerId?': type('number.integer').describe(
    '**unique numeric identifier** of the user that owns the photograph',
  ),
  'ownerName?': type('string').describe(
    "**handle** of the user that submitted *this* photograph; e.g., 'Husker1k'",
  ),
  'photoHiResURL?': type('string').describe(
    '**URL** of the high-resolution version of *this* photograph',
  ),
  'photoId?': type('number.integer').describe('**unique numeric identifier** of *this* photograph'),
  'photoMediumResURL?': type('string').describe(
    '**URL** of the medium-resolution version of *this* photograph',
  ),
  'photoURL?': type('string').describe(
    '**URL** for the standard-resolution version of *this* photograph',
  ),
  'productCode?': type('string').describe(
    '**product code** for the product that *this* photograph is of',
  ),
  'productTitle?': type('string').describe(
    "**natural-language title** of the product associated with *this* photograph; e.g., 'Sydney and Bondi Hop-on Hop-off Tour'",
  ),
  'productUrlName?': type('string').describe(
    '**URL-formatted title** of the product associated with *this* photograph; e.g., `Sydney-and-Bondi-Hop-on-Hop-off-Tour`',
  ),
  'sortOrder?': type('number.integer').describe('**sort order** for *this* photograph; e.g., `3`'),
  'sslSupported?': type('boolean').describe('ignore (Viator only)'),
  'thumbnailURL?': type('string').describe("**URL** of *this* product's thumbnail image"),
  'timeUploaded?': type('string').describe('**date** on which *this* photograph was submitted'),
  'title?': type('string').describe('**title** of *this* photograph'),
}).describe('**object** detailing a single photo from a user')

export type PhotoObjectSchema = typeof PhotoObjectSchema.infer

export const RatingCountsSchema = type({
  '1?': type('number').describe('Number of reviews with a one star rating'),
  '2?': type('number').describe('Number of reviews with a two star rating'),
  '3?': type('number').describe('Number of reviews with a three star rating'),
  '4?': type('number').describe('Number of reviews with a four star rating'),
  '5?': type('number').describe('Number of reviews with a five star rating'),
}).describe(
  '**dictionary** of rating (stars) to number of reviews with each rating for *this* product"\n\nusers rate products by assigning a star-rating from 1-5; these values show the total number of reviews for each of the star ratings (up to a maximum given in the `reviewCount` field in this response)\n\n- **note**: see response sample for structure\n',
)

export type RatingCountsSchema = typeof RatingCountsSchema.infer

export const ReviewObjectSchema = type({
  'ownerAvatarURL?': type('string | null').describe("**URL** of the reviewer's avatar image"),
  'ownerCountry?': type('string | null').describe('**country** in which the reviewer is located'),
  'ownerId?': type('number.integer').describe(
    '**unique numeric identifier** of the user that submitted *this* review',
  ),
  'ownerName?': type('string').describe('**name** of the user that submitted *this* review'),
  'productCode?': type('string').describe(
    '**product code** of the product that *this* review is about; e.g., `5010SYDNEY`',
  ),
  'productTitle?': type('string').describe('**title** of the product that *this* review is about'),
  'productUrlName?': type('string').describe(
    '**URL-formatted title** of the product that *this* review is about',
  ),
  'publishedDate?': type('string').describe('**date** that *this* review was published'),
  'rating?': type('number.integer').describe('**rating** given by the reviewer'),
  'review?': type('string').describe(
    '**HTML-formatted content** of the review\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
  ),
  'reviewId?': type('number.integer').describe('**unique numeric identifier** of *this* review'),
  'sortOrder?': type('number.integer').describe('**sort order** for *this* review'),
  'sslSupported?': type('boolean').describe('ignore (Viator only)'),
  'submissionDate?': type('string').describe('**date** that *this* review was submitted'),
  'viatorFeedback?': type('string').describe('ignore (Viator only)'),
  'viatorNotes?': type('string').describe('ignore (Viator only)'),
}).describe('**object** containing a single user review')

export type ReviewObjectSchema = typeof ReviewObjectSchema.infer

export const ReviewsSchema = type(ReviewObjectSchema)
  .array()
  .describe(
    '**array** of user review objects\n\nThe number of reviews returned here will either be the number of reviews you are entitled to according to your account configuration; or, if you are not limited in the number of reviews you can receive, will be a maxiumum of 24 reviews. If the value of `reviewCount` in this response exceeds 24, you can use the [/product/reviews](#operation/productReviews) endpoint to retrieve the remainder of the reviews.\n',
  )

export type ReviewsSchema = typeof ReviewsSchema.infer

export const SortOrderSchema = type(
  "'TOP_SELLERS' | 'REVIEW_AVG_RATING_A' | 'REVIEW_AVG_RATING_D' | 'PRICE_FROM_A' | 'PRICE_FROM_D'",
).describe(
  "**sort order** in which to return the results that is *one of*:\n\n  - `'TOP_SELLERS'`: the top sellers\n  - `'REVIEW_AVG_RATING_A'`: ascending by average traveler rating (low -&gt; high)\n  - `'REVIEW_AVG_RATING_D'`: descending by average traveler rating (high -&gt; low)\n  - `'PRICE_FROM_A'`: ascending by price (low -&gt; high)\n  - `'PRICE_FROM_D'`: descending by price (high -&gt; low)\n",
)

export type SortOrderSchema = typeof SortOrderSchema.infer

export const SpecialOfferSchema = type('string').describe(
  '**natural-language description** of any special offers available for *this* product when `specialOfferAvailable` is `true`.\n- empty string if there are no specials available\n- See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.\n',
)

export type SpecialOfferSchema = typeof SpecialOfferSchema.infer

export const TopXSchema = type('string').describe(
  "**start and end rows** to return in the format {start}-{end}\n- e.g. `'1-10'`, `'11-20'`\n\n**Note**: \n- the maximum number of rows per request is 100; therefore, `'100-400'` will return the same as `'100-200'`\n- if `topX` is not specified, the default is `'1-100'`\n",
)

export type TopXSchema = typeof TopXSchema.infer
