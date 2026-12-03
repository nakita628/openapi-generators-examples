import * as z from 'zod'

export const _401UNAUTHORIZEDSchema = z.object({
  code: z.literal('UNAUTHORIZED').exactOptional(),
  message: z.literal('Invalid API key').exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n' })
    .exactOptional(),
  trackingId: z
    .string()
    .meta({ description: 'Tracking identifier for this error response' })
    .exactOptional(),
})

export type _401UNAUTHORIZEDSchema = z.infer<typeof _401UNAUTHORIZEDSchema>

export const _406NOTACCEPTABLESchema = z.object({
  code: z.literal('INVALID_HEADER_VALUE').exactOptional(),
  message: z
    .string()
    .meta({
      description:
        "Describes which in-header parameter was not acceptable to this system; e.g., 'Invalid value for header: exp-api-key'",
    })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n' })
    .exactOptional(),
  trackingId: z
    .string()
    .meta({ description: 'Tracking identifier for this error response' })
    .exactOptional(),
})

export type _406NOTACCEPTABLESchema = z.infer<typeof _406NOTACCEPTABLESchema>

export const _500INTERNALSERVERERRORSchema = z.object({
  code: z.literal('INTERNAL_SERVER_ERROR').exactOptional(),
  message: z.literal('Internal server error').exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Timestamp of the request\n\n  * e.g.: `2019-09-17T03:20:45.737043Z`\n' })
    .exactOptional(),
  trackingId: z
    .string()
    .meta({ description: 'Tracking identifier for this error response' })
    .exactOptional(),
})

export type _500INTERNALSERVERERRORSchema = z.infer<typeof _500INTERNALSERVERERRORSchema>

export const _503SERVICEUNAVAILABLESchema = z.object({
  code: z.literal('SERVICE_UNAVAILABLE').exactOptional(),
  message: z.literal('Internal server error').exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Timestamp of the request\ne.g.: `2019-09-17T03:20:45.737043Z`\n' })
    .exactOptional(),
  trackingId: z
    .string()
    .meta({ description: 'Tracking identifier for this error response' })
    .exactOptional(),
})

export type _503SERVICEUNAVAILABLESchema = z.infer<typeof _503SERVICEUNAVAILABLESchema>

export const RefundDetailsSchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description:
          'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
      })
      .exactOptional(),
    itemPrice: z
      .number()
      .meta({ description: 'The merchant net price at the time this product was booked' })
      .exactOptional(),
    refundAmount: z
      .number()
      .meta({
        description:
          'Numeric currency amount that will be refunded if this booking is cancelled now',
      })
      .exactOptional(),
    refundPercentage: z
      .number()
      .meta({
        description:
          'Percentage of the item price that will be refunded if this booking is cancelled now',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details of the refund\n\n**Note**: Bookings that have not been confirmed by the supplier and have a status of `"PENDING"` will report an `itemPrice`, `refundAmount` and `refundPercentage` of `0`, as no fees are charged until the booking has been accepted by the supplier and its status is `"CONFIRMED"`.\n',
  })

export type RefundDetailsSchema = z.infer<typeof RefundDetailsSchema>

export const CancelBookingQuoteResponseSchema = z.object({
  bookingId: z
    .string()
    .meta({ description: 'The booking reference number, prepended with `BR-`' })
    .exactOptional(),
  refundDetails: RefundDetailsSchema.exactOptional(),
  status: z
    .enum(['CANCELLABLE', 'CANCELLED', 'NOT_CANCELLABLE'])
    .meta({
      description:
        "String indicating the cancellation status of this itinerary item:\n\n  * `CANCELLABLE` - this booking is available to be cancelled\n  * `CANCELLED` - this booking has already been cancelled\n  * `NOT_CANCELLABLE` - this booking cannot be cancelled (because the product's operation date is now in the past)\n",
    })
    .exactOptional(),
})

export type CancelBookingQuoteResponseSchema = z.infer<typeof CancelBookingQuoteResponseSchema>

export const CancelBookingResponseSchema = z.object({
  bookingId: z
    .string()
    .meta({
      description: 'Booking reference number for this booking, prepended with `BR-`',
      examples: ['BR-580254558'],
    })
    .exactOptional(),
  reason: z.enum(['ALREADY_CANCELLED', 'NOT_CANCELLABLE']).exactOptional(),
  status: z
    .enum(['ACCEPTED', 'DECLINED'])
    .meta({
      description:
        'String indicating the outcome of the booking cancellation request.\n\n  * `ACCEPTED`: The cancellation was successful\n  * `DECLINED`: The cancellation failed\n',
      examples: ['DECLINED'],
    })
    .exactOptional(),
})

export type CancelBookingResponseSchema = z.infer<typeof CancelBookingResponseSchema>

export const CancellationReasonSchema = z.object({
  cancellationReasonCode: z
    .string()
    .meta({
      description: 'Machine-interpretable identification code for this cancellation',
      examples: ['Customer_Service.Weather'],
    })
    .exactOptional(),
  cancellationReasonText: z
    .string()
    .meta({
      description: 'Natural-language description of this cancellation reason',
      examples: ['The weather conditions were unsuitable'],
    })
    .exactOptional(),
})

export type CancellationReasonSchema = z.infer<typeof CancellationReasonSchema>

export const CancellationReasonsResponseSchema = z.object({
  reasons: z
    .array(CancellationReasonSchema)
    .meta({
      description:
        'Array of cancellation reason codes and their asssociated texts for display to the user',
    })
    .exactOptional(),
})

export type CancellationReasonsResponseSchema = z.infer<typeof CancellationReasonsResponseSchema>

export const CancellationRequestSchema = z.object({
  reasonCode: z
    .string()
    .meta({
      description:
        'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
      examples: ['Customer_Service.I_canceled_my_entire_trip'],
    })
    .exactOptional(),
})

export type CancellationRequestSchema = z.infer<typeof CancellationRequestSchema>

export const SearchFreetextResponseSchema = z.object({
  searchType: z
    .enum(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION'])
    .meta({
      description:
        '**indicator** of the entity type for *this* result that is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
    })
    .exactOptional(),
  sortOrder: z.int().meta({ description: '**sort order** for *this* data object' }).exactOptional(),
})

export type SearchFreetextResponseSchema = z.infer<typeof SearchFreetextResponseSchema>

export const WebURLSchema = z.string().nullable().meta({ description: 'ignore (Viator only)' })

export type WebURLSchema = z.infer<typeof WebURLSchema>

export const SearchFreetextResponseAttractionSchema = z.intersection(
  SearchFreetextResponseSchema,
  z.object({
    data: z
      .object({
        attractionCity: z
          .number()
          .meta({ description: 'City in which this attraction is located' })
          .exactOptional(),
        attractionLatitude: z
          .number()
          .meta({ description: "Latitude of this attraction's location" })
          .exactOptional(),
        attractionLongitude: z
          .number()
          .meta({ description: "Longitude of this attraction's location" })
          .exactOptional(),
        attractionState: z
          .number()
          .meta({ description: 'State in which this attraction is located' })
          .exactOptional(),
        attractionStreetAddress: z
          .number()
          .meta({ description: 'Street address of this attraction' })
          .exactOptional(),
        descriptionIntro: z
          .string()
          .meta({ description: 'Description introduction text' })
          .exactOptional(),
        descriptionText: z
          .string()
          .meta({ description: 'Description of this attraction' })
          .exactOptional(),
        destinationId: z
          .int()
          .meta({
            description: 'Destination ID for the destination in which this attraction is located',
          })
          .exactOptional(),
        editorsPick: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        keywordCount: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        keywords: z
          .array(z.string().meta({ description: 'ignore (Viator only)' }))
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        overviewSummary: z
          .string()
          .meta({ description: 'HTML-formatted summary overview of this attraction' })
          .exactOptional(),
        pagePrimaryLanguage: z
          .string()
          .meta({ description: 'Language of the natural-language elements in this response' })
          .exactOptional(),
        pageTitle: z.string().meta({ description: 'Title of page' }).exactOptional(),
        pageUrlName: z
          .string()
          .meta({ description: 'URL path fragment for attraction' })
          .exactOptional(),
        panoramaCount: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        photoCount: z
          .int()
          .meta({ description: 'Number of photos available for this attraction' })
          .exactOptional(),
        primaryDestinationId: z
          .int()
          .meta({
            description:
              'Primary destination ID for the destination in which this attraction is located',
          })
          .exactOptional(),
        primaryDestinationName: z
          .string()
          .meta({
            description:
              'Primary destination ID for the destination in which this attraction is located',
          })
          .exactOptional(),
        primaryDestinationUrlName: z
          .string()
          .meta({ description: 'Name of primary destination for this attraction' })
          .exactOptional(),
        productCount: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        publishedDate: z
          .string()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        rating: z
          .number()
          .meta({ description: 'Numeric rating for this attraction' })
          .exactOptional(),
        reviewCount: z
          .int()
          .meta({ description: 'Number of reviews for this attraction' })
          .exactOptional(),
        seoId: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        seoType: z
          .string()
          .meta({ description: 'Type of result; i.e. `"ATTRACTION"`' })
          .exactOptional(),
        showPhotos: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        showReviews: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        sortOrder: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        tabTitle: z.string().meta({ description: 'Tab title for this attraction' }).exactOptional(),
        thumbnailHiResURL: z
          .string()
          .meta({ description: 'URL for high-resolution image for this attraction' })
          .exactOptional(),
        thumbnailURL: z
          .string()
          .meta({ description: 'URL for medium-resolution image for this attraction' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of this attraction' }).exactOptional(),
        userName: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        webURL: WebURLSchema.exactOptional(),
      })
      .meta({
        description: '**object** detailing **an attraction** that matches the search criteria',
      })
      .exactOptional(),
  }),
)

export type SearchFreetextResponseAttractionSchema = z.infer<
  typeof SearchFreetextResponseAttractionSchema
>

export const DestinationTypeSchema = z
  .enum(['CITY', 'COUNTRY', 'REGION'])
  .meta({
    description:
      '**destination type specifier**\n- `"COUNTRY"`: destination is a country\n- `"REGION"`: destination is a recognized region of a country, such as a state, island within a country, stretch of coastline, etc.\n- `"CITY"`: destination is a city\n',
  })

export type DestinationTypeSchema = z.infer<typeof DestinationTypeSchema>

export const IataCodeSchema = z
  .string()
  .nullable()
  .meta({
    description:
      "**IATA airport code** for the destination\n- a three-letter code defined by the International Air Transport Association (IATA) used to identify many airports around the world\n- the IATA code is also known as an 'IATA location identifier', 'IATA station code' or simply a 'location identifier'\n- the IATA code is &lt;u&gt;not available&lt;/u&gt; for destinations with a destination type of `'COUNTRY'` or `'REGION'`, as there could be more than one airport within a destination\n",
  })

export type IataCodeSchema = z.infer<typeof IataCodeSchema>

export const SearchFreetextResponseDestinationSchema = z.intersection(
  SearchFreetextResponseSchema,
  z.object({
    data: z
      .object({
        defaultCurrencyCode: z
          .string()
          .meta({ description: '**currency code** for the currency in which pricing is displayed' })
          .exactOptional(),
        destinationId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
          })
          .exactOptional(),
        destinationName: z
          .string()
          .meta({ description: '**natural-language name** of the destination' })
          .exactOptional(),
        destinationType: DestinationTypeSchema.exactOptional(),
        destinationUrlName: z
          .string()
          .meta({ description: 'ignore - (Viator only)' })
          .exactOptional(),
        iataCode: IataCodeSchema.exactOptional(),
        latitude: z
          .number()
          .meta({ description: "**latitude component** of the destination's geolocation" })
          .exactOptional(),
        longitude: z
          .number()
          .meta({ description: "**longitude component** of the destination's geolocation" })
          .exactOptional(),
        lookupId: z
          .string()
          .meta({
            description:
              "**hierarchy location specifier** for the destination that is a concatenation of all `parentId` and `destinationId` codes\n- e.g. `'8.77.673'` for Chicago\n- format: [top level `parentId`].[any additional `parentId`].[`destinationId`]\n",
          })
          .exactOptional(),
        parentId: z
          .int()
          .meta({
            description: "**unique numeric identifier** of the destination's parent destination",
          })
          .exactOptional(),
        selectable: z.boolean().meta({ description: 'ignore - (Viator only)' }).exactOptional(),
        sortOrder: z
          .int()
          .meta({ description: '**sort order** for this response' })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ description: '**time zone** of the destination' })
          .exactOptional(),
      })
      .meta({
        description: '**object** detailing **a destination** that matches the search criteria',
      })
      .exactOptional(),
  }),
)

export type SearchFreetextResponseDestinationSchema = z.infer<
  typeof SearchFreetextResponseDestinationSchema
>

export const BookingEngineIdSchema = z
  .enum(['FreesaleBE', 'UnconditionalBE', 'DeferredCRMBE', 'FreesaleOnRequestBE'])
  .meta({
    description:
      '**booking type specifier** for *this* product that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"FreesaleBE"` – *this* product will be confirmed immediately and the supplier will be sent a notification\n- `"UnconditionalBE"` - *this* product will be confirmed immediately and the supplier will not be notified\n- `"DeferredCRMBE"` - *this* product is an on-request product and will not be confirmed immediately. *this* product will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FreesaleOnRequestBE"` - *this* product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n\nIf a booking is made within the on-request period, *this* product will be an on-request product. Once the booking has been made, the `bookingEngineId` will change to either `"FreesaleOnRequestBE:OnRequest"` or `"FreesaleOnRequestBE:Freesold"` depending on the travel date and the on-request period                        \n',
  })

export type BookingEngineIdSchema = z.infer<typeof BookingEngineIdSchema>

export const MerchantNetPriceFromSchema = z
  .number()
  .meta({
    description:
      "Numeric 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee; i.e. the merchant net rate\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
  })

export type MerchantNetPriceFromSchema = z.infer<typeof MerchantNetPriceFromSchema>

export const MerchantNetPriceFromFormattedSchema = z
  .string()
  .meta({
    description:
      "Currency-formatted 'from' (lowest possible) price that Viator will invoice the merchant for the sale of this product, excluding the transaction fee (i.e. the merchant net rate)\n\nFor more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n",
  })

export type MerchantNetPriceFromFormattedSchema = z.infer<
  typeof MerchantNetPriceFromFormattedSchema
>

export const OnRequestPeriodSchema = z
  .int()
  .nullable()
  .meta({
    description:
      "**number** of hours before the travel date that *this* product will be 'on-request' for\n- this field will contain a value if the `bookingEngineId` is `'FreesaleOnRequestBE'`\n- an `onRequestPeriod` of 48 hours means that *this* product is freesale up until 48 hours before the travel date, and is on-request for 48 hours or less until the travel date\n- **note**: 'hours in advance' (the number of hours a product is available for booking before the travel date) may also affect this; however, this value is not available in the API\n",
  })

export type OnRequestPeriodSchema = z.infer<typeof OnRequestPeriodSchema>

export const OnSaleSchema = z.boolean().meta({ description: 'Ignore (Viator only)\n' })

export type OnSaleSchema = z.infer<typeof OnSaleSchema>

export const PriceSchema = z
  .number()
  .meta({
    description:
      "**suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter. This is the cheapest sell price, taking into consideration off-peak periods and discounts on larger groups.\n\n\n  - For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
  })

export type PriceSchema = z.infer<typeof PriceSchema>

export const PriceFormattedSchema = z
  .string()
  .meta({
    description:
      "**currency-formatted suggested sell ('from') price** for this product in the currency set in the `currencyCode` parameter\n\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
  })

export type PriceFormattedSchema = z.infer<typeof PriceFormattedSchema>

export const RatingSchema = z
  .number()
  .meta({
    description:
      '**average user rating** of *this* product\n\nusers rate products by assigning a star-rating from 1-5; this value shows the average of the star ratings provided by users;\n\nthe `ratingCounts` associative array in this response provides a breakdown of how many submissions for each star rating have been received\n',
  })

export type RatingSchema = z.infer<typeof RatingSchema>

export const ReviewCountSchema = z
  .int()
  .meta({
    description:
      '**number** of user reviews that have been submitted by users for *this* product\n\nIf your account has been configured to limit the number of reviews you can receive, this value will never be higher than that. Otherwise, this value will show the total number of reviews available for this product. If there are more than 24 reviews available, you will need to use the [/product/reviews](#operation/productReviews) service to retrieve the remainder of the reviews.\n',
  })

export type ReviewCountSchema = z.infer<typeof ReviewCountSchema>

export const RrpSchema = z
  .int()
  .meta({
    description:
      '**numeric original price** for this product if the product is on special / a discount has been applied. `0` if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
  })

export type RrpSchema = z.infer<typeof RrpSchema>

export const RrpFormattedSchema = z
  .string()
  .meta({
    description:
      '**currency-formatted original price** for this product if the product is on special / a discount has been applied. Empty string if there is no discount on this product. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.',
  })

export type RrpFormattedSchema = z.infer<typeof RrpFormattedSchema>

export const SavingAmountSchema = z.string().meta({ description: 'Ignore (Viator only)\n' })

export type SavingAmountSchema = z.infer<typeof SavingAmountSchema>

export const SavingAmountFormatedSchema = z.string().meta({ description: 'Ignore (Viator only)\n' })

export type SavingAmountFormatedSchema = z.infer<typeof SavingAmountFormatedSchema>

export const SpecialOfferAvailableSchema = z
  .boolean()
  .meta({
    description:
      "**indicator**: `true` if a special offer is available for *this* product. If `true` the `specialOffer` field will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'. See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.",
  })

export type SpecialOfferAvailableSchema = z.infer<typeof SpecialOfferAvailableSchema>

export const TranslationLevelSchema = z
  .union([z.literal(0), z.literal(80), z.literal(100)])
  .meta({
    description:
      '**numeric indicator** of the language translation level for *this* product that is one of:\n- `0`: no translation (English only)\n- `80`: full machine translation\n- `100`: full human translation\n\nSee: [Working with human and machine translations](#section/Appendices/Working-with-human-and-machine-translations) for more information\n',
  })

export type TranslationLevelSchema = z.infer<typeof TranslationLevelSchema>

export const SearchFreetextResponseProductSchema = z.intersection(
  SearchFreetextResponseSchema,
  z.object({
    data: z
      .object({
        admission: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        attractionLatitude: z
          .string()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        attractionLongitude: z
          .string()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        available: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        bookingEngineId: BookingEngineIdSchema.exactOptional(),
        catIds: z
          .array(z.int())
          .meta({
            description:
              '**list** of unique numeric product category identifiers \n- `categoryId` is available for the destination from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
          })
          .exactOptional(),
        code: z
          .string()
          .meta({ description: '**unique alphanumeric identifier** of *this* product' })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({ description: "**currency** in which *this* product's pricing is displayed" })
          .exactOptional(),
        duration: z
          .string()
          .meta({ description: '**natural-language duration** of *this* product' })
          .exactOptional(),
        essential: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        merchantCancellable: z
          .boolean()
          .meta({
            description:
              'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
          })
          .exactOptional(),
        merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
        merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema.exactOptional(),
        onRequestPeriod: OnRequestPeriodSchema.exactOptional(),
        onSale: OnSaleSchema.exactOptional(),
        panoramaCount: z
          .int()
          .meta({ description: '**number** of panoramic images available for *this* product' })
          .exactOptional(),
        pas: z
          .object({})
          .meta({
            description:
              '**object** detailing product availability\n- `pas` stands for Product Availability Schema\n',
          })
          .exactOptional(),
        photoCount: z
          .int()
          .meta({ description: '**number** of user photos published for *this* product' })
          .exactOptional(),
        price: PriceSchema.exactOptional(),
        priceFormatted: PriceFormattedSchema.exactOptional(),
        primaryDestinationId: z
          .int()
          .meta({
            description: "**unique numeric identifier** of *this* product's primary destination",
          })
          .exactOptional(),
        primaryDestinationName: z
          .string()
          .meta({
            description: "**natural-language name** of *this* product's primary destination",
          })
          .exactOptional(),
        primaryDestinationUrlName: z
          .string()
          .meta({ description: "**URL-formatted name** of *this* product's primary destination" })
          .exactOptional(),
        primaryGroupId: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        productURLName: z
          .string()
          .meta({ description: '**URL-formatted name** of *this* product' })
          .exactOptional(),
        publishedDate: z
          .string()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        rating: RatingSchema.exactOptional(),
        reviewCount: ReviewCountSchema.exactOptional(),
        rrp: RrpSchema.exactOptional(),
        rrpformatted: RrpFormattedSchema.exactOptional(),
        savingAmount: SavingAmountSchema.exactOptional(),
        savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
        shortDescription: z
          .string()
          .meta({ description: '**natural-language description** (shortened) of *this* product' })
          .exactOptional(),
        shortTitle: z
          .string()
          .meta({ description: '**natural-language title** (shortened) of *this* product' })
          .exactOptional(),
        sortOrder: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        specialOfferAvailable: SpecialOfferAvailableSchema.exactOptional(),
        specialReservation: z
          .boolean()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        specialReservationDetails: z
          .string()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        sslSupported: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        subCatIds: z
          .array(z.int())
          .meta({
            description:
              '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from [/taxonomy/categories](#operation/taxonomyCategories) service"\n',
          })
          .exactOptional(),
        supplierCode: z
          .string()
          .meta({ description: "**unique identifier** of *this* product's supplier" })
          .exactOptional(),
        supplierName: z
          .string()
          .meta({ description: "**natural-language name** of *this* product's supplier" })
          .exactOptional(),
        thumbnailHiResURL: z
          .string()
          .meta({ description: '**high-resolution thumbnail image URL** for *this* product' })
          .exactOptional(),
        thumbnailURL: z
          .string()
          .meta({ description: "**URL** of *this* product's thumbnail image" })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: '**natural-language title** of *this* product' })
          .exactOptional(),
        translationLevel: TranslationLevelSchema.exactOptional(),
        uniqueShortDescription: z
          .string()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        videoCount: z
          .int()
          .meta({ description: 'ignore (Viator only) – videos are not available to partners' })
          .exactOptional(),
        webURL: WebURLSchema.exactOptional(),
      })
      .meta({ description: '**object** detailing a **product** that matches the search criteria' })
      .exactOptional(),
  }),
)

export type SearchFreetextResponseProductSchema = z.infer<
  typeof SearchFreetextResponseProductSchema
>

export const SearchFreetextResponseRecommendationSchema = z.intersection(
  SearchFreetextResponseSchema,
  z.object({
    data: z
      .object({
        attractionCity: z
          .string()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        attractionLatitude: z
          .number()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        attractionLongitude: z
          .number()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        attractionState: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        attractionStreetAddress: z
          .string()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        descriptionIntro: z
          .string()
          .meta({ description: 'Introductory text for this recommendation' })
          .exactOptional(),
        descriptionText: z
          .string()
          .meta({ description: 'Text for this recommendation' })
          .exactOptional(),
        destinationId: z
          .int()
          .meta({ description: 'Destination Id for the destination of this recommendation' })
          .exactOptional(),
        editorsPick: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        keywordCount: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        keywords: z
          .array(z.string().meta({ description: 'ignore (Viator only)' }))
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        overviewSummary: z
          .string()
          .meta({ description: 'HTML-formatted overview of recommendation' })
          .exactOptional(),
        pagePrimaryLanguage: z
          .string()
          .meta({ description: 'language for the natural-language text in this response' })
          .exactOptional(),
        pageTitle: z.string().meta({ description: 'Title of this page' }).exactOptional(),
        pageUrlName: z
          .string()
          .meta({ description: 'URL path fragment for this recommendation' })
          .exactOptional(),
        panoramaCount: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        photoCount: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        primaryDestinationId: z
          .int()
          .meta({
            description: 'Destination Id for the primary destination of this recommendation',
          })
          .exactOptional(),
        primaryDestinationName: z
          .string()
          .meta({ description: 'Name of primary destination for this recommendation' })
          .exactOptional(),
        primaryDestinationUrlName: z
          .string()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        productCount: z
          .int()
          .meta({ description: 'Number of products that this recommendation refers to' })
          .exactOptional(),
        publishedDate: z
          .string()
          .nullable()
          .meta({ description: 'ignore (Viator only)' })
          .exactOptional(),
        rating: z
          .number()
          .meta({ description: 'Numeric average rating for this recommendation' })
          .exactOptional(),
        reviewCount: z
          .int()
          .meta({ description: 'number of reviews for this recommendation' })
          .exactOptional(),
        seoId: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        seoType: z
          .string()
          .meta({ description: 'Type of response; i.e. `"RECOMMENDATION"`' })
          .exactOptional(),
        showPhotos: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        showReviews: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        sortOrder: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        tabTitle: z
          .string()
          .meta({ description: 'Tab-title for this recommendation' })
          .exactOptional(),
        thumbnailHiResURL: z
          .string()
          .meta({ description: 'URL for the high-resolution image for this recommendation' })
          .exactOptional(),
        thumbnailURL: z
          .string()
          .meta({ description: 'URL for medium-resolution image for this recommendation' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of this recommendation' }).exactOptional(),
        userName: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
        webURL: WebURLSchema.exactOptional(),
      })
      .meta({
        description: '**object** detailing a **recommendation** that matches the search criteria',
      })
      .exactOptional(),
  }),
)

export type SearchFreetextResponseRecommendationSchema = z.infer<
  typeof SearchFreetextResponseRecommendationSchema
>

export const AgeBandIdSchema = z
  .int()
  .meta({
    description:
      '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
  })

export type AgeBandIdSchema = z.infer<typeof AgeBandIdSchema>

export const BandIdSchema = z
  .int()
  .meta({
    description:
      '**unique numeric identifier** for the age band\n- See: [Working with age bands](#section/Appendices/Working-with-age-bands)\n',
  })

export type BandIdSchema = z.infer<typeof BandIdSchema>

export const BasicErrorModelSchema = z.object({
  dateStamp: z
    .string()
    .nullable()
    .meta({ description: '**timestamp** of *this* response' })
    .exactOptional(),
  errorCodes: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '**array** of error codes pertaining to *this* error\n- See: [Viator API error codes](#section/Appendices/Viator-API-error-codes) for a list of possible error codes\n',
      examples: [[]],
    })
    .exactOptional(),
  errorMessage: z
    .array(z.any())
    .nullable()
    .meta({ description: '**array** of error message strings' })
    .exactOptional(),
  errorMessageText: z
    .string()
    .nullable()
    .meta({ description: '**array** of error message strings in plain text' })
    .exactOptional(),
  errorName: z
    .string()
    .nullable()
    .meta({ description: '**name** of *this* type of error' })
    .exactOptional(),
  errorReference: z
    .string()
    .nullable()
    .meta({ description: '**reference number** of *this* error' })
    .exactOptional(),
  errorType: z
    .string()
    .nullable()
    .meta({ description: '**code** specifying the type of error' })
    .exactOptional(),
  extraInfo: z.object({}).nullable().meta({ description: 'ignore (Viator only)' }).exactOptional(),
  extraObject: z
    .object({})
    .nullable()
    .meta({ description: 'ignore (Viator only)' })
    .exactOptional(),
  success: z
    .boolean()
    .nullable()
    .meta({
      description:
        "**boolean indicator** of *this* request's outcome\n- `true`: the request was successful with no errors\n- `false`: an error was encountered\n",
    })
    .exactOptional(),
  totalCount: z
    .int()
    .nullable()
    .meta({ description: '**number** of results available for *this* service\n' })
    .exactOptional(),
  vmid: z
    .string()
    .nullable()
    .meta({ description: '**unique numeric id** of the server that processed *this* request' })
    .exactOptional(),
})

export type BasicErrorModelSchema = z.infer<typeof BasicErrorModelSchema>

export const BookingEngineIdResponseSchema = z
  .enum(['UF', 'OR', 'FO'])
  .meta({
    description:
      '[booking type indicator](#section/Key-concepts/Booking-concepts) that indicates whether the booking will be `CONFIRMED` immediately or if it will remain `PENDING` even after the booking has been made\n\n*one of* the following:\n- `"UF"` (FreesaleBE and UnconditionalBE) – this booking will be confirmed immediately\n- `"OR"` (DeferredCRMBE) – the booked product is an on-request product, will not be confirmed immediately and will have a `PENDING` status after it is booked, to be confirmed by the supplier within the time specified in the `hoursConfirmed` field available in the booking response and post-booking services\n- `"FO"` (FreesaleOnRequestBE) – the booked product is freesale up until a certain number of days before the travel date, referred to as the *on-request period*.\n',
  })

export type BookingEngineIdResponseSchema = z.infer<typeof BookingEngineIdResponseSchema>

export const BookingStatusItemSchema = z
  .object({
    amended: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* item's booking has been amended" })
      .exactOptional(),
    cancelled: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* item's booking has been cancelled" })
      .exactOptional(),
    confirmed: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* item's booking is confirmed" })
      .exactOptional(),
    failed: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* item's booking has failed" })
      .exactOptional(),
    level: z
      .enum(['ITEM', 'ITINERARY'])
      .meta({ description: "**level** of *this* item's booking status" })
      .exactOptional(),
    pending: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* item's booking is pending" })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: "**numeric identifier** of *this* item's booking status" })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          "**natural-language description** of *this* item's booking status; e.g., 'Waiting to be booked'",
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          "**specifier** of *this* item's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
      })
      .exactOptional(),
  })
  .meta({ description: '**object** containing item booking status information' })

export type BookingStatusItemSchema = z.infer<typeof BookingStatusItemSchema>

export const BookingStatusItinerarySchema = z
  .object({
    amended: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* itinerary's booking has been amended" })
      .exactOptional(),
    cancelled: z
      .boolean()
      .meta({
        description: "**indicator**: `true` if *this* itinerary's booking has been cancelled",
      })
      .exactOptional(),
    confirmed: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* itinerary's booking is confirmed" })
      .exactOptional(),
    failed: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* itinerary's booking has failed" })
      .exactOptional(),
    level: z
      .enum(['ITEM', 'ITINERARY'])
      .meta({ description: "**level** of *this* itinerary's booking status" })
      .exactOptional(),
    pending: z
      .boolean()
      .meta({ description: "**indicator**: `true` if *this* itinerary's booking is pending" })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: "**numeric identifier** of *this* itinerary's booking status" })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: "**natural-language description** of *this* itinerary's booking status",
      })
      .exactOptional(),
    type: z
      .enum(['WAITING', 'CONFIRMED', 'PENDING', 'FAILED', 'CANCELLED', 'AMENDED', 'PENDING_AMEND'])
      .meta({
        description:
          "**specifier** of *this* itinerary's booking status\n* See: [bookingStatus fields and meanings](#section/Appendices/bookingStatus-field-values-and-meanings)\n",
      })
      .exactOptional(),
  })
  .meta({ description: '**object** containing itinerary booking status information' })

export type BookingStatusItinerarySchema = z.infer<typeof BookingStatusItinerarySchema>

export const CurrencyCodeSchema = z
  .string()
  .meta({
    description:
      'Three-letter code indicating the currency in which `itemPrice` and `refundAmount` are displayed',
    examples: ['USD'],
  })

export type CurrencyCodeSchema = z.infer<typeof CurrencyCodeSchema>

export const PhotoObjectSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '**HTML-formatted caption** for *this* photograph\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
      })
      .exactOptional(),
    editorsPick: z
      .boolean()
      .meta({
        description:
          "**indicator**: `true` if *this* photograph has been tagged as an *editor's pick*; i.e., can be given preference for display",
      })
      .exactOptional(),
    ownerAvatarURL: z
      .string()
      .nullable()
      .meta({
        description: '**URL** for the avatar image of the user that submitted *this* photograph',
      })
      .exactOptional(),
    ownerCountry: z
      .string()
      .nullable()
      .meta({ description: '**country** in which the owner of *this* photograph is located' })
      .exactOptional(),
    ownerId: z
      .int()
      .meta({ description: '**unique numeric identifier** of the user that owns the photograph' })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({
        description: "**handle** of the user that submitted *this* photograph; e.g., 'Husker1k'",
      })
      .exactOptional(),
    photoHiResURL: z
      .string()
      .meta({ description: '**URL** of the high-resolution version of *this* photograph' })
      .exactOptional(),
    photoId: z
      .int()
      .meta({ description: '**unique numeric identifier** of *this* photograph' })
      .exactOptional(),
    photoMediumResURL: z
      .string()
      .meta({ description: '**URL** of the medium-resolution version of *this* photograph' })
      .exactOptional(),
    photoURL: z
      .string()
      .meta({ description: '**URL** for the standard-resolution version of *this* photograph' })
      .exactOptional(),
    productCode: z
      .string()
      .meta({ description: '**product code** for the product that *this* photograph is of' })
      .exactOptional(),
    productTitle: z
      .string()
      .meta({
        description:
          "**natural-language title** of the product associated with *this* photograph; e.g., 'Sydney and Bondi Hop-on Hop-off Tour'",
      })
      .exactOptional(),
    productUrlName: z
      .string()
      .meta({
        description:
          '**URL-formatted title** of the product associated with *this* photograph; e.g., `Sydney-and-Bondi-Hop-on-Hop-off-Tour`',
      })
      .exactOptional(),
    sortOrder: z
      .int()
      .meta({ description: '**sort order** for *this* photograph; e.g., `3`' })
      .exactOptional(),
    sslSupported: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
    thumbnailURL: z
      .string()
      .meta({ description: "**URL** of *this* product's thumbnail image" })
      .exactOptional(),
    timeUploaded: z
      .string()
      .meta({ description: '**date** on which *this* photograph was submitted' })
      .exactOptional(),
    title: z.string().meta({ description: '**title** of *this* photograph' }).exactOptional(),
  })
  .meta({ description: '**object** detailing a single photo from a user' })

export type PhotoObjectSchema = z.infer<typeof PhotoObjectSchema>

export const RatingCountsSchema = z
  .object({
    '1': z
      .number()
      .meta({ description: 'Number of reviews with a one star rating' })
      .exactOptional(),
    '2': z
      .number()
      .meta({ description: 'Number of reviews with a two star rating' })
      .exactOptional(),
    '3': z
      .number()
      .meta({ description: 'Number of reviews with a three star rating' })
      .exactOptional(),
    '4': z
      .number()
      .meta({ description: 'Number of reviews with a four star rating' })
      .exactOptional(),
    '5': z
      .number()
      .meta({ description: 'Number of reviews with a five star rating' })
      .exactOptional(),
  })
  .meta({
    description:
      '**dictionary** of rating (stars) to number of reviews with each rating for *this* product"\n\nusers rate products by assigning a star-rating from 1-5; these values show the total number of reviews for each of the star ratings (up to a maximum given in the `reviewCount` field in this response)\n\n- **note**: see response sample for structure\n',
  })

export type RatingCountsSchema = z.infer<typeof RatingCountsSchema>

export const ReviewObjectSchema = z
  .object({
    ownerAvatarURL: z
      .string()
      .nullable()
      .meta({ description: "**URL** of the reviewer's avatar image" })
      .exactOptional(),
    ownerCountry: z
      .string()
      .nullable()
      .meta({ description: '**country** in which the reviewer is located' })
      .exactOptional(),
    ownerId: z
      .int()
      .meta({
        description: '**unique numeric identifier** of the user that submitted *this* review',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({ description: '**name** of the user that submitted *this* review' })
      .exactOptional(),
    productCode: z
      .string()
      .meta({
        description:
          '**product code** of the product that *this* review is about; e.g., `5010SYDNEY`',
      })
      .exactOptional(),
    productTitle: z
      .string()
      .meta({ description: '**title** of the product that *this* review is about' })
      .exactOptional(),
    productUrlName: z
      .string()
      .meta({ description: '**URL-formatted title** of the product that *this* review is about' })
      .exactOptional(),
    publishedDate: z
      .string()
      .meta({ description: '**date** that *this* review was published' })
      .exactOptional(),
    rating: z.int().meta({ description: '**rating** given by the reviewer' }).exactOptional(),
    review: z
      .string()
      .meta({
        description:
          '**HTML-formatted content** of the review\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
      })
      .exactOptional(),
    reviewId: z
      .int()
      .meta({ description: '**unique numeric identifier** of *this* review' })
      .exactOptional(),
    sortOrder: z.int().meta({ description: '**sort order** for *this* review' }).exactOptional(),
    sslSupported: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
    submissionDate: z
      .string()
      .meta({ description: '**date** that *this* review was submitted' })
      .exactOptional(),
    viatorFeedback: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
    viatorNotes: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
  })
  .meta({ description: '**object** containing a single user review' })

export type ReviewObjectSchema = z.infer<typeof ReviewObjectSchema>

export const ReviewsSchema = z
  .array(ReviewObjectSchema)
  .meta({
    description:
      '**array** of user review objects\n\nThe number of reviews returned here will either be the number of reviews you are entitled to according to your account configuration; or, if you are not limited in the number of reviews you can receive, will be a maxiumum of 24 reviews. If the value of `reviewCount` in this response exceeds 24, you can use the [/product/reviews](#operation/productReviews) endpoint to retrieve the remainder of the reviews.\n',
  })

export type ReviewsSchema = z.infer<typeof ReviewsSchema>

export const SortOrderSchema = z
  .enum([
    'TOP_SELLERS',
    'REVIEW_AVG_RATING_A',
    'REVIEW_AVG_RATING_D',
    'PRICE_FROM_A',
    'PRICE_FROM_D',
  ])
  .meta({
    description:
      "**sort order** in which to return the results that is *one of*:\n\n  - `'TOP_SELLERS'`: the top sellers\n  - `'REVIEW_AVG_RATING_A'`: ascending by average traveler rating (low -&gt; high)\n  - `'REVIEW_AVG_RATING_D'`: descending by average traveler rating (high -&gt; low)\n  - `'PRICE_FROM_A'`: ascending by price (low -&gt; high)\n  - `'PRICE_FROM_D'`: descending by price (high -&gt; low)\n",
  })

export type SortOrderSchema = z.infer<typeof SortOrderSchema>

export const SpecialOfferSchema = z
  .string()
  .meta({
    description:
      '**natural-language description** of any special offers available for *this* product when `specialOfferAvailable` is `true`.\n- empty string if there are no specials available\n- See [Special offers and on-sale pricing](#section/Key-concepts/Special-offers-and-on-sale-pricing) for more information.\n',
  })

export type SpecialOfferSchema = z.infer<typeof SpecialOfferSchema>

export const TopXSchema = z
  .string()
  .meta({
    description:
      "**start and end rows** to return in the format {start}-{end}\n- e.g. `'1-10'`, `'11-20'`\n\n**Note**: \n- the maximum number of rows per request is 100; therefore, `'100-400'` will return the same as `'100-200'`\n- if `topX` is not specified, the default is `'1-100'`\n",
  })

export type TopXSchema = z.infer<typeof TopXSchema>
