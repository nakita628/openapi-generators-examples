import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AgeBandIdSchema,
  BandIdSchema,
  BasicErrorModelSchema,
  BookingEngineIdResponseSchema,
  BookingEngineIdSchema,
  BookingStatusItemSchema,
  BookingStatusItinerarySchema,
  CancelBookingQuoteResponseSchema,
  CancelBookingResponseSchema,
  CancellationReasonsResponseSchema,
  CurrencyCodeSchema,
  DestinationTypeSchema,
  IataCodeSchema,
  MerchantNetPriceFromFormattedSchema,
  MerchantNetPriceFromSchema,
  OnRequestPeriodSchema,
  OnSaleSchema,
  PhotoObjectSchema,
  PriceFormattedSchema,
  PriceSchema,
  RatingCountsSchema,
  RatingSchema,
  ReviewCountSchema,
  ReviewObjectSchema,
  ReviewsSchema,
  RrpFormattedSchema,
  RrpSchema,
  SavingAmountFormatedSchema,
  SavingAmountSchema,
  SearchFreetextResponseSchema,
  SortOrderSchema,
  SpecialOfferAvailableSchema,
  SpecialOfferSchema,
  TopXSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from './components'

export const contract = {
  postAvailableProducts: oc
    .route({
      method: 'POST',
      path: '/available/products',
      tags: ['Product services'],
      summary: '/available/products',
      description:
        'Find products that are available\n\n This endpoint returns available products filtered by product code, date range or number of adult travelers\n\n\n - **Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n \n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        currencyCode: z
          .string()
          .meta({
            description: "**currency** in which to display product pricing\n- default: `'USD'`\n",
          })
          .exactOptional(),
        endDate: z
          .string()
          .meta({
            description: '**end date** of the date range to search within (must be in the future)',
          })
          .exactOptional(),
        numAdults: z
          .int()
          .meta({
            description: '**number of adult travelers** who wish to participate\n- default: `1`\n',
          })
          .exactOptional(),
        productCodes: z
          .array(z.string())
          .meta({
            description:
              '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
            examples: [['5010SYDNEY', '2280SUN', '9169P50']],
          })
          .exactOptional(),
        startDate: z
          .string()
          .meta({
            description:
              '**start date** of the date range to search within (must be in the future)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                admission: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
                available: z
                  .boolean()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                bookingEngineId: BookingEngineIdSchema.exactOptional(),
                catIds: z
                  .array(z.int())
                  .meta({
                    description:
                      '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                  })
                  .exactOptional(),
                code: z
                  .string()
                  .meta({ description: '**unique alphanumeric identifier** of *this* product' })
                  .exactOptional(),
                currencyCode: CurrencyCodeSchema.exactOptional(),
                duration: z
                  .string()
                  .meta({
                    description: "**natural-language description** of *this* product's duration",
                  })
                  .exactOptional(),
                essential: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
                merchantCancellable: z
                  .boolean()
                  .meta({
                    description:
                      'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                  })
                  .exactOptional(),
                merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
                merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema.exactOptional(),
                onRequestPeriod: OnRequestPeriodSchema.exactOptional(),
                onSale: OnSaleSchema.exactOptional(),
                panoramaCount: z
                  .int()
                  .meta({
                    description: '**number** of panoramic images available for *this* product',
                  })
                  .exactOptional(),
                pas: z
                  .object({
                    incompleteQuote: z
                      .boolean()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    productCode: z
                      .string()
                      .meta({ description: '**unique alphanumeric identifier** of *this* product' })
                      .exactOptional(),
                    removedChildAges: z
                      .array(z.string())
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    tourGrades: z
                      .record(
                        z.string(),
                        z.object({
                          availDates: z
                            .array(
                              z.object({
                                dateList: z
                                  .string()
                                  .meta({
                                    description:
                                      '**list of dates** on which *this* tour grade is available formatted according to the example',
                                  })
                                  .exactOptional(),
                                priceFrom: z
                                  .string()
                                  .meta({
                                    description:
                                      '**lowest sale price** for *this* tour grade formatted according to the example',
                                  })
                                  .exactOptional(),
                                priceQuote: z
                                  .object({
                                    generalRetailPrice: z
                                      .string()
                                      .meta({
                                        description:
                                          '**general retail price** of *this* tour grade formatted according to the example',
                                      })
                                      .exactOptional(),
                                    merchantNetPrice: z
                                      .string()
                                      .meta({ description: 'ignore (Viator only)' })
                                      .exactOptional(),
                                    retailPrice: z
                                      .string()
                                      .meta({
                                        description:
                                          '**retail price** of *this* tour grade formatted according to the example',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: '**pricing object** for *this* tour grade' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                '**array of objects** with availability and pricing information for *this* tour grade',
                            })
                            .exactOptional(),
                          bookingEngine: z
                            .string()
                            .meta({
                              description: '**booking modality specifier** for *this* tour grade',
                            })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({
                              description: '**natural-language description** of *this* tour grade',
                            })
                            .exactOptional(),
                          languageServices: z
                            .record(z.string(), z.array(z.any()))
                            .meta({
                              description:
                                '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                            })
                            .exactOptional(),
                          sapi: z
                            .boolean()
                            .meta({ description: 'ignore (Viator only)' })
                            .exactOptional(),
                          title: z
                            .string()
                            .meta({
                              description: '**natural-language title** of *this* tour grade',
                            })
                            .exactOptional(),
                          tourGradeCode: z
                            .string()
                            .meta({
                              description: '**alphanumeric identifier** for *this* tour grade',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                      })
                      .exactOptional(),
                    travellerMix: z
                      .string()
                      .meta({
                        description:
                          '**alphanumeric code** indicating the combination of adults and children being enquired about',
                      })
                      .exactOptional(),
                  })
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
                    description:
                      "**unique numeric identifier** of *this* product's primary destination",
                  })
                  .exactOptional(),
                primaryDestinationName: z
                  .string()
                  .meta({
                    description:
                      "**natural-language name** of *this* product's primary destination",
                  })
                  .exactOptional(),
                primaryDestinationUrlName: z
                  .string()
                  .meta({
                    description: "**URL-formatted name** of *this* product's primary destination",
                  })
                  .exactOptional(),
                primaryGroupId: z
                  .string()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                productUrlName: z
                  .string()
                  .meta({ description: '**URL-formatted name** of *this* product' })
                  .exactOptional(),
                rating: RatingSchema.exactOptional(),
                reviewCount: ReviewCountSchema.exactOptional(),
                rrp: RrpSchema.exactOptional(),
                rrpFormatted: RrpFormattedSchema.exactOptional(),
                savingAmount: SavingAmountSchema.exactOptional(),
                savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                shortDescription: z
                  .string()
                  .meta({
                    description: '**natural-language description** (short) of *this* product',
                  })
                  .exactOptional(),
                shortTitle: z
                  .string()
                  .meta({ description: '**natural-language title (shortened)** of *this* product' })
                  .exactOptional(),
                sortOrder: z
                  .int()
                  .meta({ description: '**sort order** of this result object' })
                  .exactOptional(),
                specialOfferAvailable: SpecialOfferAvailableSchema.exactOptional(),
                specialReservation: z
                  .boolean()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                specialReservationDetails: z
                  .string()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                sslSupported: z
                  .boolean()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                subCatIds: z
                  .array(z.int())
                  .meta({
                    description:
                      '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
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
                  .meta({
                    description: "**URL** of *this* product's high resolution thumbnail image",
                  })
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
                  .meta({ description: '**natural-language description** of *this* product' })
                  .exactOptional(),
                videoCount: z
                  .int()
                  .meta({
                    description: 'ignore (Viator only) – videos are not available to partners\n',
                  })
                  .exactOptional(),
                webURL: WebURLSchema.exactOptional(),
              }),
            )
            .meta({ description: '**array** of product objects' })
            .exactOptional(),
        }),
      ),
    ),
  postBookingAvailability: oc
    .route({
      method: 'POST',
      path: '/booking/availability',
      tags: ['Booking services'],
      summary: '/booking/availability',
      description:
        'Get the tour-grade with the lowest price that is available for a product on each day of the specified month\n\nThis service:\n- returns \n- useful when displaying a calendar of available tours\n- For more information, see: [Availability services](#section/Key-concepts/Availability-services)\n- **Notes:** \n  - [/booking/availability/dates](#operation/bookingAvailabilityDates) provides all availability in one call and is more suitable for calendars, etc.\n\n  - Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ageBands: z
          .array(
            z.object({
              bandId: AgeBandIdSchema.exactOptional(),
              count: z
                .int()
                .meta({ description: '**number of people** in *this* age band' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '**array of objects** specifying the age bands by which to to filter search results',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** for the currency in which to display tour grade pricing information',
          })
          .exactOptional(),
        month: z
          .string()
          .meta({
            description:
              '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
          })
          .exactOptional(),
        productCode: z
          .string()
          .meta({
            description:
              '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
          })
          .exactOptional(),
        year: z
          .string()
          .meta({
            description:
              '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              availability: z
                .array(
                  z.object({
                    available: z
                      .boolean()
                      .meta({
                        description:
                          '**indicator** - `true` if *this* tour grade is available to book',
                      })
                      .exactOptional(),
                    bookingDate: z
                      .string()
                      .meta({
                        description:
                          '**date** on which *this* tour grade is available to be booked',
                      })
                      .exactOptional(),
                    currencyCode: z
                      .string()
                      .meta({
                        description:
                          '**currency code** of the currency in which product pricing is displayed',
                      })
                      .exactOptional(),
                    gradeCode: z
                      .string()
                      .meta({ description: '**alphanumeric identifier** for *this* tour grade' })
                      .exactOptional(),
                    merchantNetPrice: z
                      .number()
                      .meta({
                        description:
                          '**numeric merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    merchantNetPriceFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    retailPrice: z
                      .number()
                      .meta({
                        description:
                          '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    retailPriceFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    sortOrder: z
                      .int()
                      .meta({
                        description: '**sort order** of this tour grade availability object',
                      })
                      .exactOptional(),
                    unavailableReason: z
                      .string()
                      .meta({
                        description:
                          '**natural-language explanation** as to why *this* tour grade is not available to be booked',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: '**array** of tour grade availability objects' })
                .exactOptional(),
              firstAvailableDate: z
                .string()
                .meta({
                  description: '**first available date** (in plain text format) for the tour grade',
                })
                .exactOptional(),
              lastAvailableDate: z
                .string()
                .meta({ description: '**last available date** for the tour grade' })
                .exactOptional(),
              productCode: z
                .string()
                .meta({
                  description:
                    '**unique alphanumeric identifer** of the product that was specified in the request',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '**object** detailing available tourgrades for the specified age bands and date range for this product',
            })
            .exactOptional(),
        }),
      ),
    ),
  getBookingAvailabilityDates: oc
    .route({
      method: 'GET',
      path: '/booking/availability/dates',
      tags: ['Booking services'],
      summary: '/booking/availability/dates',
      description:
        "Get dates on which a product is available\n\nThis service:\n- retrieves all available dates for a product, excluding days it does not operate and blocked-out dates\n- returns a multi-dimensional array of year-month -&gt; days that have any availabile tour grade or traveler mix\n- useful to present the user with a list of dates for selection on which *this* product is available for booking\n- **Notes**: \n\n  - The user's desired traveler mix may not be eligible for booking; these details can be displayed when you retrieve its list of tour grades\n  - Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n",
      successDescription: 'Success',
    })
    .input(z.object({ productCode: z.string().exactOptional() }))
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .record(z.string(), z.array(z.string()))
            .meta({
              description:
                "**dictionary** of month identifiers (e.g., `'2018-12'`) to an array of days-of-the-month (text) specifying which days of the specified month *this* product is available to be booked\"\n- **Note**: see response sample for object structure\n",
            })
            .exactOptional(),
        }),
      ),
    ),
  postBookingAvailabilityTourgrades: oc
    .route({
      method: 'POST',
      path: '/booking/availability/tourgrades',
      tags: ['Booking services'],
      summary: '/booking/availability/tourgrades',
      description:
        'Get the tour grades of a product that are currently available\n\nThis service reports:\n- all tour grades for the specified product, on the specified day, that are available for the specified age bands\n- the pricing breakdown and the total depending on the travel date and traveler mix\n\n**Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ageBands: z
          .array(
            z.object({
              bandId: BandIdSchema.exactOptional(),
              count: z
                .int()
                .meta({
                  description: '**numeric count** of number of travelers in *this* age band',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: '**array** of ageBand objects' })
          .exactOptional(),
        bookingDate: z
          .string()
          .meta({
            description:
              '**date** to enquire about available tour grades for *this* product (must be in the future)',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** for the currency in which to display pricing information',
          })
          .exactOptional(),
        productCode: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                ageBands: z
                  .array(z.any())
                  .meta({
                    description:
                      '**array** of age band objects describing the age bands and respective passenger counts allowed to book *this* tour grade; `null` if `ageBandsRequired` is filled and `available` is `false`',
                  })
                  .exactOptional(),
                ageBandsRequired: z
                  .array(
                    z.array(
                      z.object({
                        bandId: BandIdSchema.exactOptional(),
                        maximumCountRequired: z
                          .int()
                          .meta({
                            description:
                              '**maximum number** of passengers from *this* age band allowable for *this* tour grade',
                          })
                          .exactOptional(),
                        minimumCountRequired: z
                          .int()
                          .meta({
                            description:
                              '**minimum number** of passengers from *this* age band required for *this* tour grade',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({
                    description:
                      '**array of arrays** of age band objects describing the traveler mixes eligible to book *this* tour grade; `null` if `ageBands` is filled and `available` is `true`\n- **note**: multiple objects; structure will depend on available tour grades – see response sample for an example, but the exact result you receive will differ\n',
                  })
                  .exactOptional(),
                available: z
                  .boolean()
                  .meta({
                    description:
                      '**indicator** - `true` if this tour grade is available to be booked according to the traveler mix specified',
                  })
                  .exactOptional(),
                bookingDate: z
                  .string()
                  .meta({ description: '**date** on which *this* tour grade operates' })
                  .exactOptional(),
                currencyCode: z
                  .string()
                  .meta({
                    description:
                      "**currency code for the specified currency** (will be `'ERROR'` if `available` is `false`)",
                  })
                  .exactOptional(),
                defaultLanguageCode: z
                  .string()
                  .meta({
                    description: '**language code for standard langauge** for *this* product',
                  })
                  .exactOptional(),
                gradeCode: z
                  .string()
                  .meta({ description: '**alphanumeric identifier** of *this* tour grade' })
                  .exactOptional(),
                gradeDepartureTime: z
                  .string()
                  .meta({ description: '**time** of *this* product' })
                  .exactOptional(),
                gradeDescription: z
                  .string()
                  .meta({ description: '**natural-language description** of the tour grade' })
                  .exactOptional(),
                gradeTitle: z
                  .string()
                  .meta({ description: '**natural-language title** of the tour grade' })
                  .exactOptional(),
                langServices: z
                  .object({})
                  .meta({
                    description:
                      '**object** detailing language services available for *this* product** (will be `null` if `available` is `false`)',
                  })
                  .exactOptional(),
                merchantNetPrice: z
                  .number()
                  .meta({
                    description:
                      '**numeric merchant net rate** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  })
                  .exactOptional(),
                merchantNetPriceFormatted: z
                  .string()
                  .meta({
                    description:
                      '**currency-formatted merchant net rate** for *this* tour grade\n**Note**: will be empty if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  })
                  .exactOptional(),
                retailPrice: z
                  .number()
                  .meta({
                    description:
                      '**numeric suggested retail price** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  })
                  .exactOptional(),
                retailPriceFormatted: z
                  .string()
                  .meta({
                    description:
                      "**currency-formatted suggested retail price** for *this* tour grade\n**Note**: (will be '' if `available` is `false`)\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
                  })
                  .exactOptional(),
                sortOrder: z
                  .int()
                  .meta({ description: '**sort order** for *this* tour grade availability object' })
                  .exactOptional(),
                unavailableReason: z
                  .string()
                  .meta({
                    description:
                      '**enum specifier of reason for product unavailability** (will be `null` if `available` is `true`)',
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    ),
  postBookingAvailabilityTourgradesPricingmatrix: oc
    .route({
      method: 'POST',
      path: '/booking/availability/tourgrades/pricingmatrix',
      tags: ['Booking services'],
      summary: '/booking/availability/tourgrades/pricingmatrix',
      description:
        'Get a pricing matrix that includes availability and tour-grades for a product\n\nGiven a month, this service returns days with available tour grades only (i.e., days which have at least one tourgrade available), and the pricing matrix for that tour grade for that day.\n\n- **Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        currencyCode: z
          .string()
          .meta({
            description: '**currency code** for the currency in which to display pricing details',
          })
          .exactOptional(),
        month: z
          .string()
          .meta({
            description:
              '**month of year** (as text) by which to filter results (must be in the future)',
          })
          .exactOptional(),
        productCode: z
          .string()
          .meta({
            description:
              '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
          })
          .exactOptional(),
        year: z
          .string()
          .meta({
            description: '**year** (as text) by which to filter results (must be in the future)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              bookingMonth: z
                .string()
                .meta({ description: '**month of year** (as text) by which to filter results' })
                .exactOptional(),
              dates: z
                .array(
                  z.object({
                    bookingDate: z
                      .string()
                      .meta({ description: '**date** on which *this* product operates' })
                      .exactOptional(),
                    callForLastMinAvailability: z
                      .boolean()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    sortOrder: z
                      .int()
                      .meta({ description: '**sort order** for *this* tour grade pricing object' })
                      .exactOptional(),
                    tourGrades: z
                      .array(
                        z.object({
                          gradeCode: z
                            .string()
                            .meta({ description: '**alphanumeric identifier** of the tour grade' })
                            .exactOptional(),
                          gradeTitle: z
                            .string()
                            .meta({ description: '**title of tour grade**' })
                            .exactOptional(),
                          pricingMatrix: z
                            .array(
                              z.object({
                                ageBandPrices: z
                                  .array(
                                    z.object({
                                      bandId: BandIdSchema.exactOptional(),
                                      maximumCountRequired: z
                                        .int()
                                        .meta({
                                          description:
                                            '**maximum number** of participants allowed for *this* tour grade',
                                        })
                                        .exactOptional(),
                                      minimumCountRequired: z
                                        .int()
                                        .meta({
                                          description:
                                            '**minimum number** of participants required for *this* tour grade',
                                        })
                                        .exactOptional(),
                                      prices: z
                                        .array(
                                          z.object({
                                            currencyCode: z
                                              .string()
                                              .meta({
                                                description:
                                                  '**currency code** of the currency in which pricing details are displayed',
                                              })
                                              .exactOptional(),
                                            merchantNetPrice: z
                                              .number()
                                              .meta({
                                                description:
                                                  '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                              })
                                              .exactOptional(),
                                            merchantNetPriceFormatted: z
                                              .string()
                                              .meta({
                                                description:
                                                  '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                              })
                                              .exactOptional(),
                                            minNoOfTravellersRequiredForPrice: z
                                              .int()
                                              .exactOptional(),
                                            price: z
                                              .number()
                                              .meta({
                                                description:
                                                  '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                              })
                                              .exactOptional(),
                                            priceFormatted: z
                                              .string()
                                              .meta({
                                                description:
                                                  '**currency-formatted suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                examples: ['799'],
                                              })
                                              .exactOptional(),
                                            sortOrder: z
                                              .int()
                                              .meta({
                                                description:
                                                  '**sort order** *this* pricing detail object',
                                              })
                                              .exactOptional(),
                                          }),
                                        )
                                        .meta({
                                          description: '**array** of pricing detail objects',
                                        })
                                        .exactOptional(),
                                      sortOrder: z
                                        .int()
                                        .meta({
                                          description: '**sort order** for *this* tour grade',
                                        })
                                        .exactOptional(),
                                    }),
                                  )
                                  .meta({ description: '**array** of pricing objects by age band' })
                                  .exactOptional(),
                                bookingDate: z
                                  .string()
                                  .meta({
                                    description: '**date** on which *this* product operates',
                                  })
                                  .exactOptional(),
                                pricingUnit: z
                                  .string()
                                  .meta({
                                    description:
                                      '**natural-language description** of the pricing mode\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                                  })
                                  .exactOptional(),
                                sortOrder: z
                                  .int()
                                  .meta({ description: '**sort order** for *this* pricing object' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description: '**array of pricing objects** for *this* tour grade',
                            })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({
                              description: '**sort order** for *this* tour grade pricing object',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: '**array** of tour grade pricing information objects' })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '**array of tour grade pricing objects** each detailing availability on a single day',
                })
                .exactOptional(),
              pricingUnit: z
                .string()
                .meta({
                  description:
                    '**natural-language label** for the pricing terms of this tour grade\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    ),
  postBookingBook: oc
    .route({
      method: 'POST',
      path: '/booking/book',
      tags: ['Booking services'],
      summary: '/booking/book',
      description:
        'Make a booking\n\nFor more information, see: \n\n  - [Cancellation policy](#section/Key-concepts/Cancellation-policy)\n  - [Booking concepts](#section/Key-concepts/Booking-concepts)\n  - [Booking process flow](#section/Common-workflows-and-data-validation/Booking-process-flow)\n  - [Making a booking](#section/Common-workflows-and-data-validation/Making-a-booking)\n  - [Supplier communications](#section/Key-concepts/Supplier-communications)\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        booker: z
          .object({
            cellPhone: z
              .string()
              .meta({
                description:
                  '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
              })
              .exactOptional(),
            cellPhoneCountryCode: z
              .string()
              .meta({
                description:
                  '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
              })
              .exactOptional(),
            email: z
              .string()
              .meta({ description: '**email address** of the primary contact' })
              .exactOptional(),
            firstname: z.string().meta({ description: '**first name** of the primary contact\n' }),
            homePhone: z
              .string()
              .meta({ description: '**phone number** (home) of the primary contact' })
              .exactOptional(),
            surname: z.string().meta({ description: '**surname** of the primary contact' }),
            title: z
              .string()
              .meta({ description: '**title** of the primary contact' })
              .exactOptional(),
          })
          .meta({
            description:
              "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
          })
          .exactOptional(),
        demo: z
          .boolean()
          .meta({
            description:
              '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
          })
          .exactOptional(),
        items: z
          .array(
            z.object({
              bookingQuestionAnswers: z
                .array(
                  z.object({
                    answer: z
                      .string()
                      .meta({
                        description:
                          '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                      })
                      .exactOptional(),
                    questionId: z
                      .int()
                      .meta({
                        description:
                          '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
                })
                .exactOptional(),
              hotelId: z
                .string()
                .meta({
                  description:
                    '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
                })
                .exactOptional(),
              languageOptionCode: z
                .string()
                .meta({
                  description:
                    '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
                })
                .exactOptional(),
              partnerItemDetail: z
                .object({
                  distributorItemRef: z
                    .string()
                    .meta({
                      description:
                        "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
                    })
                    .exactOptional(),
                })
                .meta({ description: '**object** containing partner details at a per-item level' })
                .exactOptional(),
              pickupPoint: z
                .string()
                .meta({
                  description:
                    "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
                })
                .exactOptional(),
              productCode: z
                .string()
                .meta({
                  description: '**unique alphanumeric identifier** of the product to be booked',
                })
                .exactOptional(),
              specialRequirements: z
                .string()
                .meta({
                  description:
                    '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
                })
                .exactOptional(),
              tourGradeCode: z
                .string()
                .meta({
                  description:
                    "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
                })
                .exactOptional(),
              travelDate: z
                .string()
                .meta({ description: '**date** of travel for the item in format yyyy-mm-dd' })
                .exactOptional(),
              travellers: z
                .array(
                  z.object({
                    bandId: BandIdSchema.exactOptional(),
                    firstname: z
                      .string()
                      .meta({ description: '**first name** of *this* traveller' })
                      .exactOptional(),
                    leadTraveller: z
                      .boolean()
                      .meta({
                        description: '**indicator**: `true` if this traveler is the lead traveler',
                      })
                      .exactOptional(),
                    surname: z
                      .string()
                      .meta({ description: '**surname** of *this* traveler' })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({
                        description:
                          "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '**array** of traveler names, details and whether they are the lead traveller',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: '**array** of items to be booked' })
          .exactOptional(),
        partnerDetail: z
          .object({
            distributorRef: z
              .string()
              .meta({
                description:
                  "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              bookerEmail: z
                .string()
                .meta({ description: '**email address** of the entity that made *this* booking' })
                .exactOptional(),
              bookingDate: z
                .string()
                .meta({ description: '**date** of *this* booking' })
                .exactOptional(),
              bookingStatus: BookingStatusItinerarySchema.exactOptional(),
              currencyCode: z
                .string()
                .meta({
                  description: '**currency code** of the currency in which *this* booking was made',
                })
                .exactOptional(),
              distributorRef: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              exchangeRate: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              hasVoucher: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              itemSummaries: z
                .array(
                  z.object({
                    applePassSupported: z.boolean().meta({ description: '' }).exactOptional(),
                    barcodeOption: z
                      .string()
                      .meta({
                        description:
                          'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                      })
                      .exactOptional(),
                    barcodeType: z
                      .string()
                      .meta({ description: '**alphanumeric code** specifying the type of barcode' })
                      .exactOptional(),
                    bookingEngineId: BookingEngineIdResponseSchema.exactOptional(),
                    bookingStatus: BookingStatusItemSchema.exactOptional(),
                    currencyCode: z
                      .string()
                      .meta({
                        description:
                          '**currency code** for the currency in which pricing is displayed for *this* item',
                      })
                      .exactOptional(),
                    departsFrom: z
                      .string()
                      .meta({
                        description:
                          "**natural-language description** of *this* item's departure location",
                      })
                      .exactOptional(),
                    departurePoint: z
                      .string()
                      .meta({
                        description:
                          "**natural-language description** of *this* item's departure point",
                      })
                      .exactOptional(),
                    departurePointAddress: z
                      .string()
                      .meta({
                        description: "**HTML-formatted address** of *this* item's departure point",
                      })
                      .exactOptional(),
                    departurePointDirections: z
                      .string()
                      .meta({
                        description:
                          "**natural-language description** of directions regarding *this* item's departure point",
                      })
                      .exactOptional(),
                    destId: z
                      .int()
                      .meta({
                        description:
                          '**unique numeric identifer** of the destination of *this* item',
                      })
                      .exactOptional(),
                    distributorItemRef: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    hoursConfirmed: z
                      .string()
                      .meta({
                        description:
                          'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                      })
                      .exactOptional(),
                    itemId: z
                      .int()
                      .meta({ description: '**numeric identifer** of *this* item' })
                      .exactOptional(),
                    itineraryId: z
                      .int()
                      .meta({ description: 'Ignore (Viator only)' })
                      .exactOptional(),
                    languageServicesCode: z
                      .string()
                      .meta({
                        description: '**code** for the language that this product operates in',
                      })
                      .exactOptional(),
                    lastRetailPrice: z
                      .number()
                      .meta({ description: '**numeric merchant net rate** of *this* item' })
                      .exactOptional(),
                    lastRetailPriceFormatted: z
                      .string()
                      .meta({
                        description: '**currency-formatted merchant net rate** of *this* item',
                      })
                      .exactOptional(),
                    leadTravellerFirstname: z
                      .string()
                      .meta({ description: '**first name** of the lead traveler' })
                      .exactOptional(),
                    leadTravellerSurname: z
                      .string()
                      .meta({ description: '**surname** of the lead traveler' })
                      .exactOptional(),
                    leadTravellerTitle: z
                      .string()
                      .meta({ description: "**title** of the lead traveler's name" })
                      .exactOptional(),
                    merchantCancellable: z
                      .boolean()
                      .meta({
                        description:
                          'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                      })
                      .exactOptional(),
                    merchantNetPrice: z
                      .number()
                      .meta({
                        description:
                          '**numeric merchant net rate** for *this* item"\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    merchantNetPriceFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    merchantTermsAndConditions: z
                      .object({
                        amountRefundable: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                          })
                          .exactOptional(),
                        cancellationFromTourDate: z
                          .array(
                            z.object({
                              dayRangeMax: z
                                .int()
                                .meta({
                                  description:
                                    '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                })
                                .exactOptional(),
                              dayRangeMin: z
                                .int()
                                .meta({
                                  description:
                                    '**number** of days prior to the tour start date that *this* policy window ends',
                                })
                                .exactOptional(),
                              percentageRefundable: z
                                .int()
                                .meta({
                                  description:
                                    '**percentage** of total price refundable if cancelled within *this* time window',
                                })
                                .exactOptional(),
                              policyEndTimestamp: z
                                .int()
                                .meta({
                                  description:
                                    '**Unix timestamp** giving the exact time the policy ends',
                                })
                                .exactOptional(),
                              policyStartTimestamp: z
                                .int()
                                .meta({
                                  description:
                                    '**Unix timestamp** giving the exact time the policy commences',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of cancellation policy objects' })
                          .exactOptional(),
                        termsAndConditions: z
                          .string()
                          .meta({
                            description:
                              '**natural-language description** of the terms and conditions for *this* product',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    obfsId: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
                    passbooks: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    pickupHotelId: z
                      .string()
                      .meta({ description: '**identifer** for the pick-up hotel' })
                      .exactOptional(),
                    pickupHotelName: z
                      .string()
                      .meta({ description: '**natural-language name** of the pick-up hotel' })
                      .exactOptional(),
                    price: z
                      .number()
                      .meta({
                        description:
                          '**numeric merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    priceFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    priceUSD: z
                      .number()
                      .meta({ description: '**numeric merchant total price** in USD' })
                      .exactOptional(),
                    productCode: z
                      .string()
                      .meta({ description: '**unique alphanumeric identifier** of *this* product' })
                      .exactOptional(),
                    productPulledDown: z
                      .boolean()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    productTitle: z
                      .string()
                      .meta({ description: '**natural-language title** of *this* product' })
                      .exactOptional(),
                    productWidgetList: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    rulesApplied: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    savingAmount: SavingAmountSchema.exactOptional(),
                    savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                    sortOrder: z
                      .int()
                      .meta({ description: '**sort order** of *this* item summary' })
                      .exactOptional(),
                    startingTime: z
                      .string()
                      .meta({ description: '**starting time** of this product' })
                      .exactOptional(),
                    supplierName: z
                      .string()
                      .meta({
                        description: "**natural-language name** of *this* product's supplier",
                      })
                      .exactOptional(),
                    supplierPhoneNumber: z
                      .string()
                      .meta({ description: "**telephone number** of *this* product's supplier" })
                      .exactOptional(),
                    termsAndConditions: z
                      .object({})
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    tourGradeCode: z
                      .string()
                      .meta({ description: '**identifer** of *this* tour grade' })
                      .exactOptional(),
                    tourGradeDescription: z
                      .string()
                      .meta({
                        description: '**natural-language description** of *this* tour grade',
                      })
                      .exactOptional(),
                    travelDate: z
                      .string()
                      .meta({ description: '**date** of travel' })
                      .exactOptional(),
                    travellerAgeBands: z
                      .array(
                        z.object({
                          ageBandId: AgeBandIdSchema.exactOptional(),
                          count: z
                            .int()
                            .meta({
                              description: '**numeric** number of travelers in *this* age band',
                            })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({
                              description:
                                '**natural-language description** (singular) of *this* age band',
                            })
                            .exactOptional(),
                          pluralDescription: z
                            .string()
                            .meta({
                              description:
                                '**natural-language description** (plural) of *this* age band',
                            })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({ description: '**sort order** for *this* age band' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description: '**array** of objects detailing the traveler age bands',
                      })
                      .exactOptional(),
                    voucherKey: z
                      .string()
                      .meta({
                        description:
                          'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                      })
                      .exactOptional(),
                    voucherOption: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    voucherRequirements: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** of the requirements pertaining to this voucher',
                      })
                      .exactOptional(),
                    voucherURL: z
                      .string()
                      .meta({
                        description:
                          '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                      })
                      .exactOptional(),
                    vouchers: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: '**array** of item summaries' })
                .exactOptional(),
              itineraryId: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              omniPreRuleList: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              paypalRedirectURL: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              rulesApplied: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              securityToken: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              sortOrder: z
                .int()
                .meta({ description: '**sort order** for *this* object' })
                .exactOptional(),
              totalPrice: z
                .number()
                .meta({
                  description:
                    '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                })
                .exactOptional(),
              totalPriceFormatted: z
                .string()
                .meta({
                  description:
                    '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                })
                .exactOptional(),
              totalPriceUSD: z
                .number()
                .meta({ description: '**numeric merchant total price** of *this* booking in USD' })
                .exactOptional(),
              userId: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              voucherKey: z
                .string()
                .meta({
                  description:
                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                })
                .exactOptional(),
              voucherURL: z
                .string()
                .meta({
                  description:
                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    ),
  postBookingCalculateprice: oc
    .route({
      method: 'POST',
      path: '/booking/calculateprice',
      tags: ['Booking services'],
      summary: '/booking/calculateprice',
      description:
        'Confirm the price of a tour / activity prior to booking\n\nFor more information, see: [Calculating prices](#section/Common-workflows-and-data-validation/Calculating-prices)  \n\n- **Note**: Availability and pricing data is limited to a period of **six months** into the future from the present time\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        currencyCode: z
          .string()
          .meta({
            description: '**currency code** for the currency in which to display pricing details',
          })
          .exactOptional(),
        items: z
          .array(
            z.object({
              productCode: z
                .string()
                .meta({
                  description:
                    '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
                })
                .exactOptional(),
              tourGradeCode: z
                .string()
                .meta({
                  description:
                    '**alphanumeric identifier** for the tour grade for which to calculate the total price',
                })
                .exactOptional(),
              travelDate: z
                .string()
                .meta({
                  description:
                    '**date** for which to calculate the total price (must be in the future)',
                })
                .exactOptional(),
              travellers: z
                .array(z.object({ bandId: BandIdSchema.exactOptional() }))
                .meta({
                  description:
                    '**array of objects** detailing the age bands for which to calculate the total price',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: '**array** of travel detail objects' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              currencyCode: z
                .string()
                .meta({
                  description:
                    '**specifier of the currency** in which pricing details are displayed',
                })
                .exactOptional(),
              hasPromoCode: z
                .boolean()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              itinerary: z
                .object({
                  bookerEmail: z
                    .string()
                    .meta({ description: 'ignore (Viator only)' })
                    .exactOptional(),
                  bookingDate: z
                    .string()
                    .meta({ description: '**date** of *this* booking' })
                    .exactOptional(),
                  bookingStatus: BookingStatusItinerarySchema.exactOptional(),
                  currencyCode: z
                    .string()
                    .meta({
                      description:
                        '**specifier** of the currency in which pricing details are displayed',
                    })
                    .exactOptional(),
                  distributorRef: z
                    .string()
                    .meta({ description: 'ignore (Viator only)' })
                    .exactOptional(),
                  exchangeRate: z
                    .int()
                    .meta({ description: 'ignore (Viator only)' })
                    .exactOptional(),
                  hasVoucher: z
                    .boolean()
                    .meta({ description: 'ignore (Viator only)' })
                    .exactOptional(),
                  itemSummaries: z
                    .array(
                      z.object({
                        applePassSupported: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        barcodeOption: z
                          .string()
                          .meta({
                            description:
                              'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                          })
                          .exactOptional(),
                        barcodeType: z
                          .string()
                          .meta({ description: '**alphanumeric specifier** of the barcode type' })
                          .exactOptional(),
                        bookingEngineId: BookingEngineIdResponseSchema.exactOptional(),
                        bookingStatus: BookingStatusItemSchema.exactOptional(),
                        currencyCode: z
                          .string()
                          .meta({
                            description:
                              '**currency code** for the currency in which pricing details are displayed',
                          })
                          .exactOptional(),
                        departsFrom: z
                          .string()
                          .meta({
                            description:
                              "**natural-language description** of *this* item's general departure location",
                          })
                          .exactOptional(),
                        departurePoint: z
                          .string()
                          .meta({
                            description:
                              "**HTML-formatted description** of *this* product's departure location(s)",
                          })
                          .exactOptional(),
                        departurePointAddress: z
                          .string()
                          .meta({
                            description:
                              "**HTML-formatted description** of *this* product's departure address",
                          })
                          .exactOptional(),
                        departurePointDirections: z
                          .string()
                          .meta({
                            description:
                              "**HTML-formatted descriptive notes** about *this* product's departure location",
                          })
                          .exactOptional(),
                        destId: z
                          .int()
                          .meta({
                            description:
                              '**unique numeric id** of the destination associated with *this* product',
                          })
                          .exactOptional(),
                        distributorItemRef: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        hoursConfirmed: z
                          .int()
                          .meta({
                            description:
                              'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                          })
                          .exactOptional(),
                        itemId: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        itineraryId: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        languageServicesLanguageCode: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        lastRetailPrice: z
                          .number()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        lastRetailPriceFormatted: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted most recent retail price** for *this* item',
                          })
                          .exactOptional(),
                        leadTravellerFirstname: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        leadTravellerSurname: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        leadTravellerTitle: z
                          .string()
                          .meta({ description: "**title** of the lead traveler's name" })
                          .exactOptional(),
                        merchantCancellable: z
                          .boolean()
                          .meta({
                            description:
                              'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                          })
                          .exactOptional(),
                        merchantNetPrice: z
                          .number()
                          .meta({
                            description:
                              '**numeric merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        merchantNetPriceFormatted: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        obfsId: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        passbooks: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        pickupHotelId: z
                          .int()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        pickupHotelName: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        price: z
                          .number()
                          .meta({
                            description:
                              '**numeric suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        priceFormatted: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          })
                          .exactOptional(),
                        priceUSD: z
                          .number()
                          .meta({ description: '**numeric price of *this* product** in USD' })
                          .exactOptional(),
                        productCode: z
                          .string()
                          .meta({
                            description: '**unique alphanumeric identifier** of *this* product',
                          })
                          .exactOptional(),
                        productPulledDown: z
                          .boolean()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        productTitle: z
                          .string()
                          .meta({ description: '**natural-language title** of *this* product' })
                          .exactOptional(),
                        productWidgetList: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        rulesApplied: z
                          .array(z.string())
                          .meta({ description: '**array** of rules applied to *this* item' })
                          .exactOptional(),
                        savingAmount: SavingAmountSchema.exactOptional(),
                        savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                        sortOrder: z
                          .int()
                          .meta({ description: '**sort-order** of *this* item summary' })
                          .exactOptional(),
                        startingTime: z
                          .string()
                          .meta({
                            description:
                              "**starting time** of the tour in the supplier's local time zone",
                          })
                          .exactOptional(),
                        supplierName: z
                          .string()
                          .meta({
                            description: "**natural-language name** of *this* product's supplier",
                          })
                          .exactOptional(),
                        supplierPhoneNumber: z
                          .string()
                          .meta({ description: '**telephone number** of the supplier' })
                          .exactOptional(),
                        termsAndConditions: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                        tourGradeCode: z
                          .string()
                          .meta({ description: '**alphanumeric specifier** of the tour grade' })
                          .exactOptional(),
                        tourGradeDescription: z
                          .string()
                          .meta({
                            description:
                              "**natural-language description** of *this* item's tour grade",
                          })
                          .exactOptional(),
                        travelDate: z
                          .string()
                          .meta({
                            description:
                              "**date** on which *this* product will operate (in the supplier's local time zone)",
                          })
                          .exactOptional(),
                        travellerAgeBands: z
                          .array(
                            z.object({
                              ageBandId: AgeBandIdSchema.exactOptional(),
                              count: z
                                .int()
                                .meta({ description: '**number of travelers in *this* age band' })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language** description (singular) of *this* age band',
                                })
                                .exactOptional(),
                              pluralDescription: z
                                .string()
                                .meta({
                                  description:
                                    '**natural-language** description (plural) of *this* age band',
                                })
                                .exactOptional(),
                              sortOrder: z
                                .int()
                                .meta({ description: '**sort order** for *this* age band' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of age-band objects' })
                          .exactOptional(),
                        voucherKey: z
                          .string()
                          .meta({
                            description:
                              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          })
                          .exactOptional(),
                        voucherOption: z
                          .string()
                          .meta({
                            description:
                              '**alphanumeric specifier** of the relevant voucher option',
                          })
                          .exactOptional(),
                        voucherRequirements: z
                          .string()
                          .meta({
                            description:
                              '**natural-language description** of the voucher requirements for this tour (**note:** Should agree with value in `voucherOption` field)',
                          })
                          .exactOptional(),
                        voucherURL: z
                          .string()
                          .meta({
                            description:
                              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          })
                          .exactOptional(),
                        vouchers: z
                          .string()
                          .meta({ description: 'ignore (Viator only)' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: '**array** of item summaries' })
                    .exactOptional(),
                  itineraryId: z
                    .int()
                    .meta({ description: '**numeric identifier** for *this* order' })
                    .exactOptional(),
                  omniPreRuleList: z
                    .int()
                    .meta({ description: 'ignore (Viator only)' })
                    .exactOptional(),
                  paypalRedirectURL: z
                    .string()
                    .meta({ description: 'ignore (Viator only)' })
                    .exactOptional(),
                  rulesApplied: z
                    .array(z.string())
                    .meta({ description: 'ignore (Viator only)' })
                    .exactOptional(),
                  securityToken: z
                    .string()
                    .meta({ description: 'ignore (Viator only)' })
                    .exactOptional(),
                  sortOrder: z
                    .int()
                    .meta({ description: '**sort order** for *this* itinerary' })
                    .exactOptional(),
                  totalPrice: z
                    .number()
                    .meta({
                      description:
                        '**numeric total price (total)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                    })
                    .exactOptional(),
                  totalPriceFormatted: z
                    .string()
                    .meta({
                      description:
                        '**currency-formatted total price (including transaction fee)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                    })
                    .exactOptional(),
                  totalPriceUSD: z
                    .number()
                    .meta({ description: '**numeric total price** of *this* order in USD' })
                    .exactOptional(),
                  userId: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
                  voucherKey: z
                    .string()
                    .meta({
                      description:
                        'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                    })
                    .exactOptional(),
                  voucherURL: z
                    .string()
                    .meta({
                      description:
                        '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                    })
                    .exactOptional(),
                })
                .meta({ description: '**summary results** for all itinerary items' })
                .exactOptional(),
              itineraryFromPrice: z
                .number()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              itineraryFromPriceFormatted: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              itineraryNewPrice: z
                .number()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              itineraryNewPriceFormatted: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              itinerarySaving: z
                .int()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              itinerarySavingFormatted: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              paymentGatewayInfo: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              promoCode: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              promoCodeExpired: z
                .boolean()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              promoCodeValid: z
                .boolean()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              rulesApplied: z
                .array(z.string())
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    ),
  getBookingHotels: oc
    .route({
      method: 'GET',
      path: '/booking/hotels',
      tags: ['Booking services'],
      summary: '/booking/hotels',
      description:
        'Get hotel pick-ups\nLists the hotel pickups available for either a product or a destination\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        productCode: z.string().exactOptional(),
        destId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                address: z
                  .string()
                  .meta({ description: '**natural-language address** of hotel pick-up point' })
                  .exactOptional(),
                brand: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
                city: z
                  .string()
                  .meta({
                    description:
                      '**natural-language name** of the destination that *this* hotel pick-up point pertains to',
                  })
                  .exactOptional(),
                destinationId: z
                  .int()
                  .meta({
                    description:
                      '**unique numeric identifer** of the destination that *this* hotel pick-up point pertains to',
                  })
                  .exactOptional(),
                hotelString: z
                  .string()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: '**identifier** of *this* hotel pick-up point`' })
                  .exactOptional(),
                latitude: z
                  .number()
                  .meta({
                    description:
                      "**numeric latitude component** of *this* hotel pick-up point's geolocation",
                  })
                  .exactOptional(),
                longitude: z
                  .number()
                  .meta({
                    description:
                      "**numeric longitude component** of *this* hotel pick-up point's geolocation",
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: '**natural-language name** of hotel pick-up point' })
                  .exactOptional(),
                notes: z
                  .string()
                  .meta({
                    description: '**natural-language notes** about *this* hotel pick-up point',
                  })
                  .exactOptional(),
                phone: z
                  .string()
                  .meta({ description: '**phone number** of *this* hotel pick-up point' })
                  .exactOptional(),
                postcode: z
                  .string()
                  .meta({ description: '**post code** of *this* hotel pick-up point' })
                  .exactOptional(),
                productCodes: z
                  .array(z.string())
                  .meta({
                    description:
                      '**array** of product codes pertaining to *this* hotel pick-up point',
                  })
                  .exactOptional(),
                sortOrder: z
                  .int()
                  .meta({ description: '**sort-order** of *this* hotel pick-up point' })
                  .exactOptional(),
              }),
            )
            .meta({ description: '**array** of hotel pick-up objects' })
            .exactOptional(),
        }),
      ),
    ),
  getBookingMybookings: oc
    .route({
      method: 'GET',
      path: '/booking/mybookings',
      tags: ['Booking services'],
      summary: '/booking/mybookings',
      description:
        "Get a user's bookings with travel dates in the future. \n\nThis service can also be used to check the status of a booking. \n\n**Provide either:** \n- A `voucherKey`, **or...** \n- An email address (`email`) and a booking reference (`itineraryOrItemId`) ([Booking Reference](#section/Key-concepts/Booking-references))\n",
      successDescription: 'Success',
    })
    .input(
      z.object({
        voucherKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        itineraryOrItemId: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              bookerEmail: z
                .string()
                .meta({ description: '**email address** of the entity that booked the tour' })
                .exactOptional(),
              bookingDate: z
                .string()
                .meta({ description: '**date** on which the booking was made' })
                .exactOptional(),
              bookingStatus: BookingStatusItinerarySchema.exactOptional(),
              currencyCode: z
                .string()
                .meta({
                  description: '**currency code** for the currency in which pricing is displayed',
                })
                .exactOptional(),
              distributorRef: z
                .string()
                .meta({ description: '**reference code** for the distributor' })
                .exactOptional(),
              exchangeRate: z
                .int()
                .meta({ description: '**exchange rate** applied to the pricing' })
                .exactOptional(),
              hasVoucher: z
                .boolean()
                .meta({ description: '**indicator**: `true` if a voucher exists' })
                .exactOptional(),
              itemSummaries: z
                .array(
                  z.object({
                    barcodeOption: z
                      .string()
                      .meta({
                        description:
                          'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                      })
                      .exactOptional(),
                    barcodeType: z
                      .string()
                      .meta({ description: '**alphanumeric code** specifying the type of barcode' })
                      .exactOptional(),
                    bookingEngineId: BookingEngineIdResponseSchema.exactOptional(),
                    bookingStatus: BookingStatusItemSchema.exactOptional(),
                    currencyCode: z
                      .string()
                      .meta({
                        description:
                          '**currency code** for the currency in which pricing is displayed',
                      })
                      .exactOptional(),
                    departsFrom: z
                      .string()
                      .meta({
                        description:
                          "**natural-language description** of *this* item's departure location",
                      })
                      .exactOptional(),
                    departurePoint: z
                      .string()
                      .meta({
                        description:
                          "**natural-language description** of the product's departure point",
                      })
                      .exactOptional(),
                    departurePointAddress: z
                      .string()
                      .meta({
                        description:
                          '**natural-language address** of the departure point for the product',
                      })
                      .exactOptional(),
                    departurePointDirections: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** of how to access the departure point for the product',
                      })
                      .exactOptional(),
                    destId: z
                      .int()
                      .meta({
                        description:
                          '**unique numeric identifier** of the destination in which the product operates',
                      })
                      .exactOptional(),
                    distributorItemRef: z
                      .string()
                      .meta({
                        description: '**alphanumeric reference code** of the distributor item',
                      })
                      .exactOptional(),
                    hoursConfirmed: z
                      .int()
                      .meta({
                        description:
                          'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                      })
                      .exactOptional(),
                    itemId: z
                      .string()
                      .meta({
                        description:
                          'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                      })
                      .exactOptional(),
                    itineraryId: z
                      .int()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    languageServicesLanguageCode: z
                      .string()
                      .meta({
                        description:
                          '**language code** for the language that the product operates in',
                      })
                      .exactOptional(),
                    lastRetailPrice: z
                      .number()
                      .meta({
                        description: '**currency-formatted merchant net rate** of *this* item',
                      })
                      .exactOptional(),
                    lastRetailPriceFormatted: z
                      .string()
                      .meta({ description: '**currency-formatted retail price** of *this* item' })
                      .exactOptional(),
                    leadTravellerFirstname: z
                      .string()
                      .meta({ description: '**first name** of the lead traveler' })
                      .exactOptional(),
                    leadTravellerSurname: z
                      .string()
                      .meta({ description: '**surname** of the lead traveler' })
                      .exactOptional(),
                    leadTravellerTitle: z
                      .string()
                      .meta({ description: "**title** of the lead traveler's name" })
                      .exactOptional(),
                    merchantCancellable: z
                      .boolean()
                      .meta({
                        description:
                          'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                      })
                      .exactOptional(),
                    merchantNetPrice: z
                      .number()
                      .meta({
                        description:
                          '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    merchantNetPriceFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    merchantTermsAndConditions: z
                      .object({
                        amountRefundable: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                          })
                          .exactOptional(),
                        cancellationFromTourDate: z
                          .array(
                            z.object({
                              dayRangeMax: z
                                .int()
                                .meta({
                                  description:
                                    '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                })
                                .exactOptional(),
                              dayRangeMin: z
                                .int()
                                .meta({
                                  description:
                                    '**number** of days prior to the tour start date that *this* policy window ends',
                                })
                                .exactOptional(),
                              percentageRefundable: z
                                .int()
                                .meta({
                                  description:
                                    '**percentage** of total price refundable if cancelled within *this* time window',
                                })
                                .exactOptional(),
                              policyEndTimestamp: z
                                .int()
                                .meta({
                                  description:
                                    '**Unix timestamp** giving the exact time the policy ends',
                                })
                                .exactOptional(),
                              policyStartTimestamp: z
                                .int()
                                .meta({
                                  description:
                                    '**Unix timestamp** giving the exact time the policy commences',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of cancellation policy objects' })
                          .exactOptional(),
                        termsAndConditions: z
                          .string()
                          .meta({
                            description:
                              '**natural-language description** of the terms and conditions for *this* product',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    obfsId: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    passbooks: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    price: z
                      .number()
                      .meta({
                        description:
                          '**numeric merchant total price** of the product that was booked\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    priceFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    priceUSD: z.number().exactOptional(),
                    productCode: z
                      .string()
                      .meta({
                        description:
                          '**unique alphanumeric identifier** of the product that was booked',
                      })
                      .exactOptional(),
                    productPulledDown: z.boolean().exactOptional(),
                    productTitle: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** of the product that was booked',
                      })
                      .exactOptional(),
                    productWidgetList: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    rulesApplied: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    savingAmount: SavingAmountSchema.exactOptional(),
                    savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                    sortOrder: z
                      .int()
                      .meta({ description: '**sort order** of *this* item summary' })
                      .exactOptional(),
                    termsAndConditions: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    tourGradeCode: z
                      .string()
                      .meta({
                        description:
                          '**alphanumeric identifier** of the tour grade of the product that was booked',
                      })
                      .exactOptional(),
                    tourGradeDescription: z
                      .string()
                      .meta({
                        description: '**natural-language description** of *this* tour grade',
                      })
                      .exactOptional(),
                    travelDate: z
                      .string()
                      .meta({ description: '**date** of travel for the product that was booked' })
                      .exactOptional(),
                    travellerAgeBands: z
                      .array(
                        z.object({
                          ageBandId: AgeBandIdSchema.exactOptional(),
                          count: z
                            .int()
                            .meta({ description: '**number** of travelers in *this* age band' })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({
                              description:
                                '**natural-language description** (singular) of *this* age band',
                            })
                            .exactOptional(),
                          pluralDescription: z
                            .string()
                            .meta({
                              description:
                                '**natural-language description** (plural) of *this* age band',
                            })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({ description: '**sort order** for *this* age band' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: '**array** of age band objects' })
                      .exactOptional(),
                    voucherKey: z
                      .string()
                      .meta({
                        description:
                          'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                      })
                      .exactOptional(),
                    voucherOption: z
                      .string()
                      .meta({
                        description:
                          '**specifier** of the rules pertaining to the use of the voucher',
                      })
                      .exactOptional(),
                    voucherRequirements: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** of the requirements for using the voucher',
                      })
                      .exactOptional(),
                    voucherURL: z
                      .string()
                      .meta({
                        description:
                          '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                      })
                      .exactOptional(),
                    vouchers: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: '**array** of item summary objects' })
                .exactOptional(),
              itineraryId: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              rulesApplied: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              sortOrder: z
                .int()
                .meta({ description: '**sort order** for the booking object' })
                .exactOptional(),
              totalPrice: z
                .number()
                .meta({
                  description:
                    '**numeric merchant total price** for *this* booking\nFor more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                })
                .exactOptional(),
              totalPriceFormatted: z
                .string()
                .meta({
                  description:
                    '**currency-formatted merchant total price** of *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                })
                .exactOptional(),
              totalPriceUSD: z
                .number()
                .meta({ description: '**numeric merchant total price** of this booking in USD' })
                .exactOptional(),
              userId: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              voucherKey: z
                .string()
                .meta({
                  description:
                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                })
                .exactOptional(),
              voucherURL: z
                .string()
                .meta({
                  description:
                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    ),
  getBookingPastbooking: oc
    .route({
      method: 'GET',
      path: '/booking/pastbooking',
      tags: ['Booking services'],
      summary: '/booking/pastbooking',
      description:
        'Get the details of a single specific past booking based on the `voucherKey` or `itemId` and email address sent in the request.\n\n**Note**: this service will only return past bookings that were made with the same API key that was used to make the booking\n\n**Sample query parameters**:\n- email=apitest@viator.com&amp;itemId=580669678\n\n**or**\n- voucherKey=1005851866:4af44c13ecf3f1a7d3f9ef2fc00c2257e08fa42ae20f877f3039ff9b52aba24e:580669678\n\n**email**\n- The email address passed must match the email address associated with the booking\n\n**Departure details**\n\n- Departure details such as the `departurePoint`, `departurePointAddress` and `departurePointDirections` is included in the response. \n- These fields may contain HTML escape characters such as &amp;amp; and special characters that are escaped by a backslash. Ensure that these fields are parsed after receiving the response as it will cause your JSON to be invalid.\n\nFor more information, see: [Reviewing bookings](#section/Common-workflows-and-data-validation/Reviewing-bookings)\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        voucherKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        itemId: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              bookerEmail: z
                .string()
                .meta({ description: '**email address** of the entity that booked the tour' })
                .exactOptional(),
              bookingDate: z
                .string()
                .meta({ description: '**date** on which the booking was made' })
                .exactOptional(),
              bookingStatus: BookingStatusItinerarySchema.exactOptional(),
              currencyCode: z
                .string()
                .meta({
                  description: '**currency code** for the currency in which pricing is displayed',
                })
                .exactOptional(),
              distributorRef: z
                .string()
                .meta({ description: '**reference code** for the distributor' })
                .exactOptional(),
              exchangeRate: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              hasVoucher: z
                .boolean()
                .meta({ description: '**indicator**: `true` if a voucher exists' })
                .exactOptional(),
              itemSummaries: z
                .array(
                  z.object({
                    barcodeOption: z
                      .string()
                      .meta({
                        description:
                          'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                      })
                      .exactOptional(),
                    barcodeType: z
                      .string()
                      .meta({ description: '**alphanumeric code** specifying the type of barcode' })
                      .exactOptional(),
                    bookingEngineId: BookingEngineIdResponseSchema.exactOptional(),
                    bookingStatus: BookingStatusItemSchema.exactOptional(),
                    currencyCode: z
                      .string()
                      .meta({
                        description:
                          '**currency code** for the currency in which pricing is displayed',
                      })
                      .exactOptional(),
                    departsFrom: z
                      .string()
                      .meta({
                        description:
                          "**natural-language description** of *this* item's departure location",
                      })
                      .exactOptional(),
                    departurePoint: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** of the product departure point',
                      })
                      .exactOptional(),
                    departurePointAddress: z
                      .string()
                      .meta({
                        description:
                          '**natural-language address** of the departure point for the product',
                      })
                      .exactOptional(),
                    departurePointDirections: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** of how to access the departure point for the product',
                      })
                      .exactOptional(),
                    destId: z
                      .int()
                      .meta({
                        description:
                          '**unique numeric identifier** of the destination in which the product operates',
                      })
                      .exactOptional(),
                    distributorItemRef: z
                      .string()
                      .meta({
                        description: '**alphanumeric reference code** of the distributor item',
                      })
                      .exactOptional(),
                    hoursConfirmed: z
                      .int()
                      .meta({
                        description:
                          'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                      })
                      .exactOptional(),
                    itemId: z
                      .string()
                      .meta({
                        description:
                          'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                      })
                      .exactOptional(),
                    itineraryId: z
                      .int()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    languageServicesLanguageCode: z
                      .string()
                      .meta({
                        description:
                          '**language code** for the language that the product operates in',
                      })
                      .exactOptional(),
                    lastRetailPrice: z
                      .number()
                      .meta({ description: '**numeric last retail price** of *this* item' })
                      .exactOptional(),
                    lastRetailPriceFormatted: z
                      .string()
                      .meta({ description: '**currency-formatted retail price** of *this* item' })
                      .exactOptional(),
                    leadTravellerFirstname: z
                      .string()
                      .meta({ description: '**first name** of the lead traveler' })
                      .exactOptional(),
                    leadTravellerSurname: z
                      .string()
                      .meta({ description: '**surname** of the lead traveler' })
                      .exactOptional(),
                    leadTravellerTitle: z
                      .string()
                      .meta({ description: "**title** of the lead traveler's name" })
                      .exactOptional(),
                    merchantCancellable: z
                      .boolean()
                      .meta({
                        description:
                          'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                      })
                      .exactOptional(),
                    merchantNetPrice: z
                      .number()
                      .meta({
                        description:
                          '**numeric merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    merchantNetPriceFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    merchantTermsAndConditions: z
                      .object({
                        amountRefundable: z
                          .string()
                          .meta({
                            description:
                              '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                          })
                          .exactOptional(),
                        cancellationFromTourDate: z
                          .array(
                            z.object({
                              dayRangeMax: z
                                .int()
                                .meta({
                                  description:
                                    '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                })
                                .exactOptional(),
                              dayRangeMin: z
                                .int()
                                .meta({
                                  description:
                                    '**number** of days prior to the tour start date that *this* policy window ends',
                                })
                                .exactOptional(),
                              percentageRefundable: z
                                .int()
                                .meta({
                                  description:
                                    '**percentage** of total price refundable if cancelled within *this* time window',
                                })
                                .exactOptional(),
                              policyEndTimestamp: z
                                .int()
                                .meta({
                                  description:
                                    '**Unix timestamp** giving the exact time the policy ends',
                                })
                                .exactOptional(),
                              policyStartTimestamp: z
                                .int()
                                .meta({
                                  description:
                                    '**Unix timestamp** giving the exact time the policy commences',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: '**array** of cancellation policy objects' })
                          .exactOptional(),
                        termsAndConditions: z
                          .string()
                          .meta({
                            description:
                              '**natural-language description** of the terms and conditions for *this* product',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    obfsId: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    passbooks: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    price: z
                      .number()
                      .meta({
                        description:
                          '**numeric merchant total price** for the booked product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    priceFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    priceUSD: z
                      .number()
                      .meta({ description: '**numeric merchant total price** of the item in USD' })
                      .exactOptional(),
                    productCode: z
                      .string()
                      .meta({
                        description:
                          '**unique alphanumeric identifier** of the product that was booked',
                      })
                      .exactOptional(),
                    productPulledDown: z
                      .boolean()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    productTitle: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** of the product that was booked',
                      })
                      .exactOptional(),
                    productWidgetList: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    rulesApplied: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    savingAmount: SavingAmountSchema.exactOptional(),
                    savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                    sortOrder: z.int().exactOptional(),
                    termsAndConditions: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    tourGradeCode: z
                      .string()
                      .meta({
                        description:
                          '**alphanumeric identifier** of the tour grade of the product that was booked',
                      })
                      .exactOptional(),
                    tourGradeDescription: z
                      .string()
                      .meta({
                        description: '**natural-language description** of *this* tour grade',
                      })
                      .exactOptional(),
                    travelDate: z
                      .string()
                      .meta({ description: '**date** of travel for the product that was booked' })
                      .exactOptional(),
                    travellerAgeBands: z
                      .array(
                        z.object({
                          ageBandId: AgeBandIdSchema.exactOptional(),
                          count: z
                            .int()
                            .meta({ description: '**number** of travelers in *this* age band' })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({
                              description:
                                '**natural-language description** (singular) of *this* age band',
                            })
                            .exactOptional(),
                          pluralDescription: z
                            .string()
                            .meta({
                              description:
                                '**natural-language description** (plural) of *this* age band',
                            })
                            .exactOptional(),
                          sortOrder: z
                            .int()
                            .meta({ description: '**sort order** for *this* age band' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: '**array** of age band objects' })
                      .exactOptional(),
                    voucherKey: z
                      .string()
                      .meta({
                        description:
                          'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                      })
                      .exactOptional(),
                    voucherOption: z
                      .string()
                      .meta({
                        description:
                          '**specifier** of the rules pertaining to the use of the voucher',
                      })
                      .exactOptional(),
                    voucherRequirements: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** of the requirements for using the voucher',
                      })
                      .exactOptional(),
                    voucherURL: z
                      .string()
                      .meta({
                        description:
                          '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                      })
                      .exactOptional(),
                    vouchers: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: '**array** of item summary objects' })
                .exactOptional(),
              itineraryId: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              rulesApplied: z
                .string()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              sortOrder: z
                .int()
                .meta({ description: '**sort order** for *this* result' })
                .exactOptional(),
              totalPrice: z
                .number()
                .meta({
                  description:
                    '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                })
                .exactOptional(),
              totalPriceFormatted: z
                .string()
                .meta({
                  description:
                    '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                })
                .exactOptional(),
              totalPriceUSD: z
                .number()
                .meta({ description: '**numeric merchant total price** of this booking in USD' })
                .exactOptional(),
              userId: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              voucherKey: z
                .string()
                .meta({
                  description:
                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                })
                .exactOptional(),
              voucherURL: z
                .string()
                .meta({
                  description:
                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                })
                .exactOptional(),
            })
            .meta({ description: '**object** containing pricing matrix information' })
            .exactOptional(),
        }),
      ),
    ),
  postBookingPricingmatrix: oc
    .route({
      method: 'POST',
      path: '/booking/pricingmatrix',
      tags: ['Booking services'],
      summary: '/booking/pricingmatrix',
      description:
        'Get the pricing matrix for tour-grades, product age bands and pax mixes\n\nFor more information, see: [Get the tour-grade pricing matrix](#section/Common-workflows-and-data-validation/Get-the-tour-grade-pricing-matrix)\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        bookingDate: z
          .string()
          .meta({
            description:
              '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** of the currency in which to display pricing information',
          })
          .exactOptional(),
        productCode: z
          .string()
          .meta({
            description:
              '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
          })
          .exactOptional(),
        tourGradeCode: z
          .string()
          .meta({
            description:
              '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                ageBandPrices: z
                  .array(
                    z.object({
                      bandId: BandIdSchema.exactOptional(),
                      maximumCountRequired: z
                        .int()
                        .meta({
                          description:
                            '**maximum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the largest group size you are interested in making a booking for\n',
                        })
                        .exactOptional(),
                      minimumCountRequired: z
                        .int()
                        .meta({
                          description:
                            '**minimum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the smallest group size you are interested in making a booking for\n',
                        })
                        .exactOptional(),
                      prices: z
                        .array(
                          z.object({
                            currencyCode: z
                              .string()
                              .meta({
                                description:
                                  '**currency code** for the currency in which pricing is displayed',
                              })
                              .exactOptional(),
                            merchantNetPrice: z
                              .number()
                              .meta({
                                description:
                                  '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              })
                              .exactOptional(),
                            merchantNetPriceFormatted: z
                              .string()
                              .meta({
                                description:
                                  '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              })
                              .exactOptional(),
                            minNoOfTravellersRequiredForPrice: z
                              .int()
                              .meta({
                                description:
                                  "**minimum number of travelers** that this pricing schedule can be applied to; e.g., '3' means that the price is for a group of three people or more",
                              })
                              .exactOptional(),
                            price: z
                              .number()
                              .meta({
                                description:
                                  '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              })
                              .exactOptional(),
                            priceFormatted: z
                              .string()
                              .meta({
                                description:
                                  '**currency-formatted suggested retail price** for *this* age band and the suggested sell price\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                              })
                              .exactOptional(),
                            sortOrder: z
                              .string()
                              .meta({ description: '**sort order** for *this* pricing object' })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          description:
                            '**array** of prices available for *this* age band (based on the min and max count required)',
                        })
                        .exactOptional(),
                      sortOrder: z
                        .int()
                        .meta({ description: '**sort order** for *this* age band' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: '**array** of age band pricing objects' })
                  .exactOptional(),
                bookingDate: z
                  .string()
                  .meta({ description: '**date** for which to retrieve pricing information' })
                  .exactOptional(),
                pricingUnit: z
                  .string()
                  .meta({
                    description:
                      "**unit** in which pricing is calculated (currently, only 'per person' is supported)\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n",
                  })
                  .exactOptional(),
                sortOrder: z
                  .int()
                  .meta({ description: '**sort order** for *this* response object' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    ),
  postBookingStatus: oc
    .route({
      method: 'POST',
      path: '/booking/status',
      tags: ['Booking services'],
      summary: '/booking/status',
      description:
        'Get the booking status for multiple items based on different criteria\n\nThis service: \n- is ideally be used in software for bulk updates of pending bookings\n- returns a maximum of 1000 bookings (narrow your search if you expect a greater number of results)\n- will return &lt;u&gt;both&lt;/u&gt; live &lt;u&gt;and&lt;/u&gt; test bookings\n- rate limited to &lt;u&gt;one request every 30 minutes&lt;/u&gt;\n- For more information, see: [Get the bookiing status for multiple items](#section/Common-workflows-and-data-validation/Get-the-booking-status-for-multiple-items)\n\n**Exceeding the rate limit**\n- You will receive the following error message if you exceed the rate limit allowed for this service. Set `test` to `true` to bypass this limit:\n```javascript\n{\n    "data": null\n    "vmid": 221002\n    "errorMessage": ["Access allowed every 30 minutes"]\n    "errorType": "EXCEPTION"\n    "dateStamp": "2013-03-26T10:28:51+0000"\n    "errorReference": 55315512721712161381352771\n    "errorMessageText": ["Access allowed every 30 minutes"]\n    "success": false\n    "totalCount": 1\n    "errorName": "PollingDeniedException"  \n}\n```\n',
      successDescription: 'Success',
    })
    .input(
      z
        .object({
          bookingDateFrom: z
            .string()
            .meta({ description: '**earliest date** for *this* booking (must be in the future)' })
            .exactOptional(),
          bookingDateTo: z
            .string()
            .meta({ description: '**latest date** for *this* booking (must be in the future)' })
            .exactOptional(),
          distributorItemRefs: z
            .array(z.string())
            .meta({
              description:
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
            })
            .exactOptional(),
          distributorRefs: z
            .array(z.string())
            .meta({ description: '**array** of partner-defined distributor reference identifiers' })
            .exactOptional(),
          itemIds: z
            .array(z.int().meta({ description: '**numeric item identifier**' }))
            .meta({ description: '**array** of item identifiers to check' })
            .exactOptional(),
          leadFirstName: z
            .string()
            .meta({ description: '**first name** of the lead traveler' })
            .exactOptional(),
          leadSurname: z
            .string()
            .meta({ description: '**surname** of the lead traveler' })
            .exactOptional(),
          test: z
            .boolean()
            .meta({
              description:
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
            })
            .exactOptional(),
        })
        .meta({
          description: '**note**: all items are optional, but at least one needs to be included',
        }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              bookingDate: z
                .string()
                .meta({ description: '**date**: of *this* booking' })
                .exactOptional(),
              bookingStatus: BookingStatusItinerarySchema.exactOptional(),
              distributorRef: z
                .string()
                .meta({
                  description: '**alphanumeric identifer** of the distributor for *this* booking',
                })
                .exactOptional(),
              itemSummaries: z
                .array(
                  z.object({
                    bookingStatus: BookingStatusItemSchema.exactOptional(),
                    distributorItemRef: z
                      .string()
                      .meta({
                        description: '**partner-defined distributor item reference identifier**',
                      })
                      .exactOptional(),
                    itemId: z
                      .int()
                      .meta({
                        description:
                          'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                      })
                      .exactOptional(),
                    itineraryId: z
                      .int()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    sortOrder: z
                      .int()
                      .meta({ description: '**sort order** for *this* item' })
                      .exactOptional(),
                    travelDate: z
                      .string()
                      .meta({ description: '**date** of the booking' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: '**array** of item summary objects' })
                .exactOptional(),
              itineraryId: z.int().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              sortOrder: z
                .int()
                .meta({
                  description: '**sort order** for *this* response',
                  examples: [{ $ref: '#/components/examples/product-example-1/value/data/pas' }],
                })
                .exactOptional(),
            })
            .meta({ description: '**object** containing booking status and details' })
            .exactOptional(),
        }),
      ),
    ),
  postBookingStatusItems: oc
    .route({
      method: 'POST',
      path: '/booking/status/items',
      tags: ['Booking services'],
      summary: '/booking/status/items',
      description:
        'Get brief booking statuses\n\nThis service is similar to [/booking/status](#operation/bookingStatus) in that it:\n- retrieves the booking status for multiple items based on different criteria\n- has the same request parameters as [/booking/status](#operation/bookingStatus)\n\nHowever, it differs in that it returns a multi-item array of booking items with less detail than what would be received from [/booking/status](#operation/bookingStatus).\n',
      successDescription: 'Success',
    })
    .input(
      z
        .object({
          bookingDateFrom: z
            .string()
            .meta({
              description:
                '**earliest date** for when the booking(s) in question were made (must be in the future)',
            })
            .exactOptional(),
          bookingDateTo: z
            .string()
            .meta({
              description:
                '**latest date** for when the booking(s) in question were made (must be in the future)',
            })
            .exactOptional(),
          distributorItemRefs: z
            .array(z.string())
            .meta({
              description:
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
            })
            .exactOptional(),
          distributorRefs: z
            .array(z.string())
            .meta({ description: '**array** of partner-defined distributor reference identifiers' })
            .exactOptional(),
          itemIds: z
            .array(z.int().meta({ description: '**numeric item identifier**' }))
            .meta({
              description:
                '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
            })
            .exactOptional(),
          leadFirstName: z
            .string()
            .meta({ description: '**first name** of the lead traveler' })
            .exactOptional(),
          leadSurname: z
            .string()
            .meta({ description: '**surname** of the lead traveler' })
            .exactOptional(),
          test: z
            .boolean()
            .meta({
              description:
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
            })
            .exactOptional(),
        })
        .meta({
          description: '**note**: all items are optional, but at least one needs to be included',
        }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                bookingStatus: BookingStatusItemSchema.exactOptional(),
                distributorItemRef: z
                  .string()
                  .meta({
                    description: '**partner-defined distributor item reference identifier**',
                  })
                  .exactOptional(),
                itemId: z
                  .int()
                  .meta({
                    description:
                      'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                '**array** containing item ids and their associated booking status object',
            })
            .exactOptional(),
        }),
      ),
    ),
  getBookingVoucher: oc
    .route({
      method: 'GET',
      path: '/booking/voucher',
      tags: ['Booking services'],
      summary: '/booking/voucher',
      description:
        'Get voucher details\n- Use this service to retrieve the voucher details of a booked item.\n- The data returned is HTML-formatted and can be wrapped in a header and/or footer.\n\n**Sample query parameters**\n- leadLastName=Simpson test&amp;itemId=580669678\n\n**or** \n- voucherKey=1005851866:4af44c13ecf3f1a7d3f9ef2fc00c2257e08fa42ae20f877f3039ff9b52aba24e:580669678&amp;fullHTML=true&amp;mobileVoucher=true\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        leadLastName: z.string().exactOptional(),
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        embeddedResources: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        voucherKey: z
          .string()
          .meta({
            examples: [
              '3299307:93c7f36a56b18ba1068787ba7fb7988da5c8ad08db77604110141ff21498603e:600033670',
            ],
          })
          .exactOptional(),
        fullHTML: z.stringbool().exactOptional(),
        mobileVoucher: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .string()
            .meta({ description: '**HTML-formatted** voucher content' })
            .exactOptional(),
        }),
      ),
    ),
  getBookingsCancelReasons: oc
    .route({
      method: 'GET',
      path: '/bookings/cancel-reasons',
      tags: ['Booking services'],
      summary: '/bookings/cancel-reasons',
      description:
        'Retrieves a dictionary of unique identification codes (`cancellationReasonCode`) and their associated natural-language descriptions (`cancellationReasonText`).\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/cancel-reasons`\n',
      successDescription: 'Success',
    })
    .output(z.array(CancellationReasonsResponseSchema)),
  postBookingsBookingReferenceCancel: oc
    .route({
      method: 'POST',
      path: '/bookings/{booking-reference}/cancel',
      tags: ['Booking services'],
      summary: '/bookings/{booking-reference}/cancel',
      description:
        'Submits a cancellation request for the specified booking\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/bookings/{booking-reference}/cancel`\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        'booking-reference': z.string(),
        reasonCode: z
          .string()
          .meta({
            description:
              'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
            examples: ['Customer_Service.I_canceled_my_entire_trip'],
          })
          .exactOptional(),
      }),
    )
    .output(CancelBookingResponseSchema),
  getBookingsBookingReferenceCancelQuote: oc
    .route({
      method: 'GET',
      path: '/bookings/{booking-reference}/cancel-quote',
      tags: ['Booking services'],
      summary: '/bookings/{booking-reference}/cancel-quote',
      description:
        'Retrieves a quote for the cancellation of a booking\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/bookings/{booking-reference}/cancel-quote`\n',
      successDescription: 'Success',
    })
    .input(z.object({ 'booking-reference': z.string() }))
    .output(CancelBookingQuoteResponseSchema),
  getHealthCheck: oc
    .route({
      method: 'GET',
      path: '/health/check',
      tags: ['General services'],
      summary: '/health/check',
      description:
        'Health check\nUse this service to determine whether the Viator API is presently online and that your API key is valid. You should receive a response identical to the example shown. If you have not yet received an API key, please request one from your business development partner. If you have not yet signed up as a Viator merchant partner and would like to, please visit our [distribution partner website](https://www.viator.com/distribution-partners?mcid=58463#api-solutions)."\n',
      successDescription: 'Success',
    })
    .output(
      z.object({
        allGood: z
          .boolean()
          .nullable()
          .meta({ description: '**indicator**: `true` signifies health' })
          .exactOptional(),
        capiOk: z
          .boolean()
          .nullable()
          .meta({ description: '**indicator**: `true` signifies health' })
          .exactOptional(),
        dbOk: z
          .boolean()
          .nullable()
          .meta({ description: '**indicator**: `true` signifies health' })
          .exactOptional(),
        memcachedOk: z
          .boolean()
          .nullable()
          .meta({ description: '**indicator**: `true` signifies health' })
          .exactOptional(),
        message: z
          .string()
          .nullable()
          .meta({
            description:
              '**natural-language description** of any issues regarding the health of the API',
          })
          .exactOptional(),
      }),
    ),
  postMerchantCancellation: oc
    .route({
      method: 'POST',
      path: '/merchant/cancellation',
      tags: ['Deprecated services'],
      summary: '/merchant/cancellation',
      description:
        'Cancel a booking\n**Note**: This service has been replaced by the [cancellationReasons](#operation/cancellationReasons), [bookingQuote](#operation/bookingQuote) and [cancelBooking](#operation/cancelBooking) endpoints\n',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        cancelItems: z
          .array(
            z.object({
              cancelCode: z
                .string()
                .meta({
                  description:
                    '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                  examples: ['82'],
                })
                .exactOptional(),
              cancelDescription: z
                .string()
                .meta({
                  description:
                    '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                  examples: [''],
                })
                .exactOptional(),
              distributorItemRef: z
                .string()
                .meta({
                  description: '**alphanumeric reference code** of the distributor item',
                  examples: ['JdpItin001'],
                })
                .exactOptional(),
              itemId: z
                .int()
                .meta({
                  description: '**numeric identifier** of item to cancel in itinerary',
                  examples: [330056],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: '**array** of objects detailing itinerary items to cancel' })
          .exactOptional(),
        distributorRef: z
          .string()
          .meta({
            description:
              '**itinerary reference identifier** (partner defined) for the booking to cancel',
            examples: ['Jdp122'],
          })
          .exactOptional(),
        itineraryId: z
          .int()
          .meta({ description: '**numeric identifier** for the itinerary', examples: [1234655] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              cancelItems: z
                .array(
                  z.object({
                    cancellationResponseDescription: z
                      .string()
                      .meta({
                        description: 'See Response codes table',
                        examples: ['No further action required'],
                      })
                      .exactOptional(),
                    cancellationResponseStatusCode: z
                      .string()
                      .meta({
                        description:
                          'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                        examples: ['Confirmed'],
                      })
                      .exactOptional(),
                    distributorItemRef: z
                      .string()
                      .meta({
                        description: '**alphanumeric reference code** of the distributor item',
                        examples: ['ItinItemRef012'],
                      })
                      .exactOptional(),
                    itemId: z
                      .string()
                      .meta({
                        description: '**numeric identifier** of the item to cancel',
                        examples: ['600088255'],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: '**array** of items to be cancelled' })
                .exactOptional(),
              distributorRef: z
                .string()
                .meta({
                  description: '**reference code** for the distributor',
                  examples: ['ItinRef012'],
                })
                .exactOptional(),
              itineraryId: z
                .int()
                .meta({
                  description: '**numeric** identifier for the itinerary',
                  examples: [3331605],
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    ),
  getProduct: oc
    .route({
      method: 'GET',
      path: '/product',
      tags: ['Product services'],
      summary: '/product',
      description:
        'Get product information\nThis service provides all product details required for a product display page, as well as information required for price checks and booking, such as: \n- age bands\n- tour grades\n- language options \n- booking questions\n- hotel pickup flags\n\n**currencyCode (in query):** \n- use this parameter to specify the currency in which product pricing should be displayed\n- the default currency is the currency of your account; or, if you have multi-currency enabled, US dollars\n- "multi-currency" allows pricing and booking in various currencies - please speak to the business development team if you\'d like this enabled\n- **Note**: you will be billed in the currency in which the booking was made\n\n**Product photos**\n\n&lt;mark&gt;**&lt;u&gt;Update 13 Feb 2020&lt;/u&gt;**: All supplier-provided photos for the selected product are now available in the `productPhotos` array in this endpoint\'s response. Previously, only two supplier-provided photos were available – one in the `productPhotos` array and one in `thumbnailHiResURL`. &lt;/mark&gt;\n\n**Videos**\n\n- Videos are no longer provided via this API\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        currencyCode: z.string().exactOptional(),
        sortOrder: z
          .enum(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'])
          .exactOptional(),
        voucherOption: z.enum(['VOUCHER_PAPER_ONLY', 'VOUCHER_E']).exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
        excludeTourGradeAvailability: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .object({
              additionalInfo: z
                .array(z.string())
                .meta({
                  description:
                    '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
                })
                .exactOptional(),
              admission: z
                .string()
                .nullable()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              ageBands: z
                .array(
                  z.object({
                    adult: z
                      .boolean()
                      .meta({
                        description:
                          '**indicator**: `true` if *this* age band describes adults (not children)',
                      })
                      .exactOptional(),
                    ageFrom: z
                      .int()
                      .meta({
                        description:
                          '**numeric lower age limit** of the age range defined by *this* age band',
                      })
                      .exactOptional(),
                    ageTo: z
                      .int()
                      .meta({
                        description:
                          '**numeric upper age limit** of the age range included in *this* age band',
                      })
                      .exactOptional(),
                    bandId: BandIdSchema.exactOptional(),
                    count: z
                      .int()
                      .meta({
                        description:
                          '**number** of participants in *this* age band required to book the product',
                      })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({
                        description:
                          '**natural-language description** (singular) of *this* age band',
                      })
                      .exactOptional(),
                    pluralDescription: z
                      .string()
                      .meta({
                        description: '**natural-language description** (plural) of *this* age band',
                      })
                      .exactOptional(),
                    sortOrder: z
                      .int()
                      .meta({ description: '**sort order** for *this* age band object' })
                      .exactOptional(),
                    treatAsAdult: z
                      .boolean()
                      .meta({
                        description:
                          '**indicator**: `true` if members of this age band are considered to be adults',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '**array** of age band objects detailing the age bands available for *this* product\n  \n- **note**: only the age bands listed here can book this product using the [/booking/book](#operation/bookingBook) service\n',
                })
                .exactOptional(),
              allTravellerNamesRequired: z
                .boolean()
                .meta({
                  description:
                    '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
                })
                .exactOptional(),
              applePassSupported: z
                .boolean()
                .meta({ description: '**indicator**: `true` if Apple Wallet is supported' })
                .exactOptional(),
              available: z.boolean().meta({ description: 'ignore (Viator only)' }).exactOptional(),
              bookingEngineId: BookingEngineIdSchema.exactOptional(),
              bookingQuestions: z
                .array(
                  z.object({
                    message: z
                      .string()
                      .meta({
                        description:
                          '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                      })
                      .exactOptional(),
                    questionId: z
                      .int()
                      .meta({
                        description:
                          '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                      })
                      .exactOptional(),
                    required: z
                      .boolean()
                      .meta({
                        description:
                          '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                      })
                      .exactOptional(),
                    sortOrder: z
                      .int()
                      .meta({ description: '**sort order** for *this* booking question' })
                      .exactOptional(),
                    stringQuestionId: z
                      .string()
                      .meta({
                        description:
                          '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                      })
                      .exactOptional(),
                    subTitle: z
                      .string()
                      .meta({
                        description:
                          '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                      })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({
                        description:
                          '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              catIds: z
                .array(z.int())
                .meta({
                  description:
                    '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                })
                .exactOptional(),
              city: z
                .string()
                .meta({
                  description: '**name** of city or destination that *this* product operates in',
                })
                .exactOptional(),
              code: z
                .string()
                .meta({ description: '**unique alphanumeric identifier** of *this* product' })
                .exactOptional(),
              country: z
                .string()
                .meta({
                  description:
                    '**natural-language name** of the country in which *this* product operates',
                })
                .exactOptional(),
              currencyCode: z
                .string()
                .meta({
                  description: "**currency** in which to display *this* product's pricing details",
                })
                .exactOptional(),
              departurePoint: z
                .string()
                .meta({
                  description:
                    "**HTML-formatted natural-language description** of *this* product's departure location",
                })
                .exactOptional(),
              departureTime: z
                .string()
                .meta({
                  description:
                    "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
                })
                .exactOptional(),
              departureTimeComments: z
                .string()
                .meta({
                  description:
                    '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
                })
                .exactOptional(),
              description: z
                .string()
                .meta({
                  description:
                    '**HTML-formatted natural-language description** of *this* product (extended)',
                })
                .exactOptional(),
              destinationId: z
                .int()
                .meta({
                  description:
                    '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
                })
                .exactOptional(),
              duration: z
                .string()
                .meta({
                  description: "**natural-language description** of *this* product's duration",
                })
                .exactOptional(),
              essential: z
                .string()
                .nullable()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              exclusions: z
                .array(z.string())
                .meta({
                  description:
                    '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
                })
                .exactOptional(),
              highlights: z
                .int()
                .nullable()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              hotelPickup: z
                .boolean()
                .meta({
                  description:
                    "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
                })
                .exactOptional(),
              inclusions: z
                .array(z.string())
                .meta({
                  description:
                    '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
                })
                .exactOptional(),
              itinerary: z
                .string()
                .meta({
                  description:
                    '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
                })
                .exactOptional(),
              location: z
                .string()
                .meta({
                  description:
                    "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
                })
                .exactOptional(),
              mapURL: z
                .string()
                .nullable()
                .meta({ description: "**URL** of this product's map (usually an image)" })
                .exactOptional(),
              maxTravellerCount: z
                .int()
                .meta({
                  description:
                    '**maximum number of travelers** allowed per-booking for *this* product',
                })
                .exactOptional(),
              merchantCancellable: z
                .boolean()
                .meta({
                  description:
                    'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                })
                .exactOptional(),
              merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
              merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema.exactOptional(),
              merchantTermsAndConditions: z
                .object({
                  amountRefundable: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                    })
                    .exactOptional(),
                  cancellationFromTourDate: z
                    .array(
                      z.object({
                        dayRangeMax: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              '**number** of days prior to the tour start date that *this* policy window begins',
                          })
                          .exactOptional(),
                        dayRangeMin: z
                          .int()
                          .meta({
                            description:
                              '**number** of days prior to the tour start date that *this* policy window ends',
                          })
                          .exactOptional(),
                        percentageRefundable: z
                          .int()
                          .meta({
                            description:
                              '**percentage** of total price refundable if cancelled within *this* time window',
                          })
                          .exactOptional(),
                        policyEndTimestamp: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                          })
                          .exactOptional(),
                        policyStartTimestamp: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  merchantTermsAndConditionsType: z
                    .int()
                    .meta({
                      description:
                        '**numeric identifier** for the merchant terms and conditions type for *this* product',
                    })
                    .exactOptional(),
                  termsAndConditions: z
                    .string()
                    .meta({
                      description:
                        '**natural-language description** of the terms and conditions for *this* product',
                    })
                    .exactOptional(),
                })
                .nullable()
                .exactOptional(),
              onRequestPeriod: OnRequestPeriodSchema.exactOptional(),
              onSale: OnSaleSchema.exactOptional(),
              operates: z
                .string()
                .meta({
                  description:
                    "**HTML-formatted natural-language description** of *this* product's operation frequency",
                })
                .exactOptional(),
              panoramaCount: z
                .int()
                .meta({
                  description: '**number** of panoramic images available for *this* product',
                })
                .exactOptional(),
              pas: z.object({}).meta({ description: 'ignore (Viator only)' }).exactOptional(),
              passengerAttributes: z
                .array(
                  z.object({
                    customAttribute_kgs: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    customAttribute_lbs: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    errorMissingMessage: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    errorValidationMessage: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    questionId: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    required: z
                      .boolean()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                    title: z.string().meta({ description: 'ignore (Viator only)' }).exactOptional(),
                    validateType: z
                      .string()
                      .meta({ description: 'ignore (Viator only)' })
                      .exactOptional(),
                  }),
                )
                .nullable()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              photoCount: z
                .int()
                .meta({ description: '**number** of user photos available for *this* product' })
                .exactOptional(),
              price: PriceSchema.exactOptional(),
              priceFormatted: PriceFormattedSchema.exactOptional(),
              primaryDestinationId: z
                .int()
                .meta({
                  description:
                    "**unique numeric identifier** of *this* product's primary destination",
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
                .meta({
                  description:
                    '**URL-formatted name** of the destination in which *this* product is located',
                })
                .exactOptional(),
              primaryGroupId: z
                .string()
                .nullable()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              productPhotos: z
                .array(
                  z.object({
                    caption: z
                      .string()
                      .meta({ description: '**natural-language caption** for *this* photo' })
                      .exactOptional(),
                    photoURL: z
                      .string()
                      .meta({ description: '**URL** of *this* photo' })
                      .exactOptional(),
                    supplier: z
                      .string()
                      .meta({
                        description: '**natural-language name** of the supplier of *this* photo',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    '**array** of image objects detailing images available for *this* product',
                })
                .exactOptional(),
              productUrlName: z
                .string()
                .meta({ description: '**URL-formatted name** of *this* product' })
                .exactOptional(),
              rating: RatingSchema.exactOptional(),
              ratingCounts: RatingCountsSchema.exactOptional(),
              region: z
                .string()
                .meta({
                  description:
                    '**natural-language name** of the region in which *this* product operates',
                })
                .exactOptional(),
              returnDetails: z
                .string()
                .meta({
                  description:
                    "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
                })
                .exactOptional(),
              reviewCount: ReviewCountSchema.exactOptional(),
              reviews: ReviewsSchema.exactOptional(),
              rrp: RrpSchema.exactOptional(),
              rrpFormatted: RrpFormattedSchema.exactOptional(),
              salesPoints: z
                .array(z.string())
                .meta({
                  description:
                    'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
                })
                .exactOptional(),
              savingAmount: SavingAmountSchema.exactOptional(),
              savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
              shortDescription: z
                .string()
                .meta({
                  description: '**natural-language description** (shortened) of *this* product',
                })
                .exactOptional(),
              shortTitle: z
                .string()
                .meta({ description: '**natural-language title** (shortened) of *this* product' })
                .exactOptional(),
              specialOffer: SpecialOfferSchema.exactOptional(),
              specialOfferAvailable: SpecialOfferAvailableSchema.exactOptional(),
              specialReservation: z
                .boolean()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              specialReservationDetails: z
                .string()
                .nullable()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              sslSupported: z
                .boolean()
                .meta({ description: 'ignore (Viator only)' })
                .exactOptional(),
              subCatIds: z
                .array(z.int())
                .meta({
                  description:
                    '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                })
                .exactOptional(),
              supplierCode: z
                .string()
                .meta({
                  description: "**unique identification code** of *this* product's supplier",
                })
                .exactOptional(),
              supplierName: z
                .string()
                .meta({ description: "**name** of *this* product's supplier" })
                .exactOptional(),
              thumbnailHiResURL: z
                .string()
                .meta({
                  description: "**URL** of *this* product's high-resolution thumbnail image",
                })
                .exactOptional(),
              thumbnailURL: z
                .string()
                .meta({ description: "**URL** for *this* product's thumbnail image" })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: '**natural-language title** of *this* product' })
                .exactOptional(),
              tourGrades: z
                .array(
                  z.object({
                    currencyCode: z
                      .string()
                      .meta({
                        description:
                          "**currency code** of the currency *this* product's tour grades prices are shown in",
                      })
                      .exactOptional(),
                    defaultLanguageCode: z
                      .string()
                      .meta({
                        description:
                          '**language code** of the standard language for *this* tour grade',
                      })
                      .exactOptional(),
                    gradeCode: z
                      .string()
                      .meta({
                        description: '**unique alphanumeric identifier** of *this* tour grade',
                      })
                      .exactOptional(),
                    gradeDepartureTime: z
                      .string()
                      .meta({
                        description: '**departure time** for *this* tour grade if available',
                      })
                      .exactOptional(),
                    gradeDescription: z
                      .string()
                      .meta({
                        description: '**natural-language description** of *this* tour grade',
                      })
                      .exactOptional(),
                    gradeTitle: z
                      .string()
                      .meta({
                        description: '**natural-language description** of *this* tour grade',
                      })
                      .exactOptional(),
                    langServices: z
                      .record(z.string(), z.string())
                      .meta({
                        description:
                          '**dictionary** of language service codes and their natural-language descriptors',
                      })
                      .exactOptional(),
                    merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
                    merchantNetPriceFromFormatted:
                      MerchantNetPriceFromFormattedSchema.exactOptional(),
                    priceFrom: z
                      .number()
                      .meta({
                        description:
                          '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    priceFromFormatted: z
                      .string()
                      .meta({
                        description:
                          '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      })
                      .exactOptional(),
                    sortOrder: z
                      .int()
                      .meta({ description: '**sort order** of *this* tour grade' })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: '**array** of tour grade objects available for *this* product',
                })
                .exactOptional(),
              tourGradesAvailable: z
                .boolean()
                .meta({
                  description:
                    '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
                })
                .exactOptional(),
              translationLevel: TranslationLevelSchema.exactOptional(),
              userPhotos: z
                .array(PhotoObjectSchema)
                .meta({ description: '**array** of user photo objects' })
                .exactOptional(),
              videoCount: z
                .int()
                .meta({
                  description: 'ignore (Viator only) – videos are not available to partners',
                })
                .exactOptional(),
              videos: z
                .string()
                .nullable()
                .meta({
                  description: 'ignore (Viator only) – videos are not available to partners',
                })
                .exactOptional(),
              voucherOption: z
                .string()
                .meta({
                  description:
                    '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
                })
                .exactOptional(),
              voucherRequirements: z
                .any()
                .meta({
                  description:
                    '**natural-language description** of any requirements pertaining to the use of the voucher',
                })
                .exactOptional(),
              webURL: WebURLSchema.exactOptional(),
            })
            .meta({ description: '**object** containing product details' })
            .exactOptional(),
        }),
      ),
    ),
  getProductPhotos: oc
    .route({
      method: 'GET',
      path: '/product/photos',
      tags: ['Product services'],
      summary: '/product/photos',
      description: 'Get photos of a product submitted by users',
      successDescription: 'Success',
    })
    .input(
      z.object({
        topX: z.string().exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(PhotoObjectSchema)
            .meta({ description: '**array** of photo objects' })
            .exactOptional(),
        }),
      ),
    ),
  getProductReviews: oc
    .route({
      method: 'GET',
      path: '/product/reviews',
      tags: ['Product services'],
      summary: '/product/reviews',
      description:
        'Get user-submitted reviews of a product\n\n**Note**: \n- The number of reviews that you can obtain via this service will depend on whether your account is limited in terms of the number of reviews you are entitled to receive. \n- The number of reviews available through this service is given in the `reviewCount` element in the response from [/product](#operation/product)\n- Please speak to your account manager if you wish to receive more reviews. If your account is not limited, you will be able to receive all available reviews for this product.\n- Only reviews in the language specified in the Accept-Language request header will be returned\n\n**Example:** "Get the first three reviews for product `5010SYDNEY` sorted by rating in ascending order":\n\n```javascript\nhttps://viatorapi.sandbox.viator.com/service/product/reviews?sortOrder=REVIEW_RATING_A&amp;topX=1-3&amp;code=5010SYDNEY&amp;showUnavailable=false\n```\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sortOrder: z
          .enum(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'])
          .exactOptional(),
        topX: z.string().exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(ReviewObjectSchema)
            .meta({ description: '**array** of review objects' })
            .exactOptional(),
        }),
      ),
    ),
  postSearchFreetext: oc
    .route({
      method: 'POST',
      path: '/search/freetext',
      tags: ['Product services'],
      summary: '/search/freetext',
      description:
        'Free text search\n- This service provides a **free text search across all products and destinations**\n- The `text` parameter is required\n- **Note:** results include a type indicator (`type`) that you can use to display each result appropriately based on its content\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        currencyCode: z
          .string()
          .meta({
            description:
              '**currency code** for the currency in which to display product pricing information',
          })
          .exactOptional(),
        destId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
          })
          .exactOptional(),
        searchTypes: z
          .array(z.enum(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION']))
          .meta({
            description:
              '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
          })
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        text: z.string().meta({ description: '**text** to search for' }).exactOptional(),
        topX: TopXSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(SearchFreetextResponseSchema)
            .meta({ description: '**array** of search results' })
            .exactOptional(),
        }),
      ),
    ),
  postSearchProducts: oc
    .route({
      method: 'POST',
      path: '/search/products',
      tags: ['Product services'],
      summary: '/search/products',
      description:
        'Search for products\nThis service is used to search for products based on various criteria; such as:\n* the destination (locale) in which it operates\n* its association with a tourist attraction\n* its category and/or subcategory\n* the time period during which it operates\nThe fields you include in the request body for this service determine the kind of search that will be performed.\n\n**&lt;u&gt;Note&lt;/u&gt;**: \n\n* You can search **EITHER** by destination (`destId`) **OR** by attraction-link (`seoId`), but not both.\n* The destination identifier (`destId`) can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service.\n* The category (`catId`) and subcategory (`subCatId`) identifiers can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service.\n* The attraction identifier (`seoId`) can be retrieved from the [/taxonomy/attractions](#operation/taxonomyAttractions) service.\n\n**&lt;u&gt;Examples&lt;/u&gt;**:\n\n**Search by destination**:\n\n* E.g., "Top ten highest-rated yoga classes operating in Las Vegas:\n```javascript\n{\n    "destId": 684,\n    "subCatId": 26052,\n    "sortOrder": "REVIEW_AVG_RATING_D",\n    "topX": "1-3"\n}\n```\n\n**Search by attraction-link**:\n\n* E.g., "Products related to Everglades National Park operating 21-26 May 2019 in order of descending price":\n```javascript\n{\n    "seoId": 1115,\n    "sortOrder": "PRICE_FROM_D",\n    "topX": "1-3"\n}\n```\n\n**&lt;u&gt;\'Freesale-only\' merchants&lt;/u&gt;**:\n- Merchants with a "freesale only" key *must* pass `startDate` and `endDate` to this service to retrieve a list of all available \'freesale\' products (and \'freesale/on-request\' products that are currently \'freesale\') in the destination. \n- E.g., the following request body will result in \'freesale/on-request\' products within their on-request period not appearing in the results from this service. \n```javascript\n{\n    "destId": 684,\n    "startDate": "2020-02-21",\n    "endDate": "2020-03-21",\n    "sortOrder": "PRICE_FROM_D",\n    "topX": "1-3"\n}\n```\n\n- If `startDate` and `endDate` are omitted, \'freesale/on-request\' products that are presently within their on-request period may appear to be available to customers, but won\'t be available at the time of booking.\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        catId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({ description: '**currency** in which to display product prices' })
          .exactOptional(),
        destId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
          })
          .exactOptional(),
        endDate: z
          .string()
          .meta({
            description:
              "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
          })
          .exactOptional(),
        seoId: z
          .string()
          .meta({
            description:
              '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
          })
          .exactOptional(),
        sortOrder: z
          .enum([
            'TOP_SELLERS',
            'REVIEW_AVG_RATING_A',
            'REVIEW_AVG_RATING_D',
            'PRICE_FROM_A',
            'PRICE_FROM_D',
          ])
          .meta({
            description:
              '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
          })
          .exactOptional(),
        startDate: z
          .string()
          .meta({
            description:
              "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
          })
          .exactOptional(),
        subCatId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
          })
          .exactOptional(),
        topX: TopXSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                admission: z
                  .string()
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                available: z
                  .boolean()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                bookingEngineId: BookingEngineIdSchema.exactOptional(),
                catIds: z
                  .array(z.int())
                  .meta({
                    description:
                      '**list** of unique numeric category identifiers for *this* product\n- the `categoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                  })
                  .exactOptional(),
                code: z
                  .string()
                  .meta({ description: '**unique alphanumeric identifier** of *this* product' })
                  .exactOptional(),
                currencyCode: z
                  .string()
                  .meta({
                    description:
                      "**indicator** of the currency in which *this* product's prices are displayed",
                    examples: ['EUR'],
                  })
                  .exactOptional(),
                duration: z
                  .string()
                  .meta({
                    description:
                      '**natural-language description** of the duration of *this* product',
                  })
                  .exactOptional(),
                essential: z
                  .string()
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                merchantCancellable: z
                  .boolean()
                  .meta({
                    description:
                      'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                  })
                  .exactOptional(),
                merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
                merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema.exactOptional(),
                onRequestPeriod: OnRequestPeriodSchema.exactOptional(),
                onSale: OnSaleSchema.exactOptional(),
                panoramaCount: z
                  .int()
                  .meta({
                    description: '**number** of panoramic images available for *this* product',
                  })
                  .exactOptional(),
                pas: z
                  .object({})
                  .nullable()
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
                    description:
                      "**unique numeric identifier** of *this* product's primary destination",
                  })
                  .exactOptional(),
                primaryDestinationName: z
                  .string()
                  .meta({
                    description:
                      "**natural-language name** of *this* product's primary destination",
                  })
                  .exactOptional(),
                primaryDestinationUrlName: z
                  .string()
                  .meta({
                    description: "**URL-formatted name** of *this* product's primary destination",
                  })
                  .exactOptional(),
                primaryGroupId: z
                  .int()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                productUrlName: z
                  .string()
                  .meta({ description: '**URL-formatted name** of *this* product' })
                  .exactOptional(),
                rating: RatingSchema.exactOptional(),
                reviewCount: ReviewCountSchema.exactOptional(),
                rrp: RrpSchema.exactOptional(),
                rrpformatted: RrpFormattedSchema.exactOptional(),
                savingAmount: SavingAmountSchema.exactOptional(),
                savingAmountFormated: SavingAmountFormatedSchema.exactOptional(),
                shortDescription: z
                  .string()
                  .meta({
                    description:
                      '**HTML-formatted natural-language description** of *this* product',
                  })
                  .exactOptional(),
                shortTitle: z
                  .string()
                  .meta({
                    description:
                      '**short natural-language title** of *this* product (for use when there is a need to conserve space)',
                  })
                  .exactOptional(),
                sortOrder: z
                  .int()
                  .meta({ description: '**sort order** for *this* product' })
                  .exactOptional(),
                specialOfferAvailable: z
                  .boolean()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                specialReservation: z
                  .boolean()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                specialReservationDetails: z
                  .string()
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                sslSupported: z.any().meta({ description: 'ignore (Viator only)' }).exactOptional(),
                subCatIds: z
                  .array(z.int())
                  .meta({
                    description:
                      '**list** of unique numeric subcategory identifiers for *this* product\n- the `subcategoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                  })
                  .exactOptional(),
                supplierCode: z
                  .string()
                  .meta({
                    description:
                      "**unique identifier** of *this* product's supplier in text string format",
                  })
                  .exactOptional(),
                supplierName: z
                  .string()
                  .meta({
                    description: "**natural-language name** of *this* product's supplier",
                    examples: ['V Theater Group, LLC'],
                  })
                  .exactOptional(),
                thumbnailHiResURL: z
                  .string()
                  .meta({
                    description: '**URL** for the high resolution thumbnail for *this* product',
                  })
                  .exactOptional(),
                thumbnailURL: z
                  .string()
                  .meta({ description: "**URL** for *this* product's thumbnail image" })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ description: '**natural-language title** of *this* product' })
                  .exactOptional(),
                translationLevel: TranslationLevelSchema.exactOptional(),
                uniqueShortDescription: z
                  .string()
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                videoCount: z
                  .int()
                  .meta({
                    description: 'ignore (Viator only) – videos are not available to partners',
                  })
                  .exactOptional(),
                webURL: WebURLSchema.exactOptional(),
              }),
            )
            .meta({ description: '**array** of product objects' })
            .exactOptional(),
        }),
      ),
    ),
  postSearchProductsCodes: oc
    .route({
      method: 'POST',
      path: '/search/products/codes',
      tags: ['Product services'],
      summary: '/search/products/codes',
      description:
        "Search by product code\n- This service returns an array of products given an array of product identifiers that is useful for wishlist / shopping cart / user account display \n- **Note**: requesting an inactive or non-existent product code will return `0`, `null` and blank values (as per the 'invalid_product' example).\n",
      successDescription: 'Success',
    })
    .input(
      z.object({
        currencyCode: z
          .string()
          .meta({
            description: '**currency code** for the currency in which to display product pricing',
          })
          .exactOptional(),
        productCodes: z
          .array(z.string())
          .meta({ description: '**array** of product codes to search for' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                admission: z
                  .string()
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                bookingEngineId: BookingEngineIdSchema.exactOptional(),
                catIds: z
                  .array(z.int())
                  .meta({
                    description:
                      '**list** of category identifiers *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                  })
                  .exactOptional(),
                code: z
                  .string()
                  .meta({ description: '**unique alphanumeric identifier** of *this* product' })
                  .exactOptional(),
                currencyCode: z
                  .string()
                  .meta({
                    description: "**currency** in which *this* product's pricing is displayed",
                  })
                  .exactOptional(),
                duration: z
                  .string()
                  .meta({
                    description: "**natural-language description** of *this* product's duration",
                  })
                  .exactOptional(),
                essential: z
                  .string()
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                merchantCancellable: z
                  .boolean()
                  .meta({
                    description:
                      'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                  })
                  .exactOptional(),
                merchantNetPriceFrom: MerchantNetPriceFromSchema.exactOptional(),
                merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema.exactOptional(),
                onRequestPeriod: OnRequestPeriodSchema.exactOptional(),
                onSale: OnSaleSchema.exactOptional(),
                panoramaCount: z
                  .int()
                  .meta({
                    description: '**number** of panoramic images available for *this* product',
                  })
                  .exactOptional(),
                pas: z
                  .object({})
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                photoCount: z
                  .int()
                  .meta({ description: '**number** of user photos published for *this* product' })
                  .exactOptional(),
                price: PriceSchema.exactOptional(),
                priceFormatted: z
                  .string()
                  .meta({
                    description:
                      "**currency-formatted suggested sell 'from' price** of *this* product",
                  })
                  .exactOptional(),
                primaryDestinationId: z
                  .int()
                  .meta({
                    description:
                      "**unique numeric identifier** of *this* product's primary destination",
                  })
                  .exactOptional(),
                primaryDestinationName: z
                  .string()
                  .meta({
                    description:
                      "**natural-language name** of *this* product's primary destination",
                  })
                  .exactOptional(),
                primaryGroupId: z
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
                  .meta({
                    description: '**natural-language description** of *this* product (short)',
                    examples: [
                      "Enjoy a fun filled day out, the whole family can enjoy Manly SEA LIFE Sanctuary! You'll see a vast array of marine life and meet some of Australia's most deadly animals. Learn all about these animals during the daily live shows and guided tours. The expert staff will share stories, interesting facts and answer all of your questions about these often misunderstood creatures.",
                    ],
                  })
                  .exactOptional(),
                shortTitle: z
                  .string()
                  .meta({ description: '**natural-language title** (shortened) of *this* product' })
                  .exactOptional(),
                sortOrder: z
                  .int()
                  .meta({ description: '**sort order** for *this* search result' })
                  .exactOptional(),
                specialOfferAvailable: z
                  .boolean()
                  .meta({
                    description:
                      "**indicator**: `true` if a special offer is available for *this* product. If `true`, this means that the `specialOffer` field in the response from the [/product] service will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'",
                  })
                  .exactOptional(),
                specialReservation: z
                  .boolean()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                specialReservationDetails: z
                  .string()
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                subCatIds: z
                  .array(z.int())
                  .meta({
                    description:
                      '**list** of subcategory identifiers that *this* product falls under \n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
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
                  .meta({
                    description: "**URL** for *this* product's high-resolution thumbnail image",
                  })
                  .exactOptional(),
                thumbnailURL: z
                  .string()
                  .meta({ description: "**URL** for *this* product's thumbnail image" })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ description: '**natural-language title** of *this* product' })
                  .exactOptional(),
                translationLevel: TranslationLevelSchema.exactOptional(),
                uniqueShortDescription: z
                  .string()
                  .nullable()
                  .meta({ description: 'ignore (Viator only)' })
                  .exactOptional(),
                videoCount: z
                  .int()
                  .meta({
                    description: 'ignore (Viator only) – videos are not available to partners',
                  })
                  .exactOptional(),
                webURL: WebURLSchema.exactOptional(),
              }),
            )
            .meta({ description: '**array** of product objects' })
            .exactOptional(),
        }),
      ),
    ),
  postTaxonomyAttractions: oc
    .route({
      method: 'POST',
      path: '/taxonomy/attractions',
      tags: ['Taxonomy services'],
      summary: '/taxonomy/attractions',
      description:
        "Get attractions\n- Retrieves a list of attractions (things like the Eiffel Tower or Empire State Building) and their associated unique numeric identifiers\n- The attraction's identifier (`seoId`) can be used as a means of searching for available products; for example, in the [/search/products](#operation/searchProducts) service.\n",
      successDescription: 'Success',
    })
    .input(
      z.object({
        destId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of the destination in which to search for attractions',
          })
          .exactOptional(),
        sortOrder: z
          .enum([
            'SEO_PUBLISHED_DATE_D',
            'SEO_PUBLISHED_DATE_A',
            'SEO_REVIEW_AVG_RATING_D',
            'SEO_REVIEW_AVG_RATING_A',
            'SEO_ALPHABETICAL',
          ])
          .meta({
            description:
              '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
          })
          .exactOptional(),
        topX: TopXSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                attractionCity: z
                  .string()
                  .meta({ description: '**name** of the city in which the attraction is located' })
                  .exactOptional(),
                attractionLatitude: z
                  .number()
                  .meta({ description: "**latitude component** of the attraction's location" })
                  .exactOptional(),
                attractionLongitude: z
                  .number()
                  .meta({ description: "**longitude component** of the attraction's location" })
                  .exactOptional(),
                attractionState: z
                  .string()
                  .meta({ description: '**name** of the state in which the attraction is located' })
                  .exactOptional(),
                attractionStreetAddress: z
                  .string()
                  .meta({ description: '**street address** of the attraction' })
                  .exactOptional(),
                destinationId: z
                  .int()
                  .meta({
                    description:
                      '**unique numeric identifier** of the the destination associated with the attraction',
                  })
                  .exactOptional(),
                pageUrlName: z
                  .string()
                  .meta({ description: '**URL-formatted title** of the attraction page' })
                  .exactOptional(),
                photoCount: z
                  .int()
                  .meta({ description: '**number** of user photos published for the attraction' })
                  .exactOptional(),
                primaryDestinationId: z
                  .int()
                  .meta({
                    description:
                      "**unique numeric identifier** of the attraction's primary destination",
                  })
                  .exactOptional(),
                primaryDestinationName: z
                  .string()
                  .meta({
                    description:
                      "**natural-language name** of the attraction's primary destination",
                  })
                  .exactOptional(),
                primaryDestinationUrlName: z
                  .string()
                  .meta({
                    description:
                      '**URL-formatted name** of the destination associated with *this* attraction',
                  })
                  .exactOptional(),
                productCount: z
                  .int()
                  .meta({ description: '**number** of products associated with the attraction' })
                  .exactOptional(),
                publishedDate: z
                  .string()
                  .meta({
                    description:
                      '**conventionally-formatted date** on which the attraction was listed',
                  })
                  .exactOptional(),
                rating: z
                  .number()
                  .meta({ description: '**average user rating** of the attraction' })
                  .exactOptional(),
                seoId: z
                  .int()
                  .meta({
                    description:
                      '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
                  })
                  .exactOptional(),
                sortOrder: z
                  .int()
                  .meta({ description: '**sort order** of *this* listing' })
                  .exactOptional(),
                thumbnailHiResURL: z
                  .string()
                  .meta({
                    description: "**URL** for the attraction's high-resolution thumbnail image",
                  })
                  .exactOptional(),
                thumbnailURL: z
                  .string()
                  .meta({ description: "**URL** the attraction's thumbnail image" })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ description: '**natural-language title** of the attraction' })
                  .exactOptional(),
                webURL: WebURLSchema.exactOptional(),
              }),
            )
            .meta({ description: '**array** of attraction objects' })
            .exactOptional(),
        }),
      ),
    ),
  getTaxonomyCategories: oc
    .route({
      method: 'GET',
      path: '/taxonomy/categories',
      tags: ['Taxonomy services'],
      summary: '/taxonomy/categories',
      description:
        'Get all product categories\n- Retrieves a list of product categories for a destination that can be used as a means of filtering when searching for products using the [/search/products](/#operation/searchProducts) service\n- This service can be used to get a list of all categories and subcategories for a destination by including its `destId`, or you can omit the `destId` to get a list of all categories and subcategories\n- **Note:** If no `destId` is passed, `productCount` and `thumbnailURL` will be `null` as they are destination-specific fields\n',
      successDescription: 'Success',
    })
    .input(
      z.object({
        destId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                groupName: z
                  .string()
                  .meta({
                    description: '**natural-language name** of *this* product category',
                    examples: ['Air, Helicopter and Balloon Tours'],
                  })
                  .exactOptional(),
                groupUrlName: z
                  .string()
                  .meta({ description: '**URL-formatted name** of *this* product category' })
                  .exactOptional(),
                id: z
                  .int()
                  .meta({
                    description: '**unique numeric identifier** for the category',
                    examples: [1],
                  })
                  .exactOptional(),
                productCount: z
                  .int()
                  .meta({
                    description:
                      '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
                    examples: [47],
                  })
                  .exactOptional(),
                subcategories: z
                  .array(
                    z.object({
                      categoryId: z
                        .int()
                        .meta({
                          description: '**unique numeric identifier** of *this* product category',
                          examples: [1],
                        })
                        .exactOptional(),
                      sortorder: z
                        .int()
                        .meta({
                          description:
                            '**sort order** (suggested) of the subcategory within the category',
                          examples: [1],
                        })
                        .exactOptional(),
                      subCategoryUrlName: z
                        .string()
                        .meta({
                          description: '**URL-formatted name** of *this* product subcategory',
                        })
                        .exactOptional(),
                      subcategoryId: z
                        .int()
                        .meta({
                          description:
                            '**unique numeric identifier** of *this* product subcategory',
                          examples: [1],
                        })
                        .exactOptional(),
                      subcategoryName: z
                        .string()
                        .meta({
                          description: '**natural-language name** of *this* product subcategory',
                          examples: ['Air Tours'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: '**array** of subcategory objects' })
                  .exactOptional(),
                thumbnailURL: z
                  .string()
                  .meta({
                    description:
                      "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
                    examples: [
                      'http://cache.graphicslib.viator.com/graphicslib-prelive/thumbs154x109/2280/SITours/grand-canyon-all-american-helicopter-tour-in-las-vegas-115053.jpg',
                    ],
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: '**array** of category data objects' })
            .exactOptional(),
        }),
      ),
    ),
  getTaxonomyDestinations: oc
    .route({
      method: 'GET',
      path: '/taxonomy/destinations',
      tags: ['Taxonomy services'],
      summary: '/taxonomy/destinations',
      description:
        'Get details of all destinations supported by this API\n- Retrieves all the country taxonomy/city nodes as a flat list\n- Returns a complete list of Viator destinations, including destination names and parent identifiers\n- Used to provide navigation through drill down lists or combo boxes\n',
      successDescription: 'Success',
    })
    .output(
      z.intersection(
        BasicErrorModelSchema,
        z.object({
          data: z
            .array(
              z.object({
                defaultCurrencyCode: z
                  .string()
                  .meta({
                    description: '**currency code** for the currency in which pricing is displayed',
                  })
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
                    description:
                      "**unique numeric identifier** of the destination's parent destination",
                  })
                  .exactOptional(),
                selectable: z
                  .boolean()
                  .meta({ description: 'ignore - (Viator only)' })
                  .exactOptional(),
                sortOrder: z
                  .int()
                  .meta({ description: '**sort order** for this response' })
                  .exactOptional(),
                timeZone: z
                  .string()
                  .meta({ description: '**time zone** of the destination' })
                  .exactOptional(),
              }),
            )
            .meta({ description: '**array** of destination objects' })
            .exactOptional(),
        }),
      ),
    ),
}
