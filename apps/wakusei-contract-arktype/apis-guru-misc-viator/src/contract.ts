import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'currencyCode?': type('string').describe(
          "**currency** in which to display product pricing\n- default: `'USD'`\n",
        ),
        'endDate?': type('string').describe(
          '**end date** of the date range to search within (must be in the future)',
        ),
        'numAdults?': type('number.integer').describe(
          '**number of adult travelers** who wish to participate\n- default: `1`\n',
        ),
        'productCodes?': type('string[]').describe(
          '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
        ),
        'startDate?': type('string').describe(
          '**start date** of the date range to search within (must be in the future)',
        ),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'admission?': type('string').describe('ignore (Viator only)'),
              'available?': type('boolean').describe('ignore (Viator only)'),
              'bookingEngineId?': BookingEngineIdSchema,
              'catIds?': type('number.integer[]').describe(
                '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'code?': type('string').describe(
                '**unique alphanumeric identifier** of *this* product',
              ),
              'currencyCode?': CurrencyCodeSchema,
              'duration?': type('string').describe(
                "**natural-language description** of *this* product's duration",
              ),
              'essential?': type('string').describe('ignore (Viator only)'),
              'merchantCancellable?': type('boolean').describe(
                'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              ),
              'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
              'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
              'onRequestPeriod?': OnRequestPeriodSchema,
              'onSale?': OnSaleSchema,
              'panoramaCount?': type('number.integer').describe(
                '**number** of panoramic images available for *this* product',
              ),
              'pas?': type({
                'incompleteQuote?': type('boolean').describe('ignore (Viator only)'),
                'productCode?': type('string').describe(
                  '**unique alphanumeric identifier** of *this* product',
                ),
                'removedChildAges?': type('string[]').describe('ignore (Viator only)'),
                'tourGrades?': type({
                  '[string]': type({
                    'availDates?': type(
                      type({
                        'dateList?': type('string').describe(
                          '**list of dates** on which *this* tour grade is available formatted according to the example',
                        ),
                        'priceFrom?': type('string').describe(
                          '**lowest sale price** for *this* tour grade formatted according to the example',
                        ),
                        'priceQuote?': type({
                          'generalRetailPrice?': type('string').describe(
                            '**general retail price** of *this* tour grade formatted according to the example',
                          ),
                          'merchantNetPrice?': type('string').describe('ignore (Viator only)'),
                          'retailPrice?': type('string').describe(
                            '**retail price** of *this* tour grade formatted according to the example',
                          ),
                        }).describe('**pricing object** for *this* tour grade'),
                      }),
                    )
                      .array()
                      .describe(
                        '**array of objects** with availability and pricing information for *this* tour grade',
                      ),
                    'bookingEngine?': type('string').describe(
                      '**booking modality specifier** for *this* tour grade',
                    ),
                    'description?': type('string').describe(
                      '**natural-language description** of *this* tour grade',
                    ),
                    'languageServices?': type({ '[string]': 'unknown[]' }).describe(
                      '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                    ),
                    'sapi?': type('boolean').describe('ignore (Viator only)'),
                    'title?': type('string').describe(
                      '**natural-language title** of *this* tour grade',
                    ),
                    'tourGradeCode?': type('string').describe(
                      '**alphanumeric identifier** for *this* tour grade',
                    ),
                  }),
                }).describe(
                  '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                ),
                'travellerMix?': type('string').describe(
                  '**alphanumeric code** indicating the combination of adults and children being enquired about',
                ),
              }).describe(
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
              'productUrlName?': type('string').describe(
                '**URL-formatted name** of *this* product',
              ),
              'rating?': RatingSchema,
              'reviewCount?': ReviewCountSchema,
              'rrp?': RrpSchema,
              'rrpFormatted?': RrpFormattedSchema,
              'savingAmount?': SavingAmountSchema,
              'savingAmountFormated?': SavingAmountFormatedSchema,
              'shortDescription?': type('string').describe(
                '**natural-language description** (short) of *this* product',
              ),
              'shortTitle?': type('string').describe(
                '**natural-language title (shortened)** of *this* product',
              ),
              'sortOrder?': type('number.integer').describe('**sort order** of this result object'),
              'specialOfferAvailable?': SpecialOfferAvailableSchema,
              'specialReservation?': type('boolean').describe('ignore (Viator only)'),
              'specialReservationDetails?': type('string').describe('ignore (Viator only)'),
              'sslSupported?': type('boolean').describe('ignore (Viator only)'),
              'subCatIds?': type('number.integer[]').describe(
                '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'supplierCode?': type('string').describe(
                "**unique identifier** of *this* product's supplier",
              ),
              'supplierName?': type('string').describe(
                "**natural-language name** of *this* product's supplier",
              ),
              'thumbnailHiResURL?': type('string').describe(
                "**URL** of *this* product's high resolution thumbnail image",
              ),
              'thumbnailURL?': type('string').describe(
                "**URL** of *this* product's thumbnail image",
              ),
              'title?': type('string').describe('**natural-language title** of *this* product'),
              'translationLevel?': TranslationLevelSchema,
              'uniqueShortDescription?': type('string').describe(
                '**natural-language description** of *this* product',
              ),
              'videoCount?': type('number.integer').describe(
                'ignore (Viator only) – videos are not available to partners\n',
              ),
              'webURL?': WebURLSchema,
            }),
          )
            .array()
            .describe('**array** of product objects'),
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
      type({
        'ageBands?': type(
          type({
            'bandId?': AgeBandIdSchema,
            'count?': type('number.integer').describe('**number of people** in *this* age band'),
          }),
        )
          .array()
          .describe(
            '**array of objects** specifying the age bands by which to to filter search results',
          ),
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display tour grade pricing information',
        ),
        'month?': type('string').describe(
          '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
        ),
        'productCode?': type('string').describe(
          '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
        ),
        'year?': type('string').describe(
          '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
        ),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'availability?': type(
              type({
                'available?': type('boolean').describe(
                  '**indicator** - `true` if *this* tour grade is available to book',
                ),
                'bookingDate?': type('string').describe(
                  '**date** on which *this* tour grade is available to be booked',
                ),
                'currencyCode?': type('string').describe(
                  '**currency code** of the currency in which product pricing is displayed',
                ),
                'gradeCode?': type('string').describe(
                  '**alphanumeric identifier** for *this* tour grade',
                ),
                'merchantNetPrice?': type('number').describe(
                  '**numeric merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'merchantNetPriceFormatted?': type('string').describe(
                  '**currency-formatted merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'retailPrice?': type('number').describe(
                  '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'retailPriceFormatted?': type('string').describe(
                  '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'sortOrder?': type('number.integer').describe(
                  '**sort order** of this tour grade availability object',
                ),
                'unavailableReason?': type('string').describe(
                  '**natural-language explanation** as to why *this* tour grade is not available to be booked',
                ),
              }),
            )
              .array()
              .describe('**array** of tour grade availability objects'),
            'firstAvailableDate?': type('string').describe(
              '**first available date** (in plain text format) for the tour grade',
            ),
            'lastAvailableDate?': type('string').describe(
              '**last available date** for the tour grade',
            ),
            'productCode?': type('string').describe(
              '**unique alphanumeric identifer** of the product that was specified in the request',
            ),
          }).describe(
            '**object** detailing available tourgrades for the specified age bands and date range for this product',
          ),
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
    .input(type({ 'productCode?': type('string') }))
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({ '[string]': 'string[]' }).describe(
            "**dictionary** of month identifiers (e.g., `'2018-12'`) to an array of days-of-the-month (text) specifying which days of the specified month *this* product is available to be booked\"\n- **Note**: see response sample for object structure\n",
          ),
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
      type({
        'ageBands?': type(
          type({
            'bandId?': BandIdSchema,
            'count?': type('number.integer').describe(
              '**numeric count** of number of travelers in *this* age band',
            ),
          }),
        )
          .array()
          .describe('**array** of ageBand objects'),
        'bookingDate?': type('string').describe(
          '**date** to enquire about available tour grades for *this* product (must be in the future)',
        ),
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display pricing information',
        ),
        'productCode?': 'string',
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'ageBands?': type('unknown[]').describe(
                '**array** of age band objects describing the age bands and respective passenger counts allowed to book *this* tour grade; `null` if `ageBandsRequired` is filled and `available` is `false`',
              ),
              'ageBandsRequired?': type(
                type(
                  type({
                    'bandId?': BandIdSchema,
                    'maximumCountRequired?': type('number.integer').describe(
                      '**maximum number** of passengers from *this* age band allowable for *this* tour grade',
                    ),
                    'minimumCountRequired?': type('number.integer').describe(
                      '**minimum number** of passengers from *this* age band required for *this* tour grade',
                    ),
                  }),
                ).array(),
              )
                .array()
                .describe(
                  '**array of arrays** of age band objects describing the traveler mixes eligible to book *this* tour grade; `null` if `ageBands` is filled and `available` is `true`\n- **note**: multiple objects; structure will depend on available tour grades – see response sample for an example, but the exact result you receive will differ\n',
                ),
              'available?': type('boolean').describe(
                '**indicator** - `true` if this tour grade is available to be booked according to the traveler mix specified',
              ),
              'bookingDate?': type('string').describe(
                '**date** on which *this* tour grade operates',
              ),
              'currencyCode?': type('string').describe(
                "**currency code for the specified currency** (will be `'ERROR'` if `available` is `false`)",
              ),
              'defaultLanguageCode?': type('string').describe(
                '**language code for standard langauge** for *this* product',
              ),
              'gradeCode?': type('string').describe(
                '**alphanumeric identifier** of *this* tour grade',
              ),
              'gradeDepartureTime?': type('string').describe('**time** of *this* product'),
              'gradeDescription?': type('string').describe(
                '**natural-language description** of the tour grade',
              ),
              'gradeTitle?': type('string').describe(
                '**natural-language title** of the tour grade',
              ),
              'langServices?': type({}).describe(
                '**object** detailing language services available for *this* product** (will be `null` if `available` is `false`)',
              ),
              'merchantNetPrice?': type('number').describe(
                '**numeric merchant net rate** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
              ),
              'merchantNetPriceFormatted?': type('string').describe(
                '**currency-formatted merchant net rate** for *this* tour grade\n**Note**: will be empty if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
              ),
              'retailPrice?': type('number').describe(
                '**numeric suggested retail price** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
              ),
              'retailPriceFormatted?': type('string').describe(
                "**currency-formatted suggested retail price** for *this* tour grade\n**Note**: (will be '' if `available` is `false`)\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
              ),
              'sortOrder?': type('number.integer').describe(
                '**sort order** for *this* tour grade availability object',
              ),
              'unavailableReason?': type('string').describe(
                '**enum specifier of reason for product unavailability** (will be `null` if `available` is `true`)',
              ),
            }),
          ).array(),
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
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display pricing details',
        ),
        'month?': type('string').describe(
          '**month of year** (as text) by which to filter results (must be in the future)',
        ),
        'productCode?': type('string').describe(
          '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
        ),
        'year?': type('string').describe(
          '**year** (as text) by which to filter results (must be in the future)',
        ),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'bookingMonth?': type('string').describe(
              '**month of year** (as text) by which to filter results',
            ),
            'dates?': type(
              type({
                'bookingDate?': type('string').describe(
                  '**date** on which *this* product operates',
                ),
                'callForLastMinAvailability?': type('boolean').describe('ignore (Viator only)'),
                'sortOrder?': type('number.integer').describe(
                  '**sort order** for *this* tour grade pricing object',
                ),
                'tourGrades?': type(
                  type({
                    'gradeCode?': type('string').describe(
                      '**alphanumeric identifier** of the tour grade',
                    ),
                    'gradeTitle?': type('string').describe('**title of tour grade**'),
                    'pricingMatrix?': type(
                      type({
                        'ageBandPrices?': type(
                          type({
                            'bandId?': BandIdSchema,
                            'maximumCountRequired?': type('number.integer').describe(
                              '**maximum number** of participants allowed for *this* tour grade',
                            ),
                            'minimumCountRequired?': type('number.integer').describe(
                              '**minimum number** of participants required for *this* tour grade',
                            ),
                            'prices?': type(
                              type({
                                'currencyCode?': type('string').describe(
                                  '**currency code** of the currency in which pricing details are displayed',
                                ),
                                'merchantNetPrice?': type('number').describe(
                                  '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                                'merchantNetPriceFormatted?': type('string').describe(
                                  '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                                'minNoOfTravellersRequiredForPrice?': 'number.integer',
                                'price?': type('number').describe(
                                  '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                                'priceFormatted?': type('string').describe(
                                  '**currency-formatted suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                                'sortOrder?': type('number.integer').describe(
                                  '**sort order** *this* pricing detail object',
                                ),
                              }),
                            )
                              .array()
                              .describe('**array** of pricing detail objects'),
                            'sortOrder?': type('number.integer').describe(
                              '**sort order** for *this* tour grade',
                            ),
                          }),
                        )
                          .array()
                          .describe('**array** of pricing objects by age band'),
                        'bookingDate?': type('string').describe(
                          '**date** on which *this* product operates',
                        ),
                        'pricingUnit?': type('string').describe(
                          '**natural-language description** of the pricing mode\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                        ),
                        'sortOrder?': type('number.integer').describe(
                          '**sort order** for *this* pricing object',
                        ),
                      }),
                    )
                      .array()
                      .describe('**array of pricing objects** for *this* tour grade'),
                    'sortOrder?': type('number.integer').describe(
                      '**sort order** for *this* tour grade pricing object',
                    ),
                  }),
                )
                  .array()
                  .describe('**array** of tour grade pricing information objects'),
              }),
            )
              .array()
              .describe(
                '**array of tour grade pricing objects** each detailing availability on a single day',
              ),
            'pricingUnit?': type('string').describe(
              '**natural-language label** for the pricing terms of this tour grade\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
            ),
          }),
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
      type({
        'booker?': type({
          'cellPhone?': type('string').describe(
            '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
          ),
          'cellPhoneCountryCode?': type('string').describe(
            '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
          ),
          'email?': type('string').describe('**email address** of the primary contact'),
          firstname: type('string').describe('**first name** of the primary contact\n'),
          'homePhone?': type('string').describe('**phone number** (home) of the primary contact'),
          surname: type('string').describe('**surname** of the primary contact'),
          'title?': type('string').describe('**title** of the primary contact'),
        }).describe(
          "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
        ),
        'currencyCode?': type('string').describe(
          '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
        ),
        'demo?': type('boolean').describe(
          '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
        ),
        'items?': type(
          type({
            'bookingQuestionAnswers?': type(
              type({
                'answer?': type('string').describe(
                  '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                ),
                'questionId?': type('number.integer').describe(
                  '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                ),
              }),
            )
              .array()
              .describe(
                '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
              ),
            'hotelId?': type('string').describe(
              '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
            ),
            'languageOptionCode?': type('string').describe(
              '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
            ),
            'partnerItemDetail?': type({
              'distributorItemRef?': type('string').describe(
                "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
              ),
            }).describe('**object** containing partner details at a per-item level'),
            'pickupPoint?': type('string').describe(
              "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
            ),
            'productCode?': type('string').describe(
              '**unique alphanumeric identifier** of the product to be booked',
            ),
            'specialRequirements?': type('string').describe(
              '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
            ),
            'tourGradeCode?': type('string').describe(
              "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
            ),
            'travelDate?': type('string').describe(
              '**date** of travel for the item in format yyyy-mm-dd',
            ),
            'travellers?': type(
              type({
                'bandId?': BandIdSchema,
                'firstname?': type('string').describe('**first name** of *this* traveller'),
                'leadTraveller?': type('boolean').describe(
                  '**indicator**: `true` if this traveler is the lead traveler',
                ),
                'surname?': type('string').describe('**surname** of *this* traveler'),
                'title?': type('string').describe(
                  "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                ),
              }),
            )
              .array()
              .describe(
                '**array** of traveler names, details and whether they are the lead traveller',
              ),
          }),
        )
          .array()
          .describe('**array** of items to be booked'),
        'partnerDetail?': type({
          'distributorRef?': type('string').describe(
            "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
          ),
        }).describe(
          'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
        ),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'bookerEmail?': type('string').describe(
              '**email address** of the entity that made *this* booking',
            ),
            'bookingDate?': type('string').describe('**date** of *this* booking'),
            'bookingStatus?': BookingStatusItinerarySchema,
            'currencyCode?': type('string').describe(
              '**currency code** of the currency in which *this* booking was made',
            ),
            'distributorRef?': type('string').describe('ignore (Viator only)'),
            'exchangeRate?': type('number.integer').describe('ignore (Viator only)'),
            'hasVoucher?': type('boolean').describe('ignore (Viator only)'),
            'itemSummaries?': type(
              type({
                'applePassSupported?': type('boolean').describe(''),
                'barcodeOption?': type('string').describe(
                  'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                ),
                'barcodeType?': type('string').describe(
                  '**alphanumeric code** specifying the type of barcode',
                ),
                'bookingEngineId?': BookingEngineIdResponseSchema,
                'bookingStatus?': BookingStatusItemSchema,
                'currencyCode?': type('string').describe(
                  '**currency code** for the currency in which pricing is displayed for *this* item',
                ),
                'departsFrom?': type('string').describe(
                  "**natural-language description** of *this* item's departure location",
                ),
                'departurePoint?': type('string').describe(
                  "**natural-language description** of *this* item's departure point",
                ),
                'departurePointAddress?': type('string').describe(
                  "**HTML-formatted address** of *this* item's departure point",
                ),
                'departurePointDirections?': type('string').describe(
                  "**natural-language description** of directions regarding *this* item's departure point",
                ),
                'destId?': type('number.integer').describe(
                  '**unique numeric identifer** of the destination of *this* item',
                ),
                'distributorItemRef?': type('string').describe('ignore (Viator only)'),
                'hoursConfirmed?': type('string').describe(
                  'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                ),
                'itemId?': type('number.integer').describe('**numeric identifer** of *this* item'),
                'itineraryId?': type('number.integer').describe('Ignore (Viator only)'),
                'languageServicesCode?': type('string').describe(
                  '**code** for the language that this product operates in',
                ),
                'lastRetailPrice?': type('number').describe(
                  '**numeric merchant net rate** of *this* item',
                ),
                'lastRetailPriceFormatted?': type('string').describe(
                  '**currency-formatted merchant net rate** of *this* item',
                ),
                'leadTravellerFirstname?': type('string').describe(
                  '**first name** of the lead traveler',
                ),
                'leadTravellerSurname?': type('string').describe(
                  '**surname** of the lead traveler',
                ),
                'leadTravellerTitle?': type('string').describe(
                  "**title** of the lead traveler's name",
                ),
                'merchantCancellable?': type('boolean').describe(
                  'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                ),
                'merchantNetPrice?': type('number').describe(
                  '**numeric merchant net rate** for *this* item"\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'merchantNetPriceFormatted?': type('string').describe(
                  '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'merchantTermsAndConditions?': type({
                  'amountRefundable?': type('string').describe(
                    '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                  ),
                  'cancellationFromTourDate?': type(
                    type({
                      'dayRangeMax?': type('number.integer').describe(
                        '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                      ),
                      'dayRangeMin?': type('number.integer').describe(
                        '**number** of days prior to the tour start date that *this* policy window ends',
                      ),
                      'percentageRefundable?': type('number.integer').describe(
                        '**percentage** of total price refundable if cancelled within *this* time window',
                      ),
                      'policyEndTimestamp?': type('number.integer').describe(
                        '**Unix timestamp** giving the exact time the policy ends',
                      ),
                      'policyStartTimestamp?': type('number.integer').describe(
                        '**Unix timestamp** giving the exact time the policy commences',
                      ),
                    }),
                  )
                    .array()
                    .describe('**array** of cancellation policy objects'),
                  'termsAndConditions?': type('string').describe(
                    '**natural-language description** of the terms and conditions for *this* product',
                  ),
                }),
                'obfsId?': type('number.integer').describe('ignore (Viator only)'),
                'passbooks?': type('string').describe('ignore (Viator only)'),
                'pickupHotelId?': type('string').describe('**identifer** for the pick-up hotel'),
                'pickupHotelName?': type('string').describe(
                  '**natural-language name** of the pick-up hotel',
                ),
                'price?': type('number').describe(
                  '**numeric merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'priceFormatted?': type('string').describe(
                  '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'priceUSD?': type('number').describe('**numeric merchant total price** in USD'),
                'productCode?': type('string').describe(
                  '**unique alphanumeric identifier** of *this* product',
                ),
                'productPulledDown?': type('boolean').describe('ignore (Viator only)'),
                'productTitle?': type('string').describe(
                  '**natural-language title** of *this* product',
                ),
                'productWidgetList?': type('string').describe('ignore (Viator only)'),
                'rulesApplied?': type('string').describe('ignore (Viator only)'),
                'savingAmount?': SavingAmountSchema,
                'savingAmountFormated?': SavingAmountFormatedSchema,
                'sortOrder?': type('number.integer').describe(
                  '**sort order** of *this* item summary',
                ),
                'startingTime?': type('string').describe('**starting time** of this product'),
                'supplierName?': type('string').describe(
                  "**natural-language name** of *this* product's supplier",
                ),
                'supplierPhoneNumber?': type('string').describe(
                  "**telephone number** of *this* product's supplier",
                ),
                'termsAndConditions?': type({}).describe('ignore (Viator only)'),
                'tourGradeCode?': type('string').describe('**identifer** of *this* tour grade'),
                'tourGradeDescription?': type('string').describe(
                  '**natural-language description** of *this* tour grade',
                ),
                'travelDate?': type('string').describe('**date** of travel'),
                'travellerAgeBands?': type(
                  type({
                    'ageBandId?': AgeBandIdSchema,
                    'count?': type('number.integer').describe(
                      '**numeric** number of travelers in *this* age band',
                    ),
                    'description?': type('string').describe(
                      '**natural-language description** (singular) of *this* age band',
                    ),
                    'pluralDescription?': type('string').describe(
                      '**natural-language description** (plural) of *this* age band',
                    ),
                    'sortOrder?': type('number.integer').describe(
                      '**sort order** for *this* age band',
                    ),
                  }),
                )
                  .array()
                  .describe('**array** of objects detailing the traveler age bands'),
                'voucherKey?': type('string').describe(
                  'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                ),
                'voucherOption?': type('string').describe('ignore (Viator only)'),
                'voucherRequirements?': type('string').describe(
                  '**natural-language description** of the requirements pertaining to this voucher',
                ),
                'voucherURL?': type('string').describe(
                  '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                ),
                'vouchers?': type('string').describe('ignore (Viator only)'),
              }),
            )
              .array()
              .describe('**array** of item summaries'),
            'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
            'omniPreRuleList?': type('string').describe('ignore (Viator only)'),
            'paypalRedirectURL?': type('string').describe('ignore (Viator only)'),
            'rulesApplied?': type('string').describe('ignore (Viator only)'),
            'securityToken?': type('string').describe('ignore (Viator only)'),
            'sortOrder?': type('number.integer').describe('**sort order** for *this* object'),
            'totalPrice?': type('number').describe(
              '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            ),
            'totalPriceFormatted?': type('string').describe(
              '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            ),
            'totalPriceUSD?': type('number').describe(
              '**numeric merchant total price** of *this* booking in USD',
            ),
            'userId?': type('string').describe('ignore (Viator only)'),
            'voucherKey?': type('string').describe(
              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
            ),
            'voucherURL?': type('string').describe(
              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
            ),
          }),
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
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display pricing details',
        ),
        'items?': type(
          type({
            'productCode?': type('string').describe(
              '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
            ),
            'tourGradeCode?': type('string').describe(
              '**alphanumeric identifier** for the tour grade for which to calculate the total price',
            ),
            'travelDate?': type('string').describe(
              '**date** for which to calculate the total price (must be in the future)',
            ),
            'travellers?': type(type({ 'bandId?': BandIdSchema }))
              .array()
              .describe(
                '**array of objects** detailing the age bands for which to calculate the total price',
              ),
          }),
        )
          .array()
          .describe('**array** of travel detail objects'),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'currencyCode?': type('string').describe(
              '**specifier of the currency** in which pricing details are displayed',
            ),
            'hasPromoCode?': type('boolean').describe('ignore (Viator only)'),
            'itinerary?': type({
              'bookerEmail?': type('string').describe('ignore (Viator only)'),
              'bookingDate?': type('string').describe('**date** of *this* booking'),
              'bookingStatus?': BookingStatusItinerarySchema,
              'currencyCode?': type('string').describe(
                '**specifier** of the currency in which pricing details are displayed',
              ),
              'distributorRef?': type('string').describe('ignore (Viator only)'),
              'exchangeRate?': type('number.integer').describe('ignore (Viator only)'),
              'hasVoucher?': type('boolean').describe('ignore (Viator only)'),
              'itemSummaries?': type(
                type({
                  'applePassSupported?': type('boolean').describe('ignore (Viator only)'),
                  'barcodeOption?': type('string').describe(
                    'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                  ),
                  'barcodeType?': type('string').describe(
                    '**alphanumeric specifier** of the barcode type',
                  ),
                  'bookingEngineId?': BookingEngineIdResponseSchema,
                  'bookingStatus?': BookingStatusItemSchema,
                  'currencyCode?': type('string').describe(
                    '**currency code** for the currency in which pricing details are displayed',
                  ),
                  'departsFrom?': type('string').describe(
                    "**natural-language description** of *this* item's general departure location",
                  ),
                  'departurePoint?': type('string').describe(
                    "**HTML-formatted description** of *this* product's departure location(s)",
                  ),
                  'departurePointAddress?': type('string').describe(
                    "**HTML-formatted description** of *this* product's departure address",
                  ),
                  'departurePointDirections?': type('string').describe(
                    "**HTML-formatted descriptive notes** about *this* product's departure location",
                  ),
                  'destId?': type('number.integer').describe(
                    '**unique numeric id** of the destination associated with *this* product',
                  ),
                  'distributorItemRef?': type('string').describe('ignore (Viator only)'),
                  'hoursConfirmed?': type('number.integer').describe(
                    'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                  ),
                  'itemId?': type('number.integer').describe('ignore (Viator only)'),
                  'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                  'languageServicesLanguageCode?': type('string').describe('ignore (Viator only)'),
                  'lastRetailPrice?': type('number').describe('ignore (Viator only)'),
                  'lastRetailPriceFormatted?': type('string').describe(
                    '**currency-formatted most recent retail price** for *this* item',
                  ),
                  'leadTravellerFirstname?': type('string').describe('ignore (Viator only)'),
                  'leadTravellerSurname?': type('string').describe('ignore (Viator only)'),
                  'leadTravellerTitle?': type('string').describe(
                    "**title** of the lead traveler's name",
                  ),
                  'merchantCancellable?': type('boolean').describe(
                    'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                  ),
                  'merchantNetPrice?': type('number').describe(
                    '**numeric merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  ),
                  'merchantNetPriceFormatted?': type('string').describe(
                    '**currency-formatted merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  ),
                  'obfsId?': type('number.integer').describe('ignore (Viator only)'),
                  'passbooks?': type('string').describe('ignore (Viator only)'),
                  'pickupHotelId?': type('number.integer').describe('ignore (Viator only)'),
                  'pickupHotelName?': type('string').describe('ignore (Viator only)'),
                  'price?': type('number').describe(
                    '**numeric suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                  ),
                  'priceFormatted?': type('string').describe(
                    '**currency-formatted suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  ),
                  'priceUSD?': type('number').describe(
                    '**numeric price of *this* product** in USD',
                  ),
                  'productCode?': type('string').describe(
                    '**unique alphanumeric identifier** of *this* product',
                  ),
                  'productPulledDown?': type('boolean').describe('ignore (Viator only)'),
                  'productTitle?': type('string').describe(
                    '**natural-language title** of *this* product',
                  ),
                  'productWidgetList?': type('string').describe('ignore (Viator only)'),
                  'rulesApplied?': type('string[]').describe(
                    '**array** of rules applied to *this* item',
                  ),
                  'savingAmount?': SavingAmountSchema,
                  'savingAmountFormated?': SavingAmountFormatedSchema,
                  'sortOrder?': type('number.integer').describe(
                    '**sort-order** of *this* item summary',
                  ),
                  'startingTime?': type('string').describe(
                    "**starting time** of the tour in the supplier's local time zone",
                  ),
                  'supplierName?': type('string').describe(
                    "**natural-language name** of *this* product's supplier",
                  ),
                  'supplierPhoneNumber?': type('string').describe(
                    '**telephone number** of the supplier',
                  ),
                  'termsAndConditions?': type('string').describe('ignore (Viator only)'),
                  'tourGradeCode?': type('string').describe(
                    '**alphanumeric specifier** of the tour grade',
                  ),
                  'tourGradeDescription?': type('string').describe(
                    "**natural-language description** of *this* item's tour grade",
                  ),
                  'travelDate?': type('string').describe(
                    "**date** on which *this* product will operate (in the supplier's local time zone)",
                  ),
                  'travellerAgeBands?': type(
                    type({
                      'ageBandId?': AgeBandIdSchema,
                      'count?': type('number.integer').describe(
                        '**number of travelers in *this* age band',
                      ),
                      'description?': type('string').describe(
                        '**natural-language** description (singular) of *this* age band',
                      ),
                      'pluralDescription?': type('string').describe(
                        '**natural-language** description (plural) of *this* age band',
                      ),
                      'sortOrder?': type('number.integer').describe(
                        '**sort order** for *this* age band',
                      ),
                    }),
                  )
                    .array()
                    .describe('**array** of age-band objects'),
                  'voucherKey?': type('string').describe(
                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                  ),
                  'voucherOption?': type('string').describe(
                    '**alphanumeric specifier** of the relevant voucher option',
                  ),
                  'voucherRequirements?': type('string').describe(
                    '**natural-language description** of the voucher requirements for this tour (**note:** Should agree with value in `voucherOption` field)',
                  ),
                  'voucherURL?': type('string').describe(
                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                  ),
                  'vouchers?': type('string').describe('ignore (Viator only)'),
                }),
              )
                .array()
                .describe('**array** of item summaries'),
              'itineraryId?': type('number.integer').describe(
                '**numeric identifier** for *this* order',
              ),
              'omniPreRuleList?': type('number.integer').describe('ignore (Viator only)'),
              'paypalRedirectURL?': type('string').describe('ignore (Viator only)'),
              'rulesApplied?': type('string[]').describe('ignore (Viator only)'),
              'securityToken?': type('string').describe('ignore (Viator only)'),
              'sortOrder?': type('number.integer').describe('**sort order** for *this* itinerary'),
              'totalPrice?': type('number').describe(
                '**numeric total price (total)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
              ),
              'totalPriceFormatted?': type('string').describe(
                '**currency-formatted total price (including transaction fee)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
              ),
              'totalPriceUSD?': type('number').describe(
                '**numeric total price** of *this* order in USD',
              ),
              'userId?': type('number.integer').describe('ignore (Viator only)'),
              'voucherKey?': type('string').describe(
                'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
              ),
              'voucherURL?': type('string').describe(
                '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
              ),
            }).describe('**summary results** for all itinerary items'),
            'itineraryFromPrice?': type('number').describe('ignore (Viator only)'),
            'itineraryFromPriceFormatted?': type('string').describe('ignore (Viator only)'),
            'itineraryNewPrice?': type('number').describe('ignore (Viator only)'),
            'itineraryNewPriceFormatted?': type('string').describe('ignore (Viator only)'),
            'itinerarySaving?': type('number.integer').describe('ignore (Viator only)'),
            'itinerarySavingFormatted?': type('string').describe('ignore (Viator only)'),
            'paymentGatewayInfo?': type('string').describe('ignore (Viator only)'),
            'promoCode?': type('string').describe('ignore (Viator only)'),
            'promoCodeExpired?': type('boolean').describe('ignore (Viator only)'),
            'promoCodeValid?': type('boolean').describe('ignore (Viator only)'),
            'rulesApplied?': type('string[]').describe('ignore (Viator only)'),
          }),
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
      type({
        'productCode?': type('string'),
        'destId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'address?': type('string').describe(
                '**natural-language address** of hotel pick-up point',
              ),
              'brand?': type('string').describe('ignore (Viator only)'),
              'city?': type('string').describe(
                '**natural-language name** of the destination that *this* hotel pick-up point pertains to',
              ),
              'destinationId?': type('number.integer').describe(
                '**unique numeric identifer** of the destination that *this* hotel pick-up point pertains to',
              ),
              'hotelString?': type('string').describe('ignore (Viator only)'),
              'id?': type('string').describe('**identifier** of *this* hotel pick-up point`'),
              'latitude?': type('number').describe(
                "**numeric latitude component** of *this* hotel pick-up point's geolocation",
              ),
              'longitude?': type('number').describe(
                "**numeric longitude component** of *this* hotel pick-up point's geolocation",
              ),
              'name?': type('string').describe('**natural-language name** of hotel pick-up point'),
              'notes?': type('string').describe(
                '**natural-language notes** about *this* hotel pick-up point',
              ),
              'phone?': type('string').describe('**phone number** of *this* hotel pick-up point'),
              'postcode?': type('string').describe('**post code** of *this* hotel pick-up point'),
              'productCodes?': type('string[]').describe(
                '**array** of product codes pertaining to *this* hotel pick-up point',
              ),
              'sortOrder?': type('number.integer').describe(
                '**sort-order** of *this* hotel pick-up point',
              ),
            }),
          )
            .array()
            .describe('**array** of hotel pick-up objects'),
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
      type({
        'voucherKey?': type('string'),
        'email?': type('string'),
        'itineraryOrItemId?': type('string'),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'bookerEmail?': type('string').describe(
              '**email address** of the entity that booked the tour',
            ),
            'bookingDate?': type('string').describe('**date** on which the booking was made'),
            'bookingStatus?': BookingStatusItinerarySchema,
            'currencyCode?': type('string').describe(
              '**currency code** for the currency in which pricing is displayed',
            ),
            'distributorRef?': type('string').describe('**reference code** for the distributor'),
            'exchangeRate?': type('number.integer').describe(
              '**exchange rate** applied to the pricing',
            ),
            'hasVoucher?': type('boolean').describe('**indicator**: `true` if a voucher exists'),
            'itemSummaries?': type(
              type({
                'barcodeOption?': type('string').describe(
                  'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                ),
                'barcodeType?': type('string').describe(
                  '**alphanumeric code** specifying the type of barcode',
                ),
                'bookingEngineId?': BookingEngineIdResponseSchema,
                'bookingStatus?': BookingStatusItemSchema,
                'currencyCode?': type('string').describe(
                  '**currency code** for the currency in which pricing is displayed',
                ),
                'departsFrom?': type('string').describe(
                  "**natural-language description** of *this* item's departure location",
                ),
                'departurePoint?': type('string').describe(
                  "**natural-language description** of the product's departure point",
                ),
                'departurePointAddress?': type('string').describe(
                  '**natural-language address** of the departure point for the product',
                ),
                'departurePointDirections?': type('string').describe(
                  '**natural-language description** of how to access the departure point for the product',
                ),
                'destId?': type('number.integer').describe(
                  '**unique numeric identifier** of the destination in which the product operates',
                ),
                'distributorItemRef?': type('string').describe(
                  '**alphanumeric reference code** of the distributor item',
                ),
                'hoursConfirmed?': type('number.integer').describe(
                  'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                ),
                'itemId?': type('string').describe(
                  'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                ),
                'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                'languageServicesLanguageCode?': type('string').describe(
                  '**language code** for the language that the product operates in',
                ),
                'lastRetailPrice?': type('number').describe(
                  '**currency-formatted merchant net rate** of *this* item',
                ),
                'lastRetailPriceFormatted?': type('string').describe(
                  '**currency-formatted retail price** of *this* item',
                ),
                'leadTravellerFirstname?': type('string').describe(
                  '**first name** of the lead traveler',
                ),
                'leadTravellerSurname?': type('string').describe(
                  '**surname** of the lead traveler',
                ),
                'leadTravellerTitle?': type('string').describe(
                  "**title** of the lead traveler's name",
                ),
                'merchantCancellable?': type('boolean').describe(
                  'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                ),
                'merchantNetPrice?': type('number').describe(
                  '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'merchantNetPriceFormatted?': type('string').describe(
                  '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'merchantTermsAndConditions?': type({
                  'amountRefundable?': type('string').describe(
                    '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                  ),
                  'cancellationFromTourDate?': type(
                    type({
                      'dayRangeMax?': type('number.integer').describe(
                        '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                      ),
                      'dayRangeMin?': type('number.integer').describe(
                        '**number** of days prior to the tour start date that *this* policy window ends',
                      ),
                      'percentageRefundable?': type('number.integer').describe(
                        '**percentage** of total price refundable if cancelled within *this* time window',
                      ),
                      'policyEndTimestamp?': type('number.integer').describe(
                        '**Unix timestamp** giving the exact time the policy ends',
                      ),
                      'policyStartTimestamp?': type('number.integer').describe(
                        '**Unix timestamp** giving the exact time the policy commences',
                      ),
                    }),
                  )
                    .array()
                    .describe('**array** of cancellation policy objects'),
                  'termsAndConditions?': type('string').describe(
                    '**natural-language description** of the terms and conditions for *this* product',
                  ),
                }),
                'obfsId?': type('string').describe('ignore (Viator only)'),
                'passbooks?': type('string').describe('ignore (Viator only)'),
                'price?': type('number').describe(
                  '**numeric merchant total price** of the product that was booked\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'priceFormatted?': type('string').describe(
                  '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'priceUSD?': 'number',
                'productCode?': type('string').describe(
                  '**unique alphanumeric identifier** of the product that was booked',
                ),
                'productPulledDown?': 'boolean',
                'productTitle?': type('string').describe(
                  '**natural-language description** of the product that was booked',
                ),
                'productWidgetList?': type('string').describe('ignore (Viator only)'),
                'rulesApplied?': type('string').describe('ignore (Viator only)'),
                'savingAmount?': SavingAmountSchema,
                'savingAmountFormated?': SavingAmountFormatedSchema,
                'sortOrder?': type('number.integer').describe(
                  '**sort order** of *this* item summary',
                ),
                'termsAndConditions?': type('string').describe('ignore (Viator only)'),
                'tourGradeCode?': type('string').describe(
                  '**alphanumeric identifier** of the tour grade of the product that was booked',
                ),
                'tourGradeDescription?': type('string').describe(
                  '**natural-language description** of *this* tour grade',
                ),
                'travelDate?': type('string').describe(
                  '**date** of travel for the product that was booked',
                ),
                'travellerAgeBands?': type(
                  type({
                    'ageBandId?': AgeBandIdSchema,
                    'count?': type('number.integer').describe(
                      '**number** of travelers in *this* age band',
                    ),
                    'description?': type('string').describe(
                      '**natural-language description** (singular) of *this* age band',
                    ),
                    'pluralDescription?': type('string').describe(
                      '**natural-language description** (plural) of *this* age band',
                    ),
                    'sortOrder?': type('number.integer').describe(
                      '**sort order** for *this* age band',
                    ),
                  }),
                )
                  .array()
                  .describe('**array** of age band objects'),
                'voucherKey?': type('string').describe(
                  'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                ),
                'voucherOption?': type('string').describe(
                  '**specifier** of the rules pertaining to the use of the voucher',
                ),
                'voucherRequirements?': type('string').describe(
                  '**natural-language description** of the requirements for using the voucher',
                ),
                'voucherURL?': type('string').describe(
                  '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                ),
                'vouchers?': type('string').describe('ignore (Viator only)'),
              }),
            )
              .array()
              .describe('**array** of item summary objects'),
            'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
            'rulesApplied?': type('string').describe('ignore (Viator only)'),
            'sortOrder?': type('number.integer').describe('**sort order** for the booking object'),
            'totalPrice?': type('number').describe(
              '**numeric merchant total price** for *this* booking\nFor more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            ),
            'totalPriceFormatted?': type('string').describe(
              '**currency-formatted merchant total price** of *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            ),
            'totalPriceUSD?': type('number').describe(
              '**numeric merchant total price** of this booking in USD',
            ),
            'userId?': type('string').describe('ignore (Viator only)'),
            'voucherKey?': type('string').describe(
              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
            ),
            'voucherURL?': type('string').describe(
              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
            ),
          }),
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
      type({ 'voucherKey?': type('string'), 'email?': type('string'), 'itemId?': type('string') }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'bookerEmail?': type('string').describe(
              '**email address** of the entity that booked the tour',
            ),
            'bookingDate?': type('string').describe('**date** on which the booking was made'),
            'bookingStatus?': BookingStatusItinerarySchema,
            'currencyCode?': type('string').describe(
              '**currency code** for the currency in which pricing is displayed',
            ),
            'distributorRef?': type('string').describe('**reference code** for the distributor'),
            'exchangeRate?': type('number.integer').describe('ignore (Viator only)'),
            'hasVoucher?': type('boolean').describe('**indicator**: `true` if a voucher exists'),
            'itemSummaries?': type(
              type({
                'barcodeOption?': type('string').describe(
                  'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                ),
                'barcodeType?': type('string').describe(
                  '**alphanumeric code** specifying the type of barcode',
                ),
                'bookingEngineId?': BookingEngineIdResponseSchema,
                'bookingStatus?': BookingStatusItemSchema,
                'currencyCode?': type('string').describe(
                  '**currency code** for the currency in which pricing is displayed',
                ),
                'departsFrom?': type('string').describe(
                  "**natural-language description** of *this* item's departure location",
                ),
                'departurePoint?': type('string').describe(
                  '**natural-language description** of the product departure point',
                ),
                'departurePointAddress?': type('string').describe(
                  '**natural-language address** of the departure point for the product',
                ),
                'departurePointDirections?': type('string').describe(
                  '**natural-language description** of how to access the departure point for the product',
                ),
                'destId?': type('number.integer').describe(
                  '**unique numeric identifier** of the destination in which the product operates',
                ),
                'distributorItemRef?': type('string').describe(
                  '**alphanumeric reference code** of the distributor item',
                ),
                'hoursConfirmed?': type('number.integer').describe(
                  'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                ),
                'itemId?': type('string').describe(
                  'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                ),
                'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                'languageServicesLanguageCode?': type('string').describe(
                  '**language code** for the language that the product operates in',
                ),
                'lastRetailPrice?': type('number').describe(
                  '**numeric last retail price** of *this* item',
                ),
                'lastRetailPriceFormatted?': type('string').describe(
                  '**currency-formatted retail price** of *this* item',
                ),
                'leadTravellerFirstname?': type('string').describe(
                  '**first name** of the lead traveler',
                ),
                'leadTravellerSurname?': type('string').describe(
                  '**surname** of the lead traveler',
                ),
                'leadTravellerTitle?': type('string').describe(
                  "**title** of the lead traveler's name",
                ),
                'merchantCancellable?': type('boolean').describe(
                  'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                ),
                'merchantNetPrice?': type('number').describe(
                  '**numeric merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'merchantNetPriceFormatted?': type('string').describe(
                  '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'merchantTermsAndConditions?': type({
                  'amountRefundable?': type('string').describe(
                    '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                  ),
                  'cancellationFromTourDate?': type(
                    type({
                      'dayRangeMax?': type('number.integer').describe(
                        '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                      ),
                      'dayRangeMin?': type('number.integer').describe(
                        '**number** of days prior to the tour start date that *this* policy window ends',
                      ),
                      'percentageRefundable?': type('number.integer').describe(
                        '**percentage** of total price refundable if cancelled within *this* time window',
                      ),
                      'policyEndTimestamp?': type('number.integer').describe(
                        '**Unix timestamp** giving the exact time the policy ends',
                      ),
                      'policyStartTimestamp?': type('number.integer').describe(
                        '**Unix timestamp** giving the exact time the policy commences',
                      ),
                    }),
                  )
                    .array()
                    .describe('**array** of cancellation policy objects'),
                  'termsAndConditions?': type('string').describe(
                    '**natural-language description** of the terms and conditions for *this* product',
                  ),
                }),
                'obfsId?': type('string').describe('ignore (Viator only)'),
                'passbooks?': type('string').describe('ignore (Viator only)'),
                'price?': type('number').describe(
                  '**numeric merchant total price** for the booked product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'priceFormatted?': type('string').describe(
                  '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'priceUSD?': type('number').describe(
                  '**numeric merchant total price** of the item in USD',
                ),
                'productCode?': type('string').describe(
                  '**unique alphanumeric identifier** of the product that was booked',
                ),
                'productPulledDown?': type('boolean').describe('ignore (Viator only)'),
                'productTitle?': type('string').describe(
                  '**natural-language description** of the product that was booked',
                ),
                'productWidgetList?': type('string').describe('ignore (Viator only)'),
                'rulesApplied?': type('string').describe('ignore (Viator only)'),
                'savingAmount?': SavingAmountSchema,
                'savingAmountFormated?': SavingAmountFormatedSchema,
                'sortOrder?': 'number.integer',
                'termsAndConditions?': type('string').describe('ignore (Viator only)'),
                'tourGradeCode?': type('string').describe(
                  '**alphanumeric identifier** of the tour grade of the product that was booked',
                ),
                'tourGradeDescription?': type('string').describe(
                  '**natural-language description** of *this* tour grade',
                ),
                'travelDate?': type('string').describe(
                  '**date** of travel for the product that was booked',
                ),
                'travellerAgeBands?': type(
                  type({
                    'ageBandId?': AgeBandIdSchema,
                    'count?': type('number.integer').describe(
                      '**number** of travelers in *this* age band',
                    ),
                    'description?': type('string').describe(
                      '**natural-language description** (singular) of *this* age band',
                    ),
                    'pluralDescription?': type('string').describe(
                      '**natural-language description** (plural) of *this* age band',
                    ),
                    'sortOrder?': type('number.integer').describe(
                      '**sort order** for *this* age band',
                    ),
                  }),
                )
                  .array()
                  .describe('**array** of age band objects'),
                'voucherKey?': type('string').describe(
                  'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                ),
                'voucherOption?': type('string').describe(
                  '**specifier** of the rules pertaining to the use of the voucher',
                ),
                'voucherRequirements?': type('string').describe(
                  '**natural-language description** of the requirements for using the voucher',
                ),
                'voucherURL?': type('string').describe(
                  '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                ),
                'vouchers?': type('string').describe('ignore (Viator only)'),
              }),
            )
              .array()
              .describe('**array** of item summary objects'),
            'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
            'rulesApplied?': type('string').describe('ignore (Viator only)'),
            'sortOrder?': type('number.integer').describe('**sort order** for *this* result'),
            'totalPrice?': type('number').describe(
              '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            ),
            'totalPriceFormatted?': type('string').describe(
              '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
            ),
            'totalPriceUSD?': type('number').describe(
              '**numeric merchant total price** of this booking in USD',
            ),
            'userId?': type('string').describe('ignore (Viator only)'),
            'voucherKey?': type('string').describe(
              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
            ),
            'voucherURL?': type('string').describe(
              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
            ),
          }).describe('**object** containing pricing matrix information'),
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
      type({
        'bookingDate?': type('string').describe(
          '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
        ),
        'currencyCode?': type('string').describe(
          '**currency code** of the currency in which to display pricing information',
        ),
        'productCode?': type('string').describe(
          '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
        ),
        'tourGradeCode?': type('string').describe(
          '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
        ),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'ageBandPrices?': type(
                type({
                  'bandId?': BandIdSchema,
                  'maximumCountRequired?': type('number.integer').describe(
                    '**maximum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the largest group size you are interested in making a booking for\n',
                  ),
                  'minimumCountRequired?': type('number.integer').describe(
                    '**minimum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the smallest group size you are interested in making a booking for\n',
                  ),
                  'prices?': type(
                    type({
                      'currencyCode?': type('string').describe(
                        '**currency code** for the currency in which pricing is displayed',
                      ),
                      'merchantNetPrice?': type('number').describe(
                        '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'merchantNetPriceFormatted?': type('string').describe(
                        '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'minNoOfTravellersRequiredForPrice?': type('number.integer').describe(
                        "**minimum number of travelers** that this pricing schedule can be applied to; e.g., '3' means that the price is for a group of three people or more",
                      ),
                      'price?': type('number').describe(
                        '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'priceFormatted?': type('string').describe(
                        '**currency-formatted suggested retail price** for *this* age band and the suggested sell price\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                      ),
                      'sortOrder?': type('string').describe(
                        '**sort order** for *this* pricing object',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      '**array** of prices available for *this* age band (based on the min and max count required)',
                    ),
                  'sortOrder?': type('number.integer').describe(
                    '**sort order** for *this* age band',
                  ),
                }),
              )
                .array()
                .describe('**array** of age band pricing objects'),
              'bookingDate?': type('string').describe(
                '**date** for which to retrieve pricing information',
              ),
              'pricingUnit?': type('string').describe(
                "**unit** in which pricing is calculated (currently, only 'per person' is supported)\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n",
              ),
              'sortOrder?': type('number.integer').describe(
                '**sort order** for *this* response object',
              ),
            }),
          ).array(),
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
      type({
        'bookingDateFrom?': type('string').describe(
          '**earliest date** for *this* booking (must be in the future)',
        ),
        'bookingDateTo?': type('string').describe(
          '**latest date** for *this* booking (must be in the future)',
        ),
        'distributorItemRefs?': type('string[]').describe(
          "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
        ),
        'distributorRefs?': type('string[]').describe(
          '**array** of partner-defined distributor reference identifiers',
        ),
        'itemIds?': type(type('number.integer').describe('**numeric item identifier**'))
          .array()
          .describe('**array** of item identifiers to check'),
        'leadFirstName?': type('string').describe('**first name** of the lead traveler'),
        'leadSurname?': type('string').describe('**surname** of the lead traveler'),
        'test?': type('boolean').describe(
          '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
        ),
      }).describe('**note**: all items are optional, but at least one needs to be included'),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'bookingDate?': type('string').describe('**date**: of *this* booking'),
            'bookingStatus?': BookingStatusItinerarySchema,
            'distributorRef?': type('string').describe(
              '**alphanumeric identifer** of the distributor for *this* booking',
            ),
            'itemSummaries?': type(
              type({
                'bookingStatus?': BookingStatusItemSchema,
                'distributorItemRef?': type('string').describe(
                  '**partner-defined distributor item reference identifier**',
                ),
                'itemId?': type('number.integer').describe(
                  'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                ),
                'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
                'sortOrder?': type('number.integer').describe('**sort order** for *this* item'),
                'travelDate?': type('string').describe('**date** of the booking'),
              }),
            )
              .array()
              .describe('**array** of item summary objects'),
            'itineraryId?': type('number.integer').describe('ignore (Viator only)'),
            'sortOrder?': type('number.integer').describe('**sort order** for *this* response'),
          }).describe('**object** containing booking status and details'),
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
      type({
        'bookingDateFrom?': type('string').describe(
          '**earliest date** for when the booking(s) in question were made (must be in the future)',
        ),
        'bookingDateTo?': type('string').describe(
          '**latest date** for when the booking(s) in question were made (must be in the future)',
        ),
        'distributorItemRefs?': type('string[]').describe(
          "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
        ),
        'distributorRefs?': type('string[]').describe(
          '**array** of partner-defined distributor reference identifiers',
        ),
        'itemIds?': type(type('number.integer').describe('**numeric item identifier**'))
          .array()
          .describe(
            '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
          ),
        'leadFirstName?': type('string').describe('**first name** of the lead traveler'),
        'leadSurname?': type('string').describe('**surname** of the lead traveler'),
        'test?': type('boolean').describe(
          '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
        ),
      }).describe('**note**: all items are optional, but at least one needs to be included'),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'bookingStatus?': BookingStatusItemSchema,
              'distributorItemRef?': type('string').describe(
                '**partner-defined distributor item reference identifier**',
              ),
              'itemId?': type('number.integer').describe(
                'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
              ),
            }),
          )
            .array()
            .describe('**array** containing item ids and their associated booking status object'),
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
      type({
        'leadLastName?': type('string'),
        'itemId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'embeddedResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'voucherKey?': type('string'),
        'fullHTML?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mobileVoucher?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({ 'data?': type('string').describe('**HTML-formatted** voucher content') }),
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
    .output(type(CancellationReasonsResponseSchema).array()),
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
      type({
        'booking-reference': type('string'),
        'reasonCode?': type('string').describe(
          'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
        ),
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
    .input(type({ 'booking-reference': type('string') }))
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
      type({
        'allGood?': type('boolean | null').describe('**indicator**: `true` signifies health'),
        'capiOk?': type('boolean | null').describe('**indicator**: `true` signifies health'),
        'dbOk?': type('boolean | null').describe('**indicator**: `true` signifies health'),
        'memcachedOk?': type('boolean | null').describe('**indicator**: `true` signifies health'),
        'message?': type('string | null').describe(
          '**natural-language description** of any issues regarding the health of the API',
        ),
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
      type({
        'cancelItems?': type(
          type({
            'cancelCode?': type('string').describe(
              '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
            ),
            'cancelDescription?': type('string').describe(
              '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
            ),
            'distributorItemRef?': type('string').describe(
              '**alphanumeric reference code** of the distributor item',
            ),
            'itemId?': type('number.integer').describe(
              '**numeric identifier** of item to cancel in itinerary',
            ),
          }),
        )
          .array()
          .describe('**array** of objects detailing itinerary items to cancel'),
        'distributorRef?': type('string').describe(
          '**itinerary reference identifier** (partner defined) for the booking to cancel',
        ),
        'itineraryId?': type('number.integer').describe('**numeric identifier** for the itinerary'),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'cancelItems?': type(
              type({
                'cancellationResponseDescription?': type('string').describe(
                  'See Response codes table',
                ),
                'cancellationResponseStatusCode?': type('string').describe(
                  'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                ),
                'distributorItemRef?': type('string').describe(
                  '**alphanumeric reference code** of the distributor item',
                ),
                'itemId?': type('string').describe('**numeric identifier** of the item to cancel'),
              }),
            )
              .array()
              .describe('**array** of items to be cancelled'),
            'distributorRef?': type('string').describe('**reference code** for the distributor'),
            'itineraryId?': type('number.integer').describe(
              '**numeric** identifier for the itinerary',
            ),
          }),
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
      type({
        'currencyCode?': type('string'),
        'sortOrder?': type(
          "'REVIEW_RATING_A' | 'REVIEW_RATING_D' | 'REVIEW_RATING_SUBMISSION_DATE_D'",
        ),
        'voucherOption?': type("'VOUCHER_PAPER_ONLY' | 'VOUCHER_E'"),
        'code?': type('string'),
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeTourGradeAvailability?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type({
            'additionalInfo?': type('string[]').describe(
              '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
            ),
            'admission?': type('string | null').describe('ignore (Viator only)'),
            'ageBands?': type(
              type({
                'adult?': type('boolean').describe(
                  '**indicator**: `true` if *this* age band describes adults (not children)',
                ),
                'ageFrom?': type('number.integer').describe(
                  '**numeric lower age limit** of the age range defined by *this* age band',
                ),
                'ageTo?': type('number.integer').describe(
                  '**numeric upper age limit** of the age range included in *this* age band',
                ),
                'bandId?': BandIdSchema,
                'count?': type('number.integer').describe(
                  '**number** of participants in *this* age band required to book the product',
                ),
                'description?': type('string').describe(
                  '**natural-language description** (singular) of *this* age band',
                ),
                'pluralDescription?': type('string').describe(
                  '**natural-language description** (plural) of *this* age band',
                ),
                'sortOrder?': type('number.integer').describe(
                  '**sort order** for *this* age band object',
                ),
                'treatAsAdult?': type('boolean').describe(
                  '**indicator**: `true` if members of this age band are considered to be adults',
                ),
              }),
            )
              .array()
              .describe(
                '**array** of age band objects detailing the age bands available for *this* product\n  \n- **note**: only the age bands listed here can book this product using the [/booking/book](#operation/bookingBook) service\n',
              ),
            'allTravellerNamesRequired?': type('boolean').describe(
              '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
            ),
            'applePassSupported?': type('boolean').describe(
              '**indicator**: `true` if Apple Wallet is supported',
            ),
            'available?': type('boolean').describe('ignore (Viator only)'),
            'bookingEngineId?': BookingEngineIdSchema,
            'bookingQuestions?': type(
              type({
                'message?': type('string').describe(
                  '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                ),
                'questionId?': type('number.integer').describe(
                  '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                ),
                'required?': type('boolean').describe(
                  '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                ),
                'sortOrder?': type('number.integer').describe(
                  '**sort order** for *this* booking question',
                ),
                'stringQuestionId?': type('string').describe(
                  '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                ),
                'subTitle?': type('string').describe(
                  '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                ),
                'title?': type('string').describe(
                  '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                ),
              }),
            ).array(),
            'catIds?': type('number.integer[]').describe(
              '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
            ),
            'city?': type('string').describe(
              '**name** of city or destination that *this* product operates in',
            ),
            'code?': type('string').describe(
              '**unique alphanumeric identifier** of *this* product',
            ),
            'country?': type('string').describe(
              '**natural-language name** of the country in which *this* product operates',
            ),
            'currencyCode?': type('string').describe(
              "**currency** in which to display *this* product's pricing details",
            ),
            'departurePoint?': type('string').describe(
              "**HTML-formatted natural-language description** of *this* product's departure location",
            ),
            'departureTime?': type('string').describe(
              "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
            ),
            'departureTimeComments?': type('string').describe(
              '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
            ),
            'description?': type('string').describe(
              '**HTML-formatted natural-language description** of *this* product (extended)',
            ),
            'destinationId?': type('number.integer').describe(
              '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
            ),
            'duration?': type('string').describe(
              "**natural-language description** of *this* product's duration",
            ),
            'essential?': type('string | null').describe('ignore (Viator only)'),
            'exclusions?': type('string[]').describe(
              '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
            ),
            'highlights?': type('number.integer | null').describe('ignore (Viator only)'),
            'hotelPickup?': type('boolean').describe(
              "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
            ),
            'inclusions?': type('string[]').describe(
              '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
            ),
            'itinerary?': type('string').describe(
              '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
            ),
            'location?': type('string').describe(
              "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
            ),
            'mapURL?': type('string | null').describe(
              "**URL** of this product's map (usually an image)",
            ),
            'maxTravellerCount?': type('number.integer').describe(
              '**maximum number of travelers** allowed per-booking for *this* product',
            ),
            'merchantCancellable?': type('boolean').describe(
              'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
            ),
            'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
            'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
            'merchantTermsAndConditions?': type(
              type({
                'amountRefundable?': type('number.integer | null').describe(
                  'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                ),
                'cancellationFromTourDate?': type(
                  type({
                    'dayRangeMax?': type('number.integer | null').describe(
                      '**number** of days prior to the tour start date that *this* policy window begins',
                    ),
                    'dayRangeMin?': type('number.integer').describe(
                      '**number** of days prior to the tour start date that *this* policy window ends',
                    ),
                    'percentageRefundable?': type('number.integer').describe(
                      '**percentage** of total price refundable if cancelled within *this* time window',
                    ),
                    'policyEndTimestamp?': type('number.integer | null').describe(
                      'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                    ),
                    'policyStartTimestamp?': type('number.integer | null').describe(
                      'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                    ),
                  }),
                ).array(),
                'merchantTermsAndConditionsType?': type('number.integer').describe(
                  '**numeric identifier** for the merchant terms and conditions type for *this* product',
                ),
                'termsAndConditions?': type('string').describe(
                  '**natural-language description** of the terms and conditions for *this* product',
                ),
              }),
            ).or('null'),
            'onRequestPeriod?': OnRequestPeriodSchema,
            'onSale?': OnSaleSchema,
            'operates?': type('string').describe(
              "**HTML-formatted natural-language description** of *this* product's operation frequency",
            ),
            'panoramaCount?': type('number.integer').describe(
              '**number** of panoramic images available for *this* product',
            ),
            'pas?': type({}).describe('ignore (Viator only)'),
            'passengerAttributes?': type(
              type(
                type({
                  'customAttribute_kgs?': type('string').describe('ignore (Viator only)'),
                  'customAttribute_lbs?': type('string').describe('ignore (Viator only)'),
                  'errorMissingMessage?': type('string').describe('ignore (Viator only)'),
                  'errorValidationMessage?': type('string').describe('ignore (Viator only)'),
                  'questionId?': type('string').describe('ignore (Viator only)'),
                  'required?': type('boolean').describe('ignore (Viator only)'),
                  'title?': type('string').describe('ignore (Viator only)'),
                  'validateType?': type('string').describe('ignore (Viator only)'),
                }),
              ).array(),
            )
              .or('null')
              .describe('ignore (Viator only)'),
            'photoCount?': type('number.integer').describe(
              '**number** of user photos available for *this* product',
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
              '**URL-formatted name** of the destination in which *this* product is located',
            ),
            'primaryGroupId?': type('string | null').describe('ignore (Viator only)'),
            'productPhotos?': type(
              type({
                'caption?': type('string').describe(
                  '**natural-language caption** for *this* photo',
                ),
                'photoURL?': type('string').describe('**URL** of *this* photo'),
                'supplier?': type('string').describe(
                  '**natural-language name** of the supplier of *this* photo',
                ),
              }),
            )
              .array()
              .describe('**array** of image objects detailing images available for *this* product'),
            'productUrlName?': type('string').describe('**URL-formatted name** of *this* product'),
            'rating?': RatingSchema,
            'ratingCounts?': RatingCountsSchema,
            'region?': type('string').describe(
              '**natural-language name** of the region in which *this* product operates',
            ),
            'returnDetails?': type('string').describe(
              "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
            ),
            'reviewCount?': ReviewCountSchema,
            'reviews?': ReviewsSchema,
            'rrp?': RrpSchema,
            'rrpFormatted?': RrpFormattedSchema,
            'salesPoints?': type('string[]').describe(
              'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
            ),
            'savingAmount?': SavingAmountSchema,
            'savingAmountFormated?': SavingAmountFormatedSchema,
            'shortDescription?': type('string').describe(
              '**natural-language description** (shortened) of *this* product',
            ),
            'shortTitle?': type('string').describe(
              '**natural-language title** (shortened) of *this* product',
            ),
            'specialOffer?': SpecialOfferSchema,
            'specialOfferAvailable?': SpecialOfferAvailableSchema,
            'specialReservation?': type('boolean').describe('ignore (Viator only)'),
            'specialReservationDetails?': type('string | null').describe('ignore (Viator only)'),
            'sslSupported?': type('boolean').describe('ignore (Viator only)'),
            'subCatIds?': type('number.integer[]').describe(
              '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
            ),
            'supplierCode?': type('string').describe(
              "**unique identification code** of *this* product's supplier",
            ),
            'supplierName?': type('string').describe("**name** of *this* product's supplier"),
            'thumbnailHiResURL?': type('string').describe(
              "**URL** of *this* product's high-resolution thumbnail image",
            ),
            'thumbnailURL?': type('string').describe(
              "**URL** for *this* product's thumbnail image",
            ),
            'title?': type('string').describe('**natural-language title** of *this* product'),
            'tourGrades?': type(
              type({
                'currencyCode?': type('string').describe(
                  "**currency code** of the currency *this* product's tour grades prices are shown in",
                ),
                'defaultLanguageCode?': type('string').describe(
                  '**language code** of the standard language for *this* tour grade',
                ),
                'gradeCode?': type('string').describe(
                  '**unique alphanumeric identifier** of *this* tour grade',
                ),
                'gradeDepartureTime?': type('string').describe(
                  '**departure time** for *this* tour grade if available',
                ),
                'gradeDescription?': type('string').describe(
                  '**natural-language description** of *this* tour grade',
                ),
                'gradeTitle?': type('string').describe(
                  '**natural-language description** of *this* tour grade',
                ),
                'langServices?': type({ '[string]': 'string' }).describe(
                  '**dictionary** of language service codes and their natural-language descriptors',
                ),
                'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
                'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
                'priceFrom?': type('number').describe(
                  '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'priceFromFormatted?': type('string').describe(
                  '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                ),
                'sortOrder?': type('number.integer').describe(
                  '**sort order** of *this* tour grade',
                ),
              }),
            )
              .array()
              .describe('**array** of tour grade objects available for *this* product'),
            'tourGradesAvailable?': type('boolean').describe(
              '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
            ),
            'translationLevel?': TranslationLevelSchema,
            'userPhotos?': type(PhotoObjectSchema)
              .array()
              .describe('**array** of user photo objects'),
            'videoCount?': type('number.integer').describe(
              'ignore (Viator only) – videos are not available to partners',
            ),
            'videos?': type('string | null').describe(
              'ignore (Viator only) – videos are not available to partners',
            ),
            'voucherOption?': type('string').describe(
              '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
            ),
            'voucherRequirements?': type('unknown').describe(
              '**natural-language description** of any requirements pertaining to the use of the voucher',
            ),
            'webURL?': WebURLSchema,
          }).describe('**object** containing product details'),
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
      type({
        'topX?': type('string'),
        'code?': type('string'),
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({ 'data?': type(PhotoObjectSchema).array().describe('**array** of photo objects') }),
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
      type({
        'sortOrder?': type(
          "'REVIEW_RATING_A' | 'REVIEW_RATING_D' | 'REVIEW_RATING_SUBMISSION_DATE_D'",
        ),
        'topX?': type('string'),
        'code?': type('string'),
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({ 'data?': type(ReviewObjectSchema).array().describe('**array** of review objects') }),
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
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display product pricing information',
        ),
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
        ),
        'searchTypes?': type("'PRODUCT' | 'DESTINATION' | 'ATTRACTION' | 'RECOMMENDATION'")
          .array()
          .describe(
            '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
          ),
        'sortOrder?': SortOrderSchema,
        'text?': type('string').describe('**text** to search for'),
        'topX?': TopXSchema,
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(SearchFreetextResponseSchema)
            .array()
            .describe('**array** of search results'),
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
      type({
        'catId?': type('number.integer').describe(
          '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
        ),
        'currencyCode?': type('string').describe('**currency** in which to display product prices'),
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
        ),
        'endDate?': type('string').describe(
          "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
        ),
        'seoId?': type('string').describe(
          '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
        ),
        'sortOrder?': type(
          "'TOP_SELLERS' | 'REVIEW_AVG_RATING_A' | 'REVIEW_AVG_RATING_D' | 'PRICE_FROM_A' | 'PRICE_FROM_D'",
        ).describe(
          '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
        ),
        'startDate?': type('string').describe(
          "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
        ),
        'subCatId?': type('number.integer').describe(
          '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
        ),
        'topX?': TopXSchema,
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'admission?': type('string | null').describe('ignore (Viator only)'),
              'available?': type('boolean').describe('ignore (Viator only)'),
              'bookingEngineId?': BookingEngineIdSchema,
              'catIds?': type('number.integer[]').describe(
                '**list** of unique numeric category identifiers for *this* product\n- the `categoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'code?': type('string').describe(
                '**unique alphanumeric identifier** of *this* product',
              ),
              'currencyCode?': type('string').describe(
                "**indicator** of the currency in which *this* product's prices are displayed",
              ),
              'duration?': type('string').describe(
                '**natural-language description** of the duration of *this* product',
              ),
              'essential?': type('string | null').describe('ignore (Viator only)'),
              'merchantCancellable?': type('boolean').describe(
                'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              ),
              'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
              'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
              'onRequestPeriod?': OnRequestPeriodSchema,
              'onSale?': OnSaleSchema,
              'panoramaCount?': type('number.integer').describe(
                '**number** of panoramic images available for *this* product',
              ),
              'pas?': type(type({}))
                .or('null')
                .describe(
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
              'primaryGroupId?': type('number.integer').describe('ignore (Viator only)'),
              'productUrlName?': type('string').describe(
                '**URL-formatted name** of *this* product',
              ),
              'rating?': RatingSchema,
              'reviewCount?': ReviewCountSchema,
              'rrp?': RrpSchema,
              'rrpformatted?': RrpFormattedSchema,
              'savingAmount?': SavingAmountSchema,
              'savingAmountFormated?': SavingAmountFormatedSchema,
              'shortDescription?': type('string').describe(
                '**HTML-formatted natural-language description** of *this* product',
              ),
              'shortTitle?': type('string').describe(
                '**short natural-language title** of *this* product (for use when there is a need to conserve space)',
              ),
              'sortOrder?': type('number.integer').describe('**sort order** for *this* product'),
              'specialOfferAvailable?': type('boolean').describe('ignore (Viator only)'),
              'specialReservation?': type('boolean').describe('ignore (Viator only)'),
              'specialReservationDetails?': type('string | null').describe('ignore (Viator only)'),
              'sslSupported?': type('unknown').describe('ignore (Viator only)'),
              'subCatIds?': type('number.integer[]').describe(
                '**list** of unique numeric subcategory identifiers for *this* product\n- the `subcategoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'supplierCode?': type('string').describe(
                "**unique identifier** of *this* product's supplier in text string format",
              ),
              'supplierName?': type('string').describe(
                "**natural-language name** of *this* product's supplier",
              ),
              'thumbnailHiResURL?': type('string').describe(
                '**URL** for the high resolution thumbnail for *this* product',
              ),
              'thumbnailURL?': type('string').describe(
                "**URL** for *this* product's thumbnail image",
              ),
              'title?': type('string').describe('**natural-language title** of *this* product'),
              'translationLevel?': TranslationLevelSchema,
              'uniqueShortDescription?': type('string | null').describe('ignore (Viator only)'),
              'videoCount?': type('number.integer').describe(
                'ignore (Viator only) – videos are not available to partners',
              ),
              'webURL?': WebURLSchema,
            }),
          )
            .array()
            .describe('**array** of product objects'),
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
      type({
        'currencyCode?': type('string').describe(
          '**currency code** for the currency in which to display product pricing',
        ),
        'productCodes?': type('string[]').describe('**array** of product codes to search for'),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'admission?': type('string | null').describe('ignore (Viator only)'),
              'bookingEngineId?': BookingEngineIdSchema,
              'catIds?': type('number.integer[]').describe(
                '**list** of category identifiers *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'code?': type('string').describe(
                '**unique alphanumeric identifier** of *this* product',
              ),
              'currencyCode?': type('string').describe(
                "**currency** in which *this* product's pricing is displayed",
              ),
              'duration?': type('string').describe(
                "**natural-language description** of *this* product's duration",
              ),
              'essential?': type('string | null').describe('ignore (Viator only)'),
              'merchantCancellable?': type('boolean').describe(
                'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
              ),
              'merchantNetPriceFrom?': MerchantNetPriceFromSchema,
              'merchantNetPriceFromFormatted?': MerchantNetPriceFromFormattedSchema,
              'onRequestPeriod?': OnRequestPeriodSchema,
              'onSale?': OnSaleSchema,
              'panoramaCount?': type('number.integer').describe(
                '**number** of panoramic images available for *this* product',
              ),
              'pas?': type(type({})).or('null').describe('ignore (Viator only)'),
              'photoCount?': type('number.integer').describe(
                '**number** of user photos published for *this* product',
              ),
              'price?': PriceSchema,
              'priceFormatted?': type('string').describe(
                "**currency-formatted suggested sell 'from' price** of *this* product",
              ),
              'primaryDestinationId?': type('number.integer').describe(
                "**unique numeric identifier** of *this* product's primary destination",
              ),
              'primaryDestinationName?': type('string').describe(
                "**natural-language name** of *this* product's primary destination",
              ),
              'primaryGroupId?': type('string | null').describe('ignore (Viator only)'),
              'rating?': RatingSchema,
              'reviewCount?': ReviewCountSchema,
              'rrp?': RrpSchema,
              'rrpformatted?': RrpFormattedSchema,
              'savingAmount?': SavingAmountSchema,
              'savingAmountFormated?': SavingAmountFormatedSchema,
              'shortDescription?': type('string').describe(
                '**natural-language description** of *this* product (short)',
              ),
              'shortTitle?': type('string').describe(
                '**natural-language title** (shortened) of *this* product',
              ),
              'sortOrder?': type('number.integer').describe(
                '**sort order** for *this* search result',
              ),
              'specialOfferAvailable?': type('boolean').describe(
                "**indicator**: `true` if a special offer is available for *this* product. If `true`, this means that the `specialOffer` field in the response from the [/product] service will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'",
              ),
              'specialReservation?': type('boolean').describe('ignore (Viator only)'),
              'specialReservationDetails?': type('string | null').describe('ignore (Viator only)'),
              'subCatIds?': type('number.integer[]').describe(
                '**list** of subcategory identifiers that *this* product falls under \n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
              ),
              'supplierCode?': type('string').describe(
                "**unique identifier** of *this* product's supplier",
              ),
              'supplierName?': type('string').describe(
                "**natural-language name** of *this* product's supplier",
              ),
              'thumbnailHiResURL?': type('string').describe(
                "**URL** for *this* product's high-resolution thumbnail image",
              ),
              'thumbnailURL?': type('string').describe(
                "**URL** for *this* product's thumbnail image",
              ),
              'title?': type('string').describe('**natural-language title** of *this* product'),
              'translationLevel?': TranslationLevelSchema,
              'uniqueShortDescription?': type('string | null').describe('ignore (Viator only)'),
              'videoCount?': type('number.integer').describe(
                'ignore (Viator only) – videos are not available to partners',
              ),
              'webURL?': WebURLSchema,
            }),
          )
            .array()
            .describe('**array** of product objects'),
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
      type({
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination in which to search for attractions',
        ),
        'sortOrder?': type(
          "'SEO_PUBLISHED_DATE_D' | 'SEO_PUBLISHED_DATE_A' | 'SEO_REVIEW_AVG_RATING_D' | 'SEO_REVIEW_AVG_RATING_A' | 'SEO_ALPHABETICAL'",
        ).describe(
          '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
        ),
        'topX?': TopXSchema,
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'attractionCity?': type('string').describe(
                '**name** of the city in which the attraction is located',
              ),
              'attractionLatitude?': type('number').describe(
                "**latitude component** of the attraction's location",
              ),
              'attractionLongitude?': type('number').describe(
                "**longitude component** of the attraction's location",
              ),
              'attractionState?': type('string').describe(
                '**name** of the state in which the attraction is located',
              ),
              'attractionStreetAddress?': type('string').describe(
                '**street address** of the attraction',
              ),
              'destinationId?': type('number.integer').describe(
                '**unique numeric identifier** of the the destination associated with the attraction',
              ),
              'pageUrlName?': type('string').describe(
                '**URL-formatted title** of the attraction page',
              ),
              'photoCount?': type('number.integer').describe(
                '**number** of user photos published for the attraction',
              ),
              'primaryDestinationId?': type('number.integer').describe(
                "**unique numeric identifier** of the attraction's primary destination",
              ),
              'primaryDestinationName?': type('string').describe(
                "**natural-language name** of the attraction's primary destination",
              ),
              'primaryDestinationUrlName?': type('string').describe(
                '**URL-formatted name** of the destination associated with *this* attraction',
              ),
              'productCount?': type('number.integer').describe(
                '**number** of products associated with the attraction',
              ),
              'publishedDate?': type('string').describe(
                '**conventionally-formatted date** on which the attraction was listed',
              ),
              'rating?': type('number').describe('**average user rating** of the attraction'),
              'seoId?': type('number.integer').describe(
                '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
              ),
              'sortOrder?': type('number.integer').describe('**sort order** of *this* listing'),
              'thumbnailHiResURL?': type('string').describe(
                "**URL** for the attraction's high-resolution thumbnail image",
              ),
              'thumbnailURL?': type('string').describe("**URL** the attraction's thumbnail image"),
              'title?': type('string').describe('**natural-language title** of the attraction'),
              'webURL?': WebURLSchema,
            }),
          )
            .array()
            .describe('**array** of attraction objects'),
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
      type({
        'destId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'groupName?': type('string').describe(
                '**natural-language name** of *this* product category',
              ),
              'groupUrlName?': type('string').describe(
                '**URL-formatted name** of *this* product category',
              ),
              'id?': type('number.integer').describe(
                '**unique numeric identifier** for the category',
              ),
              'productCount?': type('number.integer').describe(
                '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
              ),
              'subcategories?': type(
                type({
                  'categoryId?': type('number.integer').describe(
                    '**unique numeric identifier** of *this* product category',
                  ),
                  'sortorder?': type('number.integer').describe(
                    '**sort order** (suggested) of the subcategory within the category',
                  ),
                  'subCategoryUrlName?': type('string').describe(
                    '**URL-formatted name** of *this* product subcategory',
                  ),
                  'subcategoryId?': type('number.integer').describe(
                    '**unique numeric identifier** of *this* product subcategory',
                  ),
                  'subcategoryName?': type('string').describe(
                    '**natural-language name** of *this* product subcategory',
                  ),
                }),
              )
                .array()
                .describe('**array** of subcategory objects'),
              'thumbnailURL?': type('string').describe(
                "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
              ),
            }),
          )
            .array()
            .describe('**array** of category data objects'),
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
      type(BasicErrorModelSchema).and(
        type({
          'data?': type(
            type({
              'defaultCurrencyCode?': type('string').describe(
                '**currency code** for the currency in which pricing is displayed',
              ),
              'destinationId?': type('number.integer').describe(
                '**unique numeric identifier** of the destination\n- use this value as the `destId` input field for other Viator API services\n',
              ),
              'destinationName?': type('string').describe(
                '**natural-language name** of the destination',
              ),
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
            }),
          )
            .array()
            .describe('**array** of destination objects'),
        }),
      ),
    ),
}
