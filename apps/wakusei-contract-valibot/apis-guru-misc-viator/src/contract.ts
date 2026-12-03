import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description("**currency** in which to display product pricing\n- default: `'USD'`\n"),
          ),
          endDate: v.pipe(
            v.string(),
            v.description(
              '**end date** of the date range to search within (must be in the future)',
            ),
          ),
          numAdults: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**number of adult travelers** who wish to participate\n- default: `1`\n',
            ),
          ),
          productCodes: v.pipe(
            v.array(v.string()),
            v.description(
              '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
            ),
            v.metadata({ examples: [['5010SYDNEY', '2280SUN', '9169P50']] }),
          ),
          startDate: v.pipe(
            v.string(),
            v.description(
              '**start date** of the date range to search within (must be in the future)',
            ),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    admission: v.pipe(v.string(), v.description('ignore (Viator only)')),
                    available: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                    bookingEngineId: BookingEngineIdSchema,
                    catIds: v.pipe(
                      v.array(v.pipe(v.number(), v.integer())),
                      v.description(
                        '**list** of unique numeric category identifiers that this product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                      ),
                    ),
                    code: v.pipe(
                      v.string(),
                      v.description('**unique alphanumeric identifier** of *this* product'),
                    ),
                    currencyCode: CurrencyCodeSchema,
                    duration: v.pipe(
                      v.string(),
                      v.description(
                        "**natural-language description** of *this* product's duration",
                      ),
                    ),
                    essential: v.pipe(v.string(), v.description('ignore (Viator only)')),
                    merchantCancellable: v.pipe(
                      v.boolean(),
                      v.description(
                        'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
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
                      v.partial(
                        v.object({
                          incompleteQuote: v.pipe(
                            v.boolean(),
                            v.description('ignore (Viator only)'),
                          ),
                          productCode: v.pipe(
                            v.string(),
                            v.description('**unique alphanumeric identifier** of *this* product'),
                          ),
                          removedChildAges: v.pipe(
                            v.array(v.string()),
                            v.description('ignore (Viator only)'),
                          ),
                          tourGrades: v.pipe(
                            v.record(
                              v.string(),
                              v.partial(
                                v.object({
                                  availDates: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          dateList: v.pipe(
                                            v.string(),
                                            v.description(
                                              '**list of dates** on which *this* tour grade is available formatted according to the example',
                                            ),
                                          ),
                                          priceFrom: v.pipe(
                                            v.string(),
                                            v.description(
                                              '**lowest sale price** for *this* tour grade formatted according to the example',
                                            ),
                                          ),
                                          priceQuote: v.pipe(
                                            v.partial(
                                              v.object({
                                                generalRetailPrice: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    '**general retail price** of *this* tour grade formatted according to the example',
                                                  ),
                                                ),
                                                merchantNetPrice: v.pipe(
                                                  v.string(),
                                                  v.description('ignore (Viator only)'),
                                                ),
                                                retailPrice: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    '**retail price** of *this* tour grade formatted according to the example',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              '**pricing object** for *this* tour grade',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      '**array of objects** with availability and pricing information for *this* tour grade',
                                    ),
                                  ),
                                  bookingEngine: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**booking modality specifier** for *this* tour grade',
                                    ),
                                  ),
                                  description: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**natural-language description** of *this* tour grade',
                                    ),
                                  ),
                                  languageServices: v.pipe(
                                    v.record(v.string(), v.array(v.any())),
                                    v.description(
                                      '**dictionary** of language codes to array of textual language service descriptors available for *this* tour grade',
                                    ),
                                  ),
                                  sapi: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                                  title: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**natural-language title** of *this* tour grade',
                                    ),
                                  ),
                                  tourGradeCode: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**alphanumeric identifier** for *this* tour grade',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              '**dictionary** of tour grade alphanumeric codes to tour grade objects',
                            ),
                          ),
                          travellerMix: v.pipe(
                            v.string(),
                            v.description(
                              '**alphanumeric code** indicating the combination of adults and children being enquired about',
                            ),
                          ),
                        }),
                      ),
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
                      v.description(
                        "**natural-language name** of *this* product's primary destination",
                      ),
                    ),
                    primaryDestinationUrlName: v.pipe(
                      v.string(),
                      v.description(
                        "**URL-formatted name** of *this* product's primary destination",
                      ),
                    ),
                    primaryGroupId: v.pipe(v.string(), v.description('ignore (Viator only)')),
                    productUrlName: v.pipe(
                      v.string(),
                      v.description('**URL-formatted name** of *this* product'),
                    ),
                    rating: RatingSchema,
                    reviewCount: ReviewCountSchema,
                    rrp: RrpSchema,
                    rrpFormatted: RrpFormattedSchema,
                    savingAmount: SavingAmountSchema,
                    savingAmountFormated: SavingAmountFormatedSchema,
                    shortDescription: v.pipe(
                      v.string(),
                      v.description('**natural-language description** (short) of *this* product'),
                    ),
                    shortTitle: v.pipe(
                      v.string(),
                      v.description('**natural-language title (shortened)** of *this* product'),
                    ),
                    sortOrder: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**sort order** of this result object'),
                    ),
                    specialOfferAvailable: SpecialOfferAvailableSchema,
                    specialReservation: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                    specialReservationDetails: v.pipe(
                      v.string(),
                      v.description('ignore (Viator only)'),
                    ),
                    sslSupported: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                    subCatIds: v.pipe(
                      v.array(v.pipe(v.number(), v.integer())),
                      v.description(
                        '**list** of unique numeric subcategory identifiers that this product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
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
                      v.description("**URL** of *this* product's high resolution thumbnail image"),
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
                    uniqueShortDescription: v.pipe(
                      v.string(),
                      v.description('**natural-language description** of *this* product'),
                    ),
                    videoCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'ignore (Viator only) – videos are not available to partners\n',
                      ),
                    ),
                    webURL: WebURLSchema,
                  }),
                ),
              ),
              v.description('**array** of product objects'),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          ageBands: v.pipe(
            v.array(
              v.partial(
                v.object({
                  bandId: AgeBandIdSchema,
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**number of people** in *this* age band'),
                  ),
                }),
              ),
            ),
            v.description(
              '**array of objects** specifying the age bands by which to to filter search results',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency in which to display tour grade pricing information',
            ),
          ),
          month: v.pipe(
            v.string(),
            v.description(
              '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
            ),
          ),
          productCode: v.pipe(
            v.string(),
            v.description(
              '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
            ),
          ),
          year: v.pipe(
            v.string(),
            v.description(
              '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
            ),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.partial(
                v.object({
                  availability: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          available: v.pipe(
                            v.boolean(),
                            v.description(
                              '**indicator** - `true` if *this* tour grade is available to book',
                            ),
                          ),
                          bookingDate: v.pipe(
                            v.string(),
                            v.description(
                              '**date** on which *this* tour grade is available to be booked',
                            ),
                          ),
                          currencyCode: v.pipe(
                            v.string(),
                            v.description(
                              '**currency code** of the currency in which product pricing is displayed',
                            ),
                          ),
                          gradeCode: v.pipe(
                            v.string(),
                            v.description('**alphanumeric identifier** for *this* tour grade'),
                          ),
                          merchantNetPrice: v.pipe(
                            v.number(),
                            v.description(
                              '**numeric merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          merchantNetPriceFormatted: v.pipe(
                            v.string(),
                            v.description(
                              '**currency-formatted merchant net rate** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          retailPrice: v.pipe(
                            v.number(),
                            v.description(
                              '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          retailPriceFormatted: v.pipe(
                            v.string(),
                            v.description(
                              '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          sortOrder: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('**sort order** of this tour grade availability object'),
                          ),
                          unavailableReason: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language explanation** as to why *this* tour grade is not available to be booked',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('**array** of tour grade availability objects'),
                  ),
                  firstAvailableDate: v.pipe(
                    v.string(),
                    v.description(
                      '**first available date** (in plain text format) for the tour grade',
                    ),
                  ),
                  lastAvailableDate: v.pipe(
                    v.string(),
                    v.description('**last available date** for the tour grade'),
                  ),
                  productCode: v.pipe(
                    v.string(),
                    v.description(
                      '**unique alphanumeric identifer** of the product that was specified in the request',
                    ),
                  ),
                }),
              ),
              v.description(
                '**object** detailing available tourgrades for the specified age bands and date range for this product',
              ),
            ),
          }),
        ),
      ]),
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
    .input(v.object({ productCode: v.optional(v.string()) }))
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.record(v.string(), v.array(v.string())),
              v.description(
                "**dictionary** of month identifiers (e.g., `'2018-12'`) to an array of days-of-the-month (text) specifying which days of the specified month *this* product is available to be booked\"\n- **Note**: see response sample for object structure\n",
              ),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          ageBands: v.pipe(
            v.array(
              v.partial(
                v.object({
                  bandId: BandIdSchema,
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**numeric count** of number of travelers in *this* age band'),
                  ),
                }),
              ),
            ),
            v.description('**array** of ageBand objects'),
          ),
          bookingDate: v.pipe(
            v.string(),
            v.description(
              '**date** to enquire about available tour grades for *this* product (must be in the future)',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency in which to display pricing information',
            ),
          ),
          productCode: v.string(),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.array(
              v.partial(
                v.object({
                  ageBands: v.pipe(
                    v.array(v.any()),
                    v.description(
                      '**array** of age band objects describing the age bands and respective passenger counts allowed to book *this* tour grade; `null` if `ageBandsRequired` is filled and `available` is `false`',
                    ),
                  ),
                  ageBandsRequired: v.pipe(
                    v.array(
                      v.array(
                        v.partial(
                          v.object({
                            bandId: BandIdSchema,
                            maximumCountRequired: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**maximum number** of passengers from *this* age band allowable for *this* tour grade',
                              ),
                            ),
                            minimumCountRequired: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**minimum number** of passengers from *this* age band required for *this* tour grade',
                              ),
                            ),
                          }),
                        ),
                      ),
                    ),
                    v.description(
                      '**array of arrays** of age band objects describing the traveler mixes eligible to book *this* tour grade; `null` if `ageBands` is filled and `available` is `true`\n- **note**: multiple objects; structure will depend on available tour grades – see response sample for an example, but the exact result you receive will differ\n',
                    ),
                  ),
                  available: v.pipe(
                    v.boolean(),
                    v.description(
                      '**indicator** - `true` if this tour grade is available to be booked according to the traveler mix specified',
                    ),
                  ),
                  bookingDate: v.pipe(
                    v.string(),
                    v.description('**date** on which *this* tour grade operates'),
                  ),
                  currencyCode: v.pipe(
                    v.string(),
                    v.description(
                      "**currency code for the specified currency** (will be `'ERROR'` if `available` is `false`)",
                    ),
                  ),
                  defaultLanguageCode: v.pipe(
                    v.string(),
                    v.description('**language code for standard langauge** for *this* product'),
                  ),
                  gradeCode: v.pipe(
                    v.string(),
                    v.description('**alphanumeric identifier** of *this* tour grade'),
                  ),
                  gradeDepartureTime: v.pipe(
                    v.string(),
                    v.description('**time** of *this* product'),
                  ),
                  gradeDescription: v.pipe(
                    v.string(),
                    v.description('**natural-language description** of the tour grade'),
                  ),
                  gradeTitle: v.pipe(
                    v.string(),
                    v.description('**natural-language title** of the tour grade'),
                  ),
                  langServices: v.pipe(
                    v.object({}),
                    v.description(
                      '**object** detailing language services available for *this* product** (will be `null` if `available` is `false`)',
                    ),
                  ),
                  merchantNetPrice: v.pipe(
                    v.number(),
                    v.description(
                      '**numeric merchant net rate** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    ),
                  ),
                  merchantNetPriceFormatted: v.pipe(
                    v.string(),
                    v.description(
                      '**currency-formatted merchant net rate** for *this* tour grade\n**Note**: will be empty if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    ),
                  ),
                  retailPrice: v.pipe(
                    v.number(),
                    v.description(
                      '**numeric suggested retail price** for *this* tour grade\n**Note**: will be `0` if `available` is `false`\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    ),
                  ),
                  retailPriceFormatted: v.pipe(
                    v.string(),
                    v.description(
                      "**currency-formatted suggested retail price** for *this* tour grade\n**Note**: (will be '' if `available` is `false`)\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n",
                    ),
                  ),
                  sortOrder: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**sort order** for *this* tour grade availability object'),
                  ),
                  unavailableReason: v.pipe(
                    v.string(),
                    v.description(
                      '**enum specifier of reason for product unavailability** (will be `null` if `available` is `true`)',
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency code** for the currency in which to display pricing details'),
          ),
          month: v.pipe(
            v.string(),
            v.description(
              '**month of year** (as text) by which to filter results (must be in the future)',
            ),
          ),
          productCode: v.pipe(
            v.string(),
            v.description(
              '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
            ),
          ),
          year: v.pipe(
            v.string(),
            v.description('**year** (as text) by which to filter results (must be in the future)'),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.partial(
              v.object({
                bookingMonth: v.pipe(
                  v.string(),
                  v.description('**month of year** (as text) by which to filter results'),
                ),
                dates: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        bookingDate: v.pipe(
                          v.string(),
                          v.description('**date** on which *this* product operates'),
                        ),
                        callForLastMinAvailability: v.pipe(
                          v.boolean(),
                          v.description('ignore (Viator only)'),
                        ),
                        sortOrder: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('**sort order** for *this* tour grade pricing object'),
                        ),
                        tourGrades: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                gradeCode: v.pipe(
                                  v.string(),
                                  v.description('**alphanumeric identifier** of the tour grade'),
                                ),
                                gradeTitle: v.pipe(
                                  v.string(),
                                  v.description('**title of tour grade**'),
                                ),
                                pricingMatrix: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        ageBandPrices: v.pipe(
                                          v.array(
                                            v.partial(
                                              v.object({
                                                bandId: BandIdSchema,
                                                maximumCountRequired: v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    '**maximum number** of participants allowed for *this* tour grade',
                                                  ),
                                                ),
                                                minimumCountRequired: v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    '**minimum number** of participants required for *this* tour grade',
                                                  ),
                                                ),
                                                prices: v.pipe(
                                                  v.array(
                                                    v.partial(
                                                      v.object({
                                                        currencyCode: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            '**currency code** of the currency in which pricing details are displayed',
                                                          ),
                                                        ),
                                                        merchantNetPrice: v.pipe(
                                                          v.number(),
                                                          v.description(
                                                            '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                          ),
                                                        ),
                                                        merchantNetPriceFormatted: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                          ),
                                                        ),
                                                        minNoOfTravellersRequiredForPrice: v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                        ),
                                                        price: v.pipe(
                                                          v.number(),
                                                          v.description(
                                                            '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                          ),
                                                        ),
                                                        priceFormatted: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            '**currency-formatted suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                                          ),
                                                          v.metadata({ examples: ['799'] }),
                                                        ),
                                                        sortOrder: v.pipe(
                                                          v.pipe(v.number(), v.integer()),
                                                          v.description(
                                                            '**sort order** *this* pricing detail object',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                  ),
                                                  v.description(
                                                    '**array** of pricing detail objects',
                                                  ),
                                                ),
                                                sortOrder: v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    '**sort order** for *this* tour grade',
                                                  ),
                                                ),
                                              }),
                                            ),
                                          ),
                                          v.description('**array** of pricing objects by age band'),
                                        ),
                                        bookingDate: v.pipe(
                                          v.string(),
                                          v.description(
                                            '**date** on which *this* product operates',
                                          ),
                                        ),
                                        pricingUnit: v.pipe(
                                          v.string(),
                                          v.description(
                                            '**natural-language description** of the pricing mode\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                                          ),
                                        ),
                                        sortOrder: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('**sort order** for *this* pricing object'),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description(
                                    '**array of pricing objects** for *this* tour grade',
                                  ),
                                ),
                                sortOrder: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    '**sort order** for *this* tour grade pricing object',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('**array** of tour grade pricing information objects'),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    '**array of tour grade pricing objects** each detailing availability on a single day',
                  ),
                ),
                pricingUnit: v.pipe(
                  v.string(),
                  v.description(
                    '**natural-language label** for the pricing terms of this tour grade\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          booker: v.pipe(
            v.object({
              cellPhone: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                  ),
                ),
              ),
              cellPhoneCountryCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                  ),
                ),
              ),
              email: v.optional(
                v.pipe(v.string(), v.description('**email address** of the primary contact')),
              ),
              firstname: v.pipe(
                v.string(),
                v.description('**first name** of the primary contact\n'),
              ),
              homePhone: v.optional(
                v.pipe(v.string(), v.description('**phone number** (home) of the primary contact')),
              ),
              surname: v.pipe(v.string(), v.description('**surname** of the primary contact')),
              title: v.optional(
                v.pipe(v.string(), v.description('**title** of the primary contact')),
              ),
            }),
            v.description(
              "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
            ),
          ),
          demo: v.pipe(
            v.boolean(),
            v.description(
              '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
            ),
          ),
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  bookingQuestionAnswers: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          answer: v.pipe(
                            v.string(),
                            v.description(
                              '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                            ),
                          ),
                          questionId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
                    ),
                  ),
                  hotelId: v.pipe(
                    v.string(),
                    v.description(
                      '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
                    ),
                  ),
                  languageOptionCode: v.pipe(
                    v.string(),
                    v.description(
                      '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
                    ),
                  ),
                  partnerItemDetail: v.pipe(
                    v.partial(
                      v.object({
                        distributorItemRef: v.pipe(
                          v.string(),
                          v.description(
                            "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
                          ),
                        ),
                      }),
                    ),
                    v.description('**object** containing partner details at a per-item level'),
                  ),
                  pickupPoint: v.pipe(
                    v.string(),
                    v.description(
                      "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
                    ),
                  ),
                  productCode: v.pipe(
                    v.string(),
                    v.description('**unique alphanumeric identifier** of the product to be booked'),
                  ),
                  specialRequirements: v.pipe(
                    v.string(),
                    v.description(
                      '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
                    ),
                  ),
                  tourGradeCode: v.pipe(
                    v.string(),
                    v.description(
                      "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
                    ),
                  ),
                  travelDate: v.pipe(
                    v.string(),
                    v.description('**date** of travel for the item in format yyyy-mm-dd'),
                  ),
                  travellers: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          bandId: BandIdSchema,
                          firstname: v.pipe(
                            v.string(),
                            v.description('**first name** of *this* traveller'),
                          ),
                          leadTraveller: v.pipe(
                            v.boolean(),
                            v.description(
                              '**indicator**: `true` if this traveler is the lead traveler',
                            ),
                          ),
                          surname: v.pipe(
                            v.string(),
                            v.description('**surname** of *this* traveler'),
                          ),
                          title: v.pipe(
                            v.string(),
                            v.description(
                              "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      '**array** of traveler names, details and whether they are the lead traveller',
                    ),
                  ),
                }),
              ),
            ),
            v.description('**array** of items to be booked'),
          ),
          partnerDetail: v.pipe(
            v.partial(
              v.object({
                distributorRef: v.pipe(
                  v.string(),
                  v.description(
                    "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
                  ),
                ),
              }),
            ),
            v.description(
              'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
            ),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.partial(
              v.object({
                bookerEmail: v.pipe(
                  v.string(),
                  v.description('**email address** of the entity that made *this* booking'),
                ),
                bookingDate: v.pipe(v.string(), v.description('**date** of *this* booking')),
                bookingStatus: BookingStatusItinerarySchema,
                currencyCode: v.pipe(
                  v.string(),
                  v.description(
                    '**currency code** of the currency in which *this* booking was made',
                  ),
                ),
                distributorRef: v.pipe(v.string(), v.description('ignore (Viator only)')),
                exchangeRate: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ignore (Viator only)'),
                ),
                hasVoucher: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                itemSummaries: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        applePassSupported: v.pipe(v.boolean(), v.description('')),
                        barcodeOption: v.pipe(
                          v.string(),
                          v.description(
                            'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                          ),
                        ),
                        barcodeType: v.pipe(
                          v.string(),
                          v.description('**alphanumeric code** specifying the type of barcode'),
                        ),
                        bookingEngineId: BookingEngineIdResponseSchema,
                        bookingStatus: BookingStatusItemSchema,
                        currencyCode: v.pipe(
                          v.string(),
                          v.description(
                            '**currency code** for the currency in which pricing is displayed for *this* item',
                          ),
                        ),
                        departsFrom: v.pipe(
                          v.string(),
                          v.description(
                            "**natural-language description** of *this* item's departure location",
                          ),
                        ),
                        departurePoint: v.pipe(
                          v.string(),
                          v.description(
                            "**natural-language description** of *this* item's departure point",
                          ),
                        ),
                        departurePointAddress: v.pipe(
                          v.string(),
                          v.description(
                            "**HTML-formatted address** of *this* item's departure point",
                          ),
                        ),
                        departurePointDirections: v.pipe(
                          v.string(),
                          v.description(
                            "**natural-language description** of directions regarding *this* item's departure point",
                          ),
                        ),
                        destId: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            '**unique numeric identifer** of the destination of *this* item',
                          ),
                        ),
                        distributorItemRef: v.pipe(
                          v.string(),
                          v.description('ignore (Viator only)'),
                        ),
                        hoursConfirmed: v.pipe(
                          v.string(),
                          v.description(
                            'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                          ),
                        ),
                        itemId: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('**numeric identifer** of *this* item'),
                        ),
                        itineraryId: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Ignore (Viator only)'),
                        ),
                        languageServicesCode: v.pipe(
                          v.string(),
                          v.description('**code** for the language that this product operates in'),
                        ),
                        lastRetailPrice: v.pipe(
                          v.number(),
                          v.description('**numeric merchant net rate** of *this* item'),
                        ),
                        lastRetailPriceFormatted: v.pipe(
                          v.string(),
                          v.description('**currency-formatted merchant net rate** of *this* item'),
                        ),
                        leadTravellerFirstname: v.pipe(
                          v.string(),
                          v.description('**first name** of the lead traveler'),
                        ),
                        leadTravellerSurname: v.pipe(
                          v.string(),
                          v.description('**surname** of the lead traveler'),
                        ),
                        leadTravellerTitle: v.pipe(
                          v.string(),
                          v.description("**title** of the lead traveler's name"),
                        ),
                        merchantCancellable: v.pipe(
                          v.boolean(),
                          v.description(
                            'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                          ),
                        ),
                        merchantNetPrice: v.pipe(
                          v.number(),
                          v.description(
                            '**numeric merchant net rate** for *this* item"\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                        ),
                        merchantNetPriceFormatted: v.pipe(
                          v.string(),
                          v.description(
                            '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                        ),
                        merchantTermsAndConditions: v.partial(
                          v.object({
                            amountRefundable: v.pipe(
                              v.string(),
                              v.description(
                                '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                              ),
                            ),
                            cancellationFromTourDate: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    dayRangeMax: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                      ),
                                    ),
                                    dayRangeMin: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**number** of days prior to the tour start date that *this* policy window ends',
                                      ),
                                    ),
                                    percentageRefundable: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**percentage** of total price refundable if cancelled within *this* time window',
                                      ),
                                    ),
                                    policyEndTimestamp: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**Unix timestamp** giving the exact time the policy ends',
                                      ),
                                    ),
                                    policyStartTimestamp: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**Unix timestamp** giving the exact time the policy commences',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('**array** of cancellation policy objects'),
                            ),
                            termsAndConditions: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language description** of the terms and conditions for *this* product',
                              ),
                            ),
                          }),
                        ),
                        obfsId: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ignore (Viator only)'),
                        ),
                        passbooks: v.pipe(v.string(), v.description('ignore (Viator only)')),
                        pickupHotelId: v.pipe(
                          v.string(),
                          v.description('**identifer** for the pick-up hotel'),
                        ),
                        pickupHotelName: v.pipe(
                          v.string(),
                          v.description('**natural-language name** of the pick-up hotel'),
                        ),
                        price: v.pipe(
                          v.number(),
                          v.description(
                            '**numeric merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                        ),
                        priceFormatted: v.pipe(
                          v.string(),
                          v.description(
                            '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                        ),
                        priceUSD: v.pipe(
                          v.number(),
                          v.description('**numeric merchant total price** in USD'),
                        ),
                        productCode: v.pipe(
                          v.string(),
                          v.description('**unique alphanumeric identifier** of *this* product'),
                        ),
                        productPulledDown: v.pipe(
                          v.boolean(),
                          v.description('ignore (Viator only)'),
                        ),
                        productTitle: v.pipe(
                          v.string(),
                          v.description('**natural-language title** of *this* product'),
                        ),
                        productWidgetList: v.pipe(
                          v.string(),
                          v.description('ignore (Viator only)'),
                        ),
                        rulesApplied: v.pipe(v.string(), v.description('ignore (Viator only)')),
                        savingAmount: SavingAmountSchema,
                        savingAmountFormated: SavingAmountFormatedSchema,
                        sortOrder: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('**sort order** of *this* item summary'),
                        ),
                        startingTime: v.pipe(
                          v.string(),
                          v.description('**starting time** of this product'),
                        ),
                        supplierName: v.pipe(
                          v.string(),
                          v.description("**natural-language name** of *this* product's supplier"),
                        ),
                        supplierPhoneNumber: v.pipe(
                          v.string(),
                          v.description("**telephone number** of *this* product's supplier"),
                        ),
                        termsAndConditions: v.pipe(
                          v.object({}),
                          v.description('ignore (Viator only)'),
                        ),
                        tourGradeCode: v.pipe(
                          v.string(),
                          v.description('**identifer** of *this* tour grade'),
                        ),
                        tourGradeDescription: v.pipe(
                          v.string(),
                          v.description('**natural-language description** of *this* tour grade'),
                        ),
                        travelDate: v.pipe(v.string(), v.description('**date** of travel')),
                        travellerAgeBands: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                ageBandId: AgeBandIdSchema,
                                count: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    '**numeric** number of travelers in *this* age band',
                                  ),
                                ),
                                description: v.pipe(
                                  v.string(),
                                  v.description(
                                    '**natural-language description** (singular) of *this* age band',
                                  ),
                                ),
                                pluralDescription: v.pipe(
                                  v.string(),
                                  v.description(
                                    '**natural-language description** (plural) of *this* age band',
                                  ),
                                ),
                                sortOrder: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('**sort order** for *this* age band'),
                                ),
                              }),
                            ),
                          ),
                          v.description('**array** of objects detailing the traveler age bands'),
                        ),
                        voucherKey: v.pipe(
                          v.string(),
                          v.description(
                            'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          ),
                        ),
                        voucherOption: v.pipe(v.string(), v.description('ignore (Viator only)')),
                        voucherRequirements: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language description** of the requirements pertaining to this voucher',
                          ),
                        ),
                        voucherURL: v.pipe(
                          v.string(),
                          v.description(
                            '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          ),
                        ),
                        vouchers: v.pipe(v.string(), v.description('ignore (Viator only)')),
                      }),
                    ),
                  ),
                  v.description('**array** of item summaries'),
                ),
                itineraryId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ignore (Viator only)'),
                ),
                omniPreRuleList: v.pipe(v.string(), v.description('ignore (Viator only)')),
                paypalRedirectURL: v.pipe(v.string(), v.description('ignore (Viator only)')),
                rulesApplied: v.pipe(v.string(), v.description('ignore (Viator only)')),
                securityToken: v.pipe(v.string(), v.description('ignore (Viator only)')),
                sortOrder: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**sort order** for *this* object'),
                ),
                totalPrice: v.pipe(
                  v.number(),
                  v.description(
                    '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  ),
                ),
                totalPriceFormatted: v.pipe(
                  v.string(),
                  v.description(
                    '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  ),
                ),
                totalPriceUSD: v.pipe(
                  v.number(),
                  v.description('**numeric merchant total price** of *this* booking in USD'),
                ),
                userId: v.pipe(v.string(), v.description('ignore (Viator only)')),
                voucherKey: v.pipe(
                  v.string(),
                  v.description(
                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                  ),
                ),
                voucherURL: v.pipe(
                  v.string(),
                  v.description(
                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency code** for the currency in which to display pricing details'),
          ),
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  productCode: v.pipe(
                    v.string(),
                    v.description(
                      '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
                    ),
                  ),
                  tourGradeCode: v.pipe(
                    v.string(),
                    v.description(
                      '**alphanumeric identifier** for the tour grade for which to calculate the total price',
                    ),
                  ),
                  travelDate: v.pipe(
                    v.string(),
                    v.description(
                      '**date** for which to calculate the total price (must be in the future)',
                    ),
                  ),
                  travellers: v.pipe(
                    v.array(v.partial(v.object({ bandId: BandIdSchema }))),
                    v.description(
                      '**array of objects** detailing the age bands for which to calculate the total price',
                    ),
                  ),
                }),
              ),
            ),
            v.description('**array** of travel detail objects'),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.partial(
              v.object({
                currencyCode: v.pipe(
                  v.string(),
                  v.description(
                    '**specifier of the currency** in which pricing details are displayed',
                  ),
                ),
                hasPromoCode: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                itinerary: v.pipe(
                  v.partial(
                    v.object({
                      bookerEmail: v.pipe(v.string(), v.description('ignore (Viator only)')),
                      bookingDate: v.pipe(v.string(), v.description('**date** of *this* booking')),
                      bookingStatus: BookingStatusItinerarySchema,
                      currencyCode: v.pipe(
                        v.string(),
                        v.description(
                          '**specifier** of the currency in which pricing details are displayed',
                        ),
                      ),
                      distributorRef: v.pipe(v.string(), v.description('ignore (Viator only)')),
                      exchangeRate: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('ignore (Viator only)'),
                      ),
                      hasVoucher: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                      itemSummaries: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              applePassSupported: v.pipe(
                                v.boolean(),
                                v.description('ignore (Viator only)'),
                              ),
                              barcodeOption: v.pipe(
                                v.string(),
                                v.description(
                                  'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                                ),
                              ),
                              barcodeType: v.pipe(
                                v.string(),
                                v.description('**alphanumeric specifier** of the barcode type'),
                              ),
                              bookingEngineId: BookingEngineIdResponseSchema,
                              bookingStatus: BookingStatusItemSchema,
                              currencyCode: v.pipe(
                                v.string(),
                                v.description(
                                  '**currency code** for the currency in which pricing details are displayed',
                                ),
                              ),
                              departsFrom: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language description** of *this* item's general departure location",
                                ),
                              ),
                              departurePoint: v.pipe(
                                v.string(),
                                v.description(
                                  "**HTML-formatted description** of *this* product's departure location(s)",
                                ),
                              ),
                              departurePointAddress: v.pipe(
                                v.string(),
                                v.description(
                                  "**HTML-formatted description** of *this* product's departure address",
                                ),
                              ),
                              departurePointDirections: v.pipe(
                                v.string(),
                                v.description(
                                  "**HTML-formatted descriptive notes** about *this* product's departure location",
                                ),
                              ),
                              destId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**unique numeric id** of the destination associated with *this* product',
                                ),
                              ),
                              distributorItemRef: v.pipe(
                                v.string(),
                                v.description('ignore (Viator only)'),
                              ),
                              hoursConfirmed: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                                ),
                              ),
                              itemId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('ignore (Viator only)'),
                              ),
                              itineraryId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('ignore (Viator only)'),
                              ),
                              languageServicesLanguageCode: v.pipe(
                                v.string(),
                                v.description('ignore (Viator only)'),
                              ),
                              lastRetailPrice: v.pipe(
                                v.number(),
                                v.description('ignore (Viator only)'),
                              ),
                              lastRetailPriceFormatted: v.pipe(
                                v.string(),
                                v.description(
                                  '**currency-formatted most recent retail price** for *this* item',
                                ),
                              ),
                              leadTravellerFirstname: v.pipe(
                                v.string(),
                                v.description('ignore (Viator only)'),
                              ),
                              leadTravellerSurname: v.pipe(
                                v.string(),
                                v.description('ignore (Viator only)'),
                              ),
                              leadTravellerTitle: v.pipe(
                                v.string(),
                                v.description("**title** of the lead traveler's name"),
                              ),
                              merchantCancellable: v.pipe(
                                v.boolean(),
                                v.description(
                                  'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                                ),
                              ),
                              merchantNetPrice: v.pipe(
                                v.number(),
                                v.description(
                                  '**numeric merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                              ),
                              merchantNetPriceFormatted: v.pipe(
                                v.string(),
                                v.description(
                                  '**currency-formatted merchant net rate** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                              ),
                              obfsId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('ignore (Viator only)'),
                              ),
                              passbooks: v.pipe(v.string(), v.description('ignore (Viator only)')),
                              pickupHotelId: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('ignore (Viator only)'),
                              ),
                              pickupHotelName: v.pipe(
                                v.string(),
                                v.description('ignore (Viator only)'),
                              ),
                              price: v.pipe(
                                v.number(),
                                v.description(
                                  '**numeric suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                                ),
                              ),
                              priceFormatted: v.pipe(
                                v.string(),
                                v.description(
                                  '**currency-formatted suggested retail price** for *this* product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                ),
                              ),
                              priceUSD: v.pipe(
                                v.number(),
                                v.description('**numeric price of *this* product** in USD'),
                              ),
                              productCode: v.pipe(
                                v.string(),
                                v.description(
                                  '**unique alphanumeric identifier** of *this* product',
                                ),
                              ),
                              productPulledDown: v.pipe(
                                v.boolean(),
                                v.description('ignore (Viator only)'),
                              ),
                              productTitle: v.pipe(
                                v.string(),
                                v.description('**natural-language title** of *this* product'),
                              ),
                              productWidgetList: v.pipe(
                                v.string(),
                                v.description('ignore (Viator only)'),
                              ),
                              rulesApplied: v.pipe(
                                v.array(v.string()),
                                v.description('**array** of rules applied to *this* item'),
                              ),
                              savingAmount: SavingAmountSchema,
                              savingAmountFormated: SavingAmountFormatedSchema,
                              sortOrder: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('**sort-order** of *this* item summary'),
                              ),
                              startingTime: v.pipe(
                                v.string(),
                                v.description(
                                  "**starting time** of the tour in the supplier's local time zone",
                                ),
                              ),
                              supplierName: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language name** of *this* product's supplier",
                                ),
                              ),
                              supplierPhoneNumber: v.pipe(
                                v.string(),
                                v.description('**telephone number** of the supplier'),
                              ),
                              termsAndConditions: v.pipe(
                                v.string(),
                                v.description('ignore (Viator only)'),
                              ),
                              tourGradeCode: v.pipe(
                                v.string(),
                                v.description('**alphanumeric specifier** of the tour grade'),
                              ),
                              tourGradeDescription: v.pipe(
                                v.string(),
                                v.description(
                                  "**natural-language description** of *this* item's tour grade",
                                ),
                              ),
                              travelDate: v.pipe(
                                v.string(),
                                v.description(
                                  "**date** on which *this* product will operate (in the supplier's local time zone)",
                                ),
                              ),
                              travellerAgeBands: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      ageBandId: AgeBandIdSchema,
                                      count: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('**number of travelers in *this* age band'),
                                      ),
                                      description: v.pipe(
                                        v.string(),
                                        v.description(
                                          '**natural-language** description (singular) of *this* age band',
                                        ),
                                      ),
                                      pluralDescription: v.pipe(
                                        v.string(),
                                        v.description(
                                          '**natural-language** description (plural) of *this* age band',
                                        ),
                                      ),
                                      sortOrder: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('**sort order** for *this* age band'),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description('**array** of age-band objects'),
                              ),
                              voucherKey: v.pipe(
                                v.string(),
                                v.description(
                                  'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                                ),
                              ),
                              voucherOption: v.pipe(
                                v.string(),
                                v.description(
                                  '**alphanumeric specifier** of the relevant voucher option',
                                ),
                              ),
                              voucherRequirements: v.pipe(
                                v.string(),
                                v.description(
                                  '**natural-language description** of the voucher requirements for this tour (**note:** Should agree with value in `voucherOption` field)',
                                ),
                              ),
                              voucherURL: v.pipe(
                                v.string(),
                                v.description(
                                  '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                                ),
                              ),
                              vouchers: v.pipe(v.string(), v.description('ignore (Viator only)')),
                            }),
                          ),
                        ),
                        v.description('**array** of item summaries'),
                      ),
                      itineraryId: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('**numeric identifier** for *this* order'),
                      ),
                      omniPreRuleList: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('ignore (Viator only)'),
                      ),
                      paypalRedirectURL: v.pipe(v.string(), v.description('ignore (Viator only)')),
                      rulesApplied: v.pipe(
                        v.array(v.string()),
                        v.description('ignore (Viator only)'),
                      ),
                      securityToken: v.pipe(v.string(), v.description('ignore (Viator only)')),
                      sortOrder: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('**sort order** for *this* itinerary'),
                      ),
                      totalPrice: v.pipe(
                        v.number(),
                        v.description(
                          '**numeric total price (total)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                        ),
                      ),
                      totalPriceFormatted: v.pipe(
                        v.string(),
                        v.description(
                          '**currency-formatted total price (including transaction fee)** for *this* order\n- For more information, see: [Merchant pricing](#section/Key-concepts/Merchant-pricing)\n',
                        ),
                      ),
                      totalPriceUSD: v.pipe(
                        v.number(),
                        v.description('**numeric total price** of *this* order in USD'),
                      ),
                      userId: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('ignore (Viator only)'),
                      ),
                      voucherKey: v.pipe(
                        v.string(),
                        v.description(
                          'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                        ),
                      ),
                      voucherURL: v.pipe(
                        v.string(),
                        v.description(
                          '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                        ),
                      ),
                    }),
                  ),
                  v.description('**summary results** for all itinerary items'),
                ),
                itineraryFromPrice: v.pipe(v.number(), v.description('ignore (Viator only)')),
                itineraryFromPriceFormatted: v.pipe(
                  v.string(),
                  v.description('ignore (Viator only)'),
                ),
                itineraryNewPrice: v.pipe(v.number(), v.description('ignore (Viator only)')),
                itineraryNewPriceFormatted: v.pipe(
                  v.string(),
                  v.description('ignore (Viator only)'),
                ),
                itinerarySaving: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ignore (Viator only)'),
                ),
                itinerarySavingFormatted: v.pipe(v.string(), v.description('ignore (Viator only)')),
                paymentGatewayInfo: v.pipe(v.string(), v.description('ignore (Viator only)')),
                promoCode: v.pipe(v.string(), v.description('ignore (Viator only)')),
                promoCodeExpired: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                promoCodeValid: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                rulesApplied: v.pipe(v.array(v.string()), v.description('ignore (Viator only)')),
              }),
            ),
          }),
        ),
      ]),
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
      v.object({
        productCode: v.optional(v.string()),
        destId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    address: v.pipe(
                      v.string(),
                      v.description('**natural-language address** of hotel pick-up point'),
                    ),
                    brand: v.pipe(v.string(), v.description('ignore (Viator only)')),
                    city: v.pipe(
                      v.string(),
                      v.description(
                        '**natural-language name** of the destination that *this* hotel pick-up point pertains to',
                      ),
                    ),
                    destinationId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        '**unique numeric identifer** of the destination that *this* hotel pick-up point pertains to',
                      ),
                    ),
                    hotelString: v.pipe(v.string(), v.description('ignore (Viator only)')),
                    id: v.pipe(
                      v.string(),
                      v.description('**identifier** of *this* hotel pick-up point`'),
                    ),
                    latitude: v.pipe(
                      v.number(),
                      v.description(
                        "**numeric latitude component** of *this* hotel pick-up point's geolocation",
                      ),
                    ),
                    longitude: v.pipe(
                      v.number(),
                      v.description(
                        "**numeric longitude component** of *this* hotel pick-up point's geolocation",
                      ),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('**natural-language name** of hotel pick-up point'),
                    ),
                    notes: v.pipe(
                      v.string(),
                      v.description('**natural-language notes** about *this* hotel pick-up point'),
                    ),
                    phone: v.pipe(
                      v.string(),
                      v.description('**phone number** of *this* hotel pick-up point'),
                    ),
                    postcode: v.pipe(
                      v.string(),
                      v.description('**post code** of *this* hotel pick-up point'),
                    ),
                    productCodes: v.pipe(
                      v.array(v.string()),
                      v.description(
                        '**array** of product codes pertaining to *this* hotel pick-up point',
                      ),
                    ),
                    sortOrder: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**sort-order** of *this* hotel pick-up point'),
                    ),
                  }),
                ),
              ),
              v.description('**array** of hotel pick-up objects'),
            ),
          }),
        ),
      ]),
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
      v.object({
        voucherKey: v.optional(v.string()),
        email: v.optional(v.string()),
        itineraryOrItemId: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.partial(
              v.object({
                bookerEmail: v.pipe(
                  v.string(),
                  v.description('**email address** of the entity that booked the tour'),
                ),
                bookingDate: v.pipe(
                  v.string(),
                  v.description('**date** on which the booking was made'),
                ),
                bookingStatus: BookingStatusItinerarySchema,
                currencyCode: v.pipe(
                  v.string(),
                  v.description('**currency code** for the currency in which pricing is displayed'),
                ),
                distributorRef: v.pipe(
                  v.string(),
                  v.description('**reference code** for the distributor'),
                ),
                exchangeRate: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**exchange rate** applied to the pricing'),
                ),
                hasVoucher: v.pipe(
                  v.boolean(),
                  v.description('**indicator**: `true` if a voucher exists'),
                ),
                itemSummaries: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        barcodeOption: v.pipe(
                          v.string(),
                          v.description(
                            'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                          ),
                        ),
                        barcodeType: v.pipe(
                          v.string(),
                          v.description('**alphanumeric code** specifying the type of barcode'),
                        ),
                        bookingEngineId: BookingEngineIdResponseSchema,
                        bookingStatus: BookingStatusItemSchema,
                        currencyCode: v.pipe(
                          v.string(),
                          v.description(
                            '**currency code** for the currency in which pricing is displayed',
                          ),
                        ),
                        departsFrom: v.pipe(
                          v.string(),
                          v.description(
                            "**natural-language description** of *this* item's departure location",
                          ),
                        ),
                        departurePoint: v.pipe(
                          v.string(),
                          v.description(
                            "**natural-language description** of the product's departure point",
                          ),
                        ),
                        departurePointAddress: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language address** of the departure point for the product',
                          ),
                        ),
                        departurePointDirections: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language description** of how to access the departure point for the product',
                          ),
                        ),
                        destId: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            '**unique numeric identifier** of the destination in which the product operates',
                          ),
                        ),
                        distributorItemRef: v.pipe(
                          v.string(),
                          v.description('**alphanumeric reference code** of the distributor item'),
                        ),
                        hoursConfirmed: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                          ),
                        ),
                        itemId: v.pipe(
                          v.string(),
                          v.description(
                            'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                          ),
                        ),
                        itineraryId: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ignore (Viator only)'),
                        ),
                        languageServicesLanguageCode: v.pipe(
                          v.string(),
                          v.description(
                            '**language code** for the language that the product operates in',
                          ),
                        ),
                        lastRetailPrice: v.pipe(
                          v.number(),
                          v.description('**currency-formatted merchant net rate** of *this* item'),
                        ),
                        lastRetailPriceFormatted: v.pipe(
                          v.string(),
                          v.description('**currency-formatted retail price** of *this* item'),
                        ),
                        leadTravellerFirstname: v.pipe(
                          v.string(),
                          v.description('**first name** of the lead traveler'),
                        ),
                        leadTravellerSurname: v.pipe(
                          v.string(),
                          v.description('**surname** of the lead traveler'),
                        ),
                        leadTravellerTitle: v.pipe(
                          v.string(),
                          v.description("**title** of the lead traveler's name"),
                        ),
                        merchantCancellable: v.pipe(
                          v.boolean(),
                          v.description(
                            'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                          ),
                        ),
                        merchantNetPrice: v.pipe(
                          v.number(),
                          v.description(
                            '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                        ),
                        merchantNetPriceFormatted: v.pipe(
                          v.string(),
                          v.description(
                            '**currency-formatted merchant net rate** of *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                        ),
                        merchantTermsAndConditions: v.partial(
                          v.object({
                            amountRefundable: v.pipe(
                              v.string(),
                              v.description(
                                '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                              ),
                            ),
                            cancellationFromTourDate: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    dayRangeMax: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                      ),
                                    ),
                                    dayRangeMin: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**number** of days prior to the tour start date that *this* policy window ends',
                                      ),
                                    ),
                                    percentageRefundable: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**percentage** of total price refundable if cancelled within *this* time window',
                                      ),
                                    ),
                                    policyEndTimestamp: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**Unix timestamp** giving the exact time the policy ends',
                                      ),
                                    ),
                                    policyStartTimestamp: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        '**Unix timestamp** giving the exact time the policy commences',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('**array** of cancellation policy objects'),
                            ),
                            termsAndConditions: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language description** of the terms and conditions for *this* product',
                              ),
                            ),
                          }),
                        ),
                        obfsId: v.pipe(v.string(), v.description('ignore (Viator only)')),
                        passbooks: v.pipe(v.string(), v.description('ignore (Viator only)')),
                        price: v.pipe(
                          v.number(),
                          v.description(
                            '**numeric merchant total price** of the product that was booked\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                        ),
                        priceFormatted: v.pipe(
                          v.string(),
                          v.description(
                            '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                          ),
                        ),
                        priceUSD: v.number(),
                        productCode: v.pipe(
                          v.string(),
                          v.description(
                            '**unique alphanumeric identifier** of the product that was booked',
                          ),
                        ),
                        productPulledDown: v.boolean(),
                        productTitle: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language description** of the product that was booked',
                          ),
                        ),
                        productWidgetList: v.pipe(
                          v.string(),
                          v.description('ignore (Viator only)'),
                        ),
                        rulesApplied: v.pipe(v.string(), v.description('ignore (Viator only)')),
                        savingAmount: SavingAmountSchema,
                        savingAmountFormated: SavingAmountFormatedSchema,
                        sortOrder: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('**sort order** of *this* item summary'),
                        ),
                        termsAndConditions: v.pipe(
                          v.string(),
                          v.description('ignore (Viator only)'),
                        ),
                        tourGradeCode: v.pipe(
                          v.string(),
                          v.description(
                            '**alphanumeric identifier** of the tour grade of the product that was booked',
                          ),
                        ),
                        tourGradeDescription: v.pipe(
                          v.string(),
                          v.description('**natural-language description** of *this* tour grade'),
                        ),
                        travelDate: v.pipe(
                          v.string(),
                          v.description('**date** of travel for the product that was booked'),
                        ),
                        travellerAgeBands: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                ageBandId: AgeBandIdSchema,
                                count: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('**number** of travelers in *this* age band'),
                                ),
                                description: v.pipe(
                                  v.string(),
                                  v.description(
                                    '**natural-language description** (singular) of *this* age band',
                                  ),
                                ),
                                pluralDescription: v.pipe(
                                  v.string(),
                                  v.description(
                                    '**natural-language description** (plural) of *this* age band',
                                  ),
                                ),
                                sortOrder: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('**sort order** for *this* age band'),
                                ),
                              }),
                            ),
                          ),
                          v.description('**array** of age band objects'),
                        ),
                        voucherKey: v.pipe(
                          v.string(),
                          v.description(
                            'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                          ),
                        ),
                        voucherOption: v.pipe(
                          v.string(),
                          v.description(
                            '**specifier** of the rules pertaining to the use of the voucher',
                          ),
                        ),
                        voucherRequirements: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language description** of the requirements for using the voucher',
                          ),
                        ),
                        voucherURL: v.pipe(
                          v.string(),
                          v.description(
                            '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                          ),
                        ),
                        vouchers: v.pipe(v.string(), v.description('ignore (Viator only)')),
                      }),
                    ),
                  ),
                  v.description('**array** of item summary objects'),
                ),
                itineraryId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ignore (Viator only)'),
                ),
                rulesApplied: v.pipe(v.string(), v.description('ignore (Viator only)')),
                sortOrder: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**sort order** for the booking object'),
                ),
                totalPrice: v.pipe(
                  v.number(),
                  v.description(
                    '**numeric merchant total price** for *this* booking\nFor more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  ),
                ),
                totalPriceFormatted: v.pipe(
                  v.string(),
                  v.description(
                    '**currency-formatted merchant total price** of *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                  ),
                ),
                totalPriceUSD: v.pipe(
                  v.number(),
                  v.description('**numeric merchant total price** of this booking in USD'),
                ),
                userId: v.pipe(v.string(), v.description('ignore (Viator only)')),
                voucherKey: v.pipe(
                  v.string(),
                  v.description(
                    'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                  ),
                ),
                voucherURL: v.pipe(
                  v.string(),
                  v.description(
                    '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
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
      v.object({
        voucherKey: v.optional(v.string()),
        email: v.optional(v.string()),
        itemId: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.partial(
                v.object({
                  bookerEmail: v.pipe(
                    v.string(),
                    v.description('**email address** of the entity that booked the tour'),
                  ),
                  bookingDate: v.pipe(
                    v.string(),
                    v.description('**date** on which the booking was made'),
                  ),
                  bookingStatus: BookingStatusItinerarySchema,
                  currencyCode: v.pipe(
                    v.string(),
                    v.description(
                      '**currency code** for the currency in which pricing is displayed',
                    ),
                  ),
                  distributorRef: v.pipe(
                    v.string(),
                    v.description('**reference code** for the distributor'),
                  ),
                  exchangeRate: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('ignore (Viator only)'),
                  ),
                  hasVoucher: v.pipe(
                    v.boolean(),
                    v.description('**indicator**: `true` if a voucher exists'),
                  ),
                  itemSummaries: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          barcodeOption: v.pipe(
                            v.string(),
                            v.description(
                              'Indicates whether a voucher is required for each passenger; or, whether the requirement is one voucher per group booking.',
                            ),
                          ),
                          barcodeType: v.pipe(
                            v.string(),
                            v.description('**alphanumeric code** specifying the type of barcode'),
                          ),
                          bookingEngineId: BookingEngineIdResponseSchema,
                          bookingStatus: BookingStatusItemSchema,
                          currencyCode: v.pipe(
                            v.string(),
                            v.description(
                              '**currency code** for the currency in which pricing is displayed',
                            ),
                          ),
                          departsFrom: v.pipe(
                            v.string(),
                            v.description(
                              "**natural-language description** of *this* item's departure location",
                            ),
                          ),
                          departurePoint: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language description** of the product departure point',
                            ),
                          ),
                          departurePointAddress: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language address** of the departure point for the product',
                            ),
                          ),
                          departurePointDirections: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language description** of how to access the departure point for the product',
                            ),
                          ),
                          destId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '**unique numeric identifier** of the destination in which the product operates',
                            ),
                          ),
                          distributorItemRef: v.pipe(
                            v.string(),
                            v.description(
                              '**alphanumeric reference code** of the distributor item',
                            ),
                          ),
                          hoursConfirmed: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The `hoursConfirmed` field also indicates if the product is freesale or on request. The `hoursConfirmed` value is the approximate window for confirmation in hours, which can be presented to the customer. A value of `0` means that the product is **freesale**, and a value greater than `0` means that the product is **on-request**.\n',
                            ),
                          ),
                          itemId: v.pipe(
                            v.string(),
                            v.description(
                              'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                            ),
                          ),
                          itineraryId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('ignore (Viator only)'),
                          ),
                          languageServicesLanguageCode: v.pipe(
                            v.string(),
                            v.description(
                              '**language code** for the language that the product operates in',
                            ),
                          ),
                          lastRetailPrice: v.pipe(
                            v.number(),
                            v.description('**numeric last retail price** of *this* item'),
                          ),
                          lastRetailPriceFormatted: v.pipe(
                            v.string(),
                            v.description('**currency-formatted retail price** of *this* item'),
                          ),
                          leadTravellerFirstname: v.pipe(
                            v.string(),
                            v.description('**first name** of the lead traveler'),
                          ),
                          leadTravellerSurname: v.pipe(
                            v.string(),
                            v.description('**surname** of the lead traveler'),
                          ),
                          leadTravellerTitle: v.pipe(
                            v.string(),
                            v.description("**title** of the lead traveler's name"),
                          ),
                          merchantCancellable: v.pipe(
                            v.boolean(),
                            v.description(
                              'ignore (Viator only)\n\nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                            ),
                          ),
                          merchantNetPrice: v.pipe(
                            v.number(),
                            v.description(
                              '**numeric merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          merchantNetPriceFormatted: v.pipe(
                            v.string(),
                            v.description(
                              '**currency-formatted merchant net rate** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          merchantTermsAndConditions: v.partial(
                            v.object({
                              amountRefundable: v.pipe(
                                v.string(),
                                v.description(
                                  '**currency-formatted** amount that will be refunded if the cancellation is processed now.',
                                ),
                              ),
                              cancellationFromTourDate: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      dayRangeMax: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          '**number** of days prior to the tour start date that *this* policy window begins. `null` signifies open-endedness',
                                        ),
                                      ),
                                      dayRangeMin: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          '**number** of days prior to the tour start date that *this* policy window ends',
                                        ),
                                      ),
                                      percentageRefundable: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          '**percentage** of total price refundable if cancelled within *this* time window',
                                        ),
                                      ),
                                      policyEndTimestamp: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          '**Unix timestamp** giving the exact time the policy ends',
                                        ),
                                      ),
                                      policyStartTimestamp: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          '**Unix timestamp** giving the exact time the policy commences',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description('**array** of cancellation policy objects'),
                              ),
                              termsAndConditions: v.pipe(
                                v.string(),
                                v.description(
                                  '**natural-language description** of the terms and conditions for *this* product',
                                ),
                              ),
                            }),
                          ),
                          obfsId: v.pipe(v.string(), v.description('ignore (Viator only)')),
                          passbooks: v.pipe(v.string(), v.description('ignore (Viator only)')),
                          price: v.pipe(
                            v.number(),
                            v.description(
                              '**numeric merchant total price** for the booked product\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          priceFormatted: v.pipe(
                            v.string(),
                            v.description(
                              '**currency-formatted merchant total price** for *this* item\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          priceUSD: v.pipe(
                            v.number(),
                            v.description('**numeric merchant total price** of the item in USD'),
                          ),
                          productCode: v.pipe(
                            v.string(),
                            v.description(
                              '**unique alphanumeric identifier** of the product that was booked',
                            ),
                          ),
                          productPulledDown: v.pipe(
                            v.boolean(),
                            v.description('ignore (Viator only)'),
                          ),
                          productTitle: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language description** of the product that was booked',
                            ),
                          ),
                          productWidgetList: v.pipe(
                            v.string(),
                            v.description('ignore (Viator only)'),
                          ),
                          rulesApplied: v.pipe(v.string(), v.description('ignore (Viator only)')),
                          savingAmount: SavingAmountSchema,
                          savingAmountFormated: SavingAmountFormatedSchema,
                          sortOrder: v.pipe(v.number(), v.integer()),
                          termsAndConditions: v.pipe(
                            v.string(),
                            v.description('ignore (Viator only)'),
                          ),
                          tourGradeCode: v.pipe(
                            v.string(),
                            v.description(
                              '**alphanumeric identifier** of the tour grade of the product that was booked',
                            ),
                          ),
                          tourGradeDescription: v.pipe(
                            v.string(),
                            v.description('**natural-language description** of *this* tour grade'),
                          ),
                          travelDate: v.pipe(
                            v.string(),
                            v.description('**date** of travel for the product that was booked'),
                          ),
                          travellerAgeBands: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  ageBandId: AgeBandIdSchema,
                                  count: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('**number** of travelers in *this* age band'),
                                  ),
                                  description: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**natural-language description** (singular) of *this* age band',
                                    ),
                                  ),
                                  pluralDescription: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**natural-language description** (plural) of *this* age band',
                                    ),
                                  ),
                                  sortOrder: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('**sort order** for *this* age band'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('**array** of age band objects'),
                          ),
                          voucherKey: v.pipe(
                            v.string(),
                            v.description(
                              'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                            ),
                          ),
                          voucherOption: v.pipe(
                            v.string(),
                            v.description(
                              '**specifier** of the rules pertaining to the use of the voucher',
                            ),
                          ),
                          voucherRequirements: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language description** of the requirements for using the voucher',
                            ),
                          ),
                          voucherURL: v.pipe(
                            v.string(),
                            v.description(
                              '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                            ),
                          ),
                          vouchers: v.pipe(v.string(), v.description('ignore (Viator only)')),
                        }),
                      ),
                    ),
                    v.description('**array** of item summary objects'),
                  ),
                  itineraryId: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('ignore (Viator only)'),
                  ),
                  rulesApplied: v.pipe(v.string(), v.description('ignore (Viator only)')),
                  sortOrder: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**sort order** for *this* result'),
                  ),
                  totalPrice: v.pipe(
                    v.number(),
                    v.description(
                      '**numeric merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    ),
                  ),
                  totalPriceFormatted: v.pipe(
                    v.string(),
                    v.description(
                      '**currency-formatted merchant total price** for *this* booking\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                    ),
                  ),
                  totalPriceUSD: v.pipe(
                    v.number(),
                    v.description('**numeric merchant total price** of this booking in USD'),
                  ),
                  userId: v.pipe(v.string(), v.description('ignore (Viator only)')),
                  voucherKey: v.pipe(
                    v.string(),
                    v.description(
                      'Unique reference for the voucher for this booking that can be used as a request parameter to search for existing bookings using the [/booking/mybookings](#operation/bookingMybookings) and [/booking/pastbooking](#operation/bookingPastbooking) endpoints',
                    ),
                  ),
                  voucherURL: v.pipe(
                    v.string(),
                    v.description(
                      '**URL of the voucher** for *this* product (if available). The customer can access this URL to retrieve their voucher.',
                    ),
                  ),
                }),
              ),
              v.description('**object** containing pricing matrix information'),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          bookingDate: v.pipe(
            v.string(),
            v.description(
              '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** of the currency in which to display pricing information',
            ),
          ),
          productCode: v.pipe(
            v.string(),
            v.description(
              '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
            ),
          ),
          tourGradeCode: v.pipe(
            v.string(),
            v.description(
              '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
            ),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.array(
              v.partial(
                v.object({
                  ageBandPrices: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          bandId: BandIdSchema,
                          maximumCountRequired: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '**maximum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the largest group size you are interested in making a booking for\n',
                            ),
                          ),
                          minimumCountRequired: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '**minimum number of travelers** that this pricing schedule can be applied to\n- use this field to specify the smallest group size you are interested in making a booking for\n',
                            ),
                          ),
                          prices: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  currencyCode: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**currency code** for the currency in which pricing is displayed',
                                    ),
                                  ),
                                  merchantNetPrice: v.pipe(
                                    v.number(),
                                    v.description(
                                      '**numeric merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    ),
                                  ),
                                  merchantNetPriceFormatted: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**currency-formatted merchant net rate** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    ),
                                  ),
                                  minNoOfTravellersRequiredForPrice: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      "**minimum number of travelers** that this pricing schedule can be applied to; e.g., '3' means that the price is for a group of three people or more",
                                    ),
                                  ),
                                  price: v.pipe(
                                    v.number(),
                                    v.description(
                                      '**numeric suggested retail price** for *this* age band\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    ),
                                  ),
                                  priceFormatted: v.pipe(
                                    v.string(),
                                    v.description(
                                      '**currency-formatted suggested retail price** for *this* age band and the suggested sell price\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                                    ),
                                  ),
                                  sortOrder: v.pipe(
                                    v.string(),
                                    v.description('**sort order** for *this* pricing object'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              '**array** of prices available for *this* age band (based on the min and max count required)',
                            ),
                          ),
                          sortOrder: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('**sort order** for *this* age band'),
                          ),
                        }),
                      ),
                    ),
                    v.description('**array** of age band pricing objects'),
                  ),
                  bookingDate: v.pipe(
                    v.string(),
                    v.description('**date** for which to retrieve pricing information'),
                  ),
                  pricingUnit: v.pipe(
                    v.string(),
                    v.description(
                      "**unit** in which pricing is calculated (currently, only 'per person' is supported)\n- see [Understanding the pricingUnit field](#section/Using-the-API/Understanding-the-pricingUnit-field) for more information\n",
                    ),
                  ),
                  sortOrder: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**sort order** for *this* response object'),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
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
      v.pipe(
        v.partial(
          v.object({
            bookingDateFrom: v.pipe(
              v.string(),
              v.description('**earliest date** for *this* booking (must be in the future)'),
            ),
            bookingDateTo: v.pipe(
              v.string(),
              v.description('**latest date** for *this* booking (must be in the future)'),
            ),
            distributorItemRefs: v.pipe(
              v.array(v.string()),
              v.description(
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
              ),
            ),
            distributorRefs: v.pipe(
              v.array(v.string()),
              v.description('**array** of partner-defined distributor reference identifiers'),
            ),
            itemIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**numeric item identifier**'),
                ),
              ),
              v.description('**array** of item identifiers to check'),
            ),
            leadFirstName: v.pipe(v.string(), v.description('**first name** of the lead traveler')),
            leadSurname: v.pipe(v.string(), v.description('**surname** of the lead traveler')),
            test: v.pipe(
              v.boolean(),
              v.description(
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
              ),
            ),
          }),
        ),
        v.description('**note**: all items are optional, but at least one needs to be included'),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.partial(
                v.object({
                  bookingDate: v.pipe(v.string(), v.description('**date**: of *this* booking')),
                  bookingStatus: BookingStatusItinerarySchema,
                  distributorRef: v.pipe(
                    v.string(),
                    v.description(
                      '**alphanumeric identifer** of the distributor for *this* booking',
                    ),
                  ),
                  itemSummaries: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          bookingStatus: BookingStatusItemSchema,
                          distributorItemRef: v.pipe(
                            v.string(),
                            v.description(
                              '**partner-defined distributor item reference identifier**',
                            ),
                          ),
                          itemId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                            ),
                          ),
                          itineraryId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('ignore (Viator only)'),
                          ),
                          sortOrder: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('**sort order** for *this* item'),
                          ),
                          travelDate: v.pipe(v.string(), v.description('**date** of the booking')),
                        }),
                      ),
                    ),
                    v.description('**array** of item summary objects'),
                  ),
                  itineraryId: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('ignore (Viator only)'),
                  ),
                  sortOrder: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**sort order** for *this* response'),
                    v.metadata({
                      examples: [
                        { $ref: '#/components/examples/product-example-1/value/data/pas' },
                      ],
                    }),
                  ),
                }),
              ),
              v.description('**object** containing booking status and details'),
            ),
          }),
        ),
      ]),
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
      v.pipe(
        v.partial(
          v.object({
            bookingDateFrom: v.pipe(
              v.string(),
              v.description(
                '**earliest date** for when the booking(s) in question were made (must be in the future)',
              ),
            ),
            bookingDateTo: v.pipe(
              v.string(),
              v.description(
                '**latest date** for when the booking(s) in question were made (must be in the future)',
              ),
            ),
            distributorItemRefs: v.pipe(
              v.array(v.string()),
              v.description(
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
              ),
            ),
            distributorRefs: v.pipe(
              v.array(v.string()),
              v.description('**array** of partner-defined distributor reference identifiers'),
            ),
            itemIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**numeric item identifier**'),
                ),
              ),
              v.description(
                '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
              ),
            ),
            leadFirstName: v.pipe(v.string(), v.description('**first name** of the lead traveler')),
            leadSurname: v.pipe(v.string(), v.description('**surname** of the lead traveler')),
            test: v.pipe(
              v.boolean(),
              v.description(
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
              ),
            ),
          }),
        ),
        v.description('**note**: all items are optional, but at least one needs to be included'),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    bookingStatus: BookingStatusItemSchema,
                    distributorItemRef: v.pipe(
                      v.string(),
                      v.description('**partner-defined distributor item reference identifier**'),
                    ),
                    itemId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Booking-reference number generated by Viator\n- **Note**: For more information, see: [Booking references](#section/Key-concepts/Booking-references)\n',
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                '**array** containing item ids and their associated booking status object',
              ),
            ),
          }),
        ),
      ]),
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
      v.object({
        leadLastName: v.optional(v.string()),
        itemId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        embeddedResources: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        voucherKey: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '3299307:93c7f36a56b18ba1068787ba7fb7988da5c8ad08db77604110141ff21498603e:600033670',
              ],
            }),
          ),
        ),
        fullHTML: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mobileVoucher: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(v.string(), v.description('**HTML-formatted** voucher content')),
          }),
        ),
      ]),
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
    .output(v.array(CancellationReasonsResponseSchema)),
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
      v.object({
        'booking-reference': v.string(),
        reasonCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
            ),
            v.metadata({ examples: ['Customer_Service.I_canceled_my_entire_trip'] }),
          ),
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
    .input(v.object({ 'booking-reference': v.string() }))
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
      v.partial(
        v.object({
          allGood: v.pipe(
            v.nullable(v.boolean()),
            v.description('**indicator**: `true` signifies health'),
          ),
          capiOk: v.pipe(
            v.nullable(v.boolean()),
            v.description('**indicator**: `true` signifies health'),
          ),
          dbOk: v.pipe(
            v.nullable(v.boolean()),
            v.description('**indicator**: `true` signifies health'),
          ),
          memcachedOk: v.pipe(
            v.nullable(v.boolean()),
            v.description('**indicator**: `true` signifies health'),
          ),
          message: v.pipe(
            v.nullable(v.string()),
            v.description(
              '**natural-language description** of any issues regarding the health of the API',
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          cancelItems: v.pipe(
            v.array(
              v.partial(
                v.object({
                  cancelCode: v.pipe(
                    v.string(),
                    v.description(
                      '**cancellation code** that describes the reason for the cancellation\n- see: [Suggested cancellation codes](#suggested-cancellation-codes)\n',
                    ),
                    v.metadata({ examples: ['82'] }),
                  ),
                  cancelDescription: v.pipe(
                    v.string(),
                    v.description(
                      '**natural-language description** of the reason for cancellation (a reason must be provided if `cancelCode` is `62` or `66`)',
                    ),
                    v.metadata({ examples: [''] }),
                  ),
                  distributorItemRef: v.pipe(
                    v.string(),
                    v.description('**alphanumeric reference code** of the distributor item'),
                    v.metadata({ examples: ['JdpItin001'] }),
                  ),
                  itemId: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**numeric identifier** of item to cancel in itinerary'),
                    v.metadata({ examples: [330056] }),
                  ),
                }),
              ),
            ),
            v.description('**array** of objects detailing itinerary items to cancel'),
          ),
          distributorRef: v.pipe(
            v.string(),
            v.description(
              '**itinerary reference identifier** (partner defined) for the booking to cancel',
            ),
            v.metadata({ examples: ['Jdp122'] }),
          ),
          itineraryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('**numeric identifier** for the itinerary'),
            v.metadata({ examples: [1234655] }),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.partial(
              v.object({
                cancelItems: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        cancellationResponseDescription: v.pipe(
                          v.string(),
                          v.description('See Response codes table'),
                          v.metadata({ examples: ['No further action required'] }),
                        ),
                        cancellationResponseStatusCode: v.pipe(
                          v.string(),
                          v.description(
                            'See [cancellation response codes table](#cancellation-response-status-codes-and-their-meanings)',
                          ),
                          v.metadata({ examples: ['Confirmed'] }),
                        ),
                        distributorItemRef: v.pipe(
                          v.string(),
                          v.description('**alphanumeric reference code** of the distributor item'),
                          v.metadata({ examples: ['ItinItemRef012'] }),
                        ),
                        itemId: v.pipe(
                          v.string(),
                          v.description('**numeric identifier** of the item to cancel'),
                          v.metadata({ examples: ['600088255'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description('**array** of items to be cancelled'),
                ),
                distributorRef: v.pipe(
                  v.string(),
                  v.description('**reference code** for the distributor'),
                  v.metadata({ examples: ['ItinRef012'] }),
                ),
                itineraryId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**numeric** identifier for the itinerary'),
                  v.metadata({ examples: [3331605] }),
                ),
              }),
            ),
          }),
        ),
      ]),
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
      v.object({
        currencyCode: v.optional(v.string()),
        sortOrder: v.optional(
          v.picklist(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D']),
        ),
        voucherOption: v.optional(v.picklist(['VOUCHER_PAPER_ONLY', 'VOUCHER_E'])),
        code: v.optional(v.string()),
        showUnavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        excludeTourGradeAvailability: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.partial(
                v.object({
                  additionalInfo: v.pipe(
                    v.array(v.string()),
                    v.description(
                      '**array** of HTML-formatted clauses providing additional information about *this* product, such as:\n- when the confirmation will be received (i.e. at time of booking, or within 48 hours of booking etc)\n- accessibility options; such as whether wheelchair access is available\n- particulars about the pick-up location and process\n- **Note**: may contain basic HTML mark-up tags – e.g., br, li, b, u, p, i, ul and ol\n',
                    ),
                  ),
                  admission: v.pipe(v.nullable(v.string()), v.description('ignore (Viator only)')),
                  ageBands: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          adult: v.pipe(
                            v.boolean(),
                            v.description(
                              '**indicator**: `true` if *this* age band describes adults (not children)',
                            ),
                          ),
                          ageFrom: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '**numeric lower age limit** of the age range defined by *this* age band',
                            ),
                          ),
                          ageTo: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '**numeric upper age limit** of the age range included in *this* age band',
                            ),
                          ),
                          bandId: BandIdSchema,
                          count: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '**number** of participants in *this* age band required to book the product',
                            ),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language description** (singular) of *this* age band',
                            ),
                          ),
                          pluralDescription: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language description** (plural) of *this* age band',
                            ),
                          ),
                          sortOrder: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('**sort order** for *this* age band object'),
                          ),
                          treatAsAdult: v.pipe(
                            v.boolean(),
                            v.description(
                              '**indicator**: `true` if members of this age band are considered to be adults',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      '**array** of age band objects detailing the age bands available for *this* product\n  \n- **note**: only the age bands listed here can book this product using the [/booking/book](#operation/bookingBook) service\n',
                    ),
                  ),
                  allTravellerNamesRequired: v.pipe(
                    v.boolean(),
                    v.description(
                      '**indicator**: `true` if all traveler names are required.&lt;br /&gt;**Note**: if set to `true`, then all passenger names must be included in the booking request, and all must be unique. Placeholder names cannot be used.',
                    ),
                  ),
                  applePassSupported: v.pipe(
                    v.boolean(),
                    v.description('**indicator**: `true` if Apple Wallet is supported'),
                  ),
                  available: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                  bookingEngineId: BookingEngineIdSchema,
                  bookingQuestions: v.array(
                    v.partial(
                      v.object({
                        message: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language instructions** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                        ),
                        questionId: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            '**unique numeric identifier** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                        ),
                        required: v.pipe(
                          v.boolean(),
                          v.description(
                            '**boolean indicator**:\n- `true` if the answer to *this* booking question &lt;u&gt;must&lt;/u&gt; be included in the request object to the b service when booking *this* product\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                        ),
                        sortOrder: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('**sort order** for *this* booking question'),
                        ),
                        stringQuestionId: v.pipe(
                          v.string(),
                          v.description(
                            '**unique alphanumeric identifier** for the booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                        ),
                        subTitle: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language subtitle** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                        ),
                        title: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language title** for *this* booking question\n- **note**: see [Booking questions](#section/Appendices/Booking-questions) for more information\n',
                          ),
                        ),
                      }),
                    ),
                  ),
                  catIds: v.pipe(
                    v.array(v.pipe(v.number(), v.integer())),
                    v.description(
                      '**list** of unique numeric category identifiers that *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                    ),
                  ),
                  city: v.pipe(
                    v.string(),
                    v.description(
                      '**name** of city or destination that *this* product operates in',
                    ),
                  ),
                  code: v.pipe(
                    v.string(),
                    v.description('**unique alphanumeric identifier** of *this* product'),
                  ),
                  country: v.pipe(
                    v.string(),
                    v.description(
                      '**natural-language name** of the country in which *this* product operates',
                    ),
                  ),
                  currencyCode: v.pipe(
                    v.string(),
                    v.description(
                      "**currency** in which to display *this* product's pricing details",
                    ),
                  ),
                  departurePoint: v.pipe(
                    v.string(),
                    v.description(
                      "**HTML-formatted natural-language description** of *this* product's departure location",
                    ),
                  ),
                  departureTime: v.pipe(
                    v.string(),
                    v.description(
                      "**HTML-formatted natural-language description** of *this* product's departure times\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n",
                    ),
                  ),
                  departureTimeComments: v.pipe(
                    v.string(),
                    v.description(
                      '**HTML-formatted natural-language description** of extra information pertaining to product departure times',
                    ),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description(
                      '**HTML-formatted natural-language description** of *this* product (extended)',
                    ),
                  ),
                  destinationId: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '**unique numeric identifier** of the destination in which *this* product is located\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
                    ),
                  ),
                  duration: v.pipe(
                    v.string(),
                    v.description("**natural-language description** of *this* product's duration"),
                  ),
                  essential: v.pipe(v.nullable(v.string()), v.description('ignore (Viator only)')),
                  exclusions: v.pipe(
                    v.array(v.string()),
                    v.description(
                      '**array** of HTML-formatted natural-language exclusions for *this* product\n- may contain basic HTML mark-up - e.g., br, li, b, u, p, i, ul and ol\n',
                    ),
                  ),
                  highlights: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('ignore (Viator only)'),
                  ),
                  hotelPickup: v.pipe(
                    v.boolean(),
                    v.description(
                      "**indicator**: `true` if *this* product offers hotel pick-up; if so, you will need to collect the user's hotel details",
                    ),
                  ),
                  inclusions: v.pipe(
                    v.array(v.string()),
                    v.description(
                      '**array** of HTML-formatted features included in *this* product\n- may contain basic HTML mark-up tags; e.g., br, li, b, u, p, i, ul and ol\n',
                    ),
                  ),
                  itinerary: v.pipe(
                    v.string(),
                    v.description(
                      '**HTML-formatted description** of the itinerary of *this* tour if available\n- may contain basic HTML tags; e.g., br, li, b, u, p, i, ul and ol\n',
                    ),
                  ),
                  location: v.pipe(
                    v.string(),
                    v.description(
                      "**natural-language description** of *this* product's location\n-  can be a combination of the country and city, or a custom location\n",
                    ),
                  ),
                  mapURL: v.pipe(
                    v.nullable(v.string()),
                    v.description("**URL** of this product's map (usually an image)"),
                  ),
                  maxTravellerCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '**maximum number of travelers** allowed per-booking for *this* product',
                    ),
                  ),
                  merchantCancellable: v.pipe(
                    v.boolean(),
                    v.description(
                      'ignore (Viator only)\n\n      \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
                    ),
                  ),
                  merchantNetPriceFrom: MerchantNetPriceFromSchema,
                  merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
                  merchantTermsAndConditions: v.nullable(
                    v.partial(
                      v.object({
                        amountRefundable: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description(
                            'Usually shows the total amount refundable if the cancellation is processed now. `null` in /product as no booking has been made.',
                          ),
                        ),
                        cancellationFromTourDate: v.array(
                          v.partial(
                            v.object({
                              dayRangeMax: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description(
                                  '**number** of days prior to the tour start date that *this* policy window begins',
                                ),
                              ),
                              dayRangeMin: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**number** of days prior to the tour start date that *this* policy window ends',
                                ),
                              ),
                              percentageRefundable: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  '**percentage** of total price refundable if cancelled within *this* time window',
                                ),
                              ),
                              policyEndTimestamp: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description(
                                  'Usually shows the Unix timestamp giving the exact time the policy ends. `null` in /product as no booking has yet been made.',
                                ),
                              ),
                              policyStartTimestamp: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description(
                                  'Usually shows the Unix timestamp giving the exact time the policy commences. `null` in /product as no booking has yet been made.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        merchantTermsAndConditionsType: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            '**numeric identifier** for the merchant terms and conditions type for *this* product',
                          ),
                        ),
                        termsAndConditions: v.pipe(
                          v.string(),
                          v.description(
                            '**natural-language description** of the terms and conditions for *this* product',
                          ),
                        ),
                      }),
                    ),
                  ),
                  onRequestPeriod: OnRequestPeriodSchema,
                  onSale: OnSaleSchema,
                  operates: v.pipe(
                    v.string(),
                    v.description(
                      "**HTML-formatted natural-language description** of *this* product's operation frequency",
                    ),
                  ),
                  panoramaCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**number** of panoramic images available for *this* product'),
                  ),
                  pas: v.pipe(v.object({}), v.description('ignore (Viator only)')),
                  passengerAttributes: v.pipe(
                    v.nullable(
                      v.array(
                        v.partial(
                          v.object({
                            customAttribute_kgs: v.pipe(
                              v.string(),
                              v.description('ignore (Viator only)'),
                            ),
                            customAttribute_lbs: v.pipe(
                              v.string(),
                              v.description('ignore (Viator only)'),
                            ),
                            errorMissingMessage: v.pipe(
                              v.string(),
                              v.description('ignore (Viator only)'),
                            ),
                            errorValidationMessage: v.pipe(
                              v.string(),
                              v.description('ignore (Viator only)'),
                            ),
                            questionId: v.pipe(v.string(), v.description('ignore (Viator only)')),
                            required: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                            title: v.pipe(v.string(), v.description('ignore (Viator only)')),
                            validateType: v.pipe(v.string(), v.description('ignore (Viator only)')),
                          }),
                        ),
                      ),
                    ),
                    v.description('ignore (Viator only)'),
                  ),
                  photoCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**number** of user photos available for *this* product'),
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
                    v.description(
                      "**natural-language name** of *this* product's primary destination",
                    ),
                  ),
                  primaryDestinationUrlName: v.pipe(
                    v.string(),
                    v.description(
                      '**URL-formatted name** of the destination in which *this* product is located',
                    ),
                  ),
                  primaryGroupId: v.pipe(
                    v.nullable(v.string()),
                    v.description('ignore (Viator only)'),
                  ),
                  productPhotos: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          caption: v.pipe(
                            v.string(),
                            v.description('**natural-language caption** for *this* photo'),
                          ),
                          photoURL: v.pipe(v.string(), v.description('**URL** of *this* photo')),
                          supplier: v.pipe(
                            v.string(),
                            v.description(
                              '**natural-language name** of the supplier of *this* photo',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      '**array** of image objects detailing images available for *this* product',
                    ),
                  ),
                  productUrlName: v.pipe(
                    v.string(),
                    v.description('**URL-formatted name** of *this* product'),
                  ),
                  rating: RatingSchema,
                  ratingCounts: RatingCountsSchema,
                  region: v.pipe(
                    v.string(),
                    v.description(
                      '**natural-language name** of the region in which *this* product operates',
                    ),
                  ),
                  returnDetails: v.pipe(
                    v.string(),
                    v.description(
                      "**HTML-formatted natural-language description** of *this* product's drop-off details (if available)",
                    ),
                  ),
                  reviewCount: ReviewCountSchema,
                  reviews: ReviewsSchema,
                  rrp: RrpSchema,
                  rrpFormatted: RrpFormattedSchema,
                  salesPoints: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'ignore (Viator only)\n\n**Note**: The information that was previously returned in this field is available in the `additionalInfo`, `inclusions` and `description` fields\n',
                    ),
                  ),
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
                  specialOffer: SpecialOfferSchema,
                  specialOfferAvailable: SpecialOfferAvailableSchema,
                  specialReservation: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                  specialReservationDetails: v.pipe(
                    v.nullable(v.string()),
                    v.description('ignore (Viator only)'),
                  ),
                  sslSupported: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                  subCatIds: v.pipe(
                    v.array(v.pipe(v.number(), v.integer())),
                    v.description(
                      '**list** of unique numeric subcategory identifiers that *this* product falls under\n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                    ),
                  ),
                  supplierCode: v.pipe(
                    v.string(),
                    v.description("**unique identification code** of *this* product's supplier"),
                  ),
                  supplierName: v.pipe(
                    v.string(),
                    v.description("**name** of *this* product's supplier"),
                  ),
                  thumbnailHiResURL: v.pipe(
                    v.string(),
                    v.description("**URL** of *this* product's high-resolution thumbnail image"),
                  ),
                  thumbnailURL: v.pipe(
                    v.string(),
                    v.description("**URL** for *this* product's thumbnail image"),
                  ),
                  title: v.pipe(
                    v.string(),
                    v.description('**natural-language title** of *this* product'),
                  ),
                  tourGrades: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          currencyCode: v.pipe(
                            v.string(),
                            v.description(
                              "**currency code** of the currency *this* product's tour grades prices are shown in",
                            ),
                          ),
                          defaultLanguageCode: v.pipe(
                            v.string(),
                            v.description(
                              '**language code** of the standard language for *this* tour grade',
                            ),
                          ),
                          gradeCode: v.pipe(
                            v.string(),
                            v.description(
                              '**unique alphanumeric identifier** of *this* tour grade',
                            ),
                          ),
                          gradeDepartureTime: v.pipe(
                            v.string(),
                            v.description('**departure time** for *this* tour grade if available'),
                          ),
                          gradeDescription: v.pipe(
                            v.string(),
                            v.description('**natural-language description** of *this* tour grade'),
                          ),
                          gradeTitle: v.pipe(
                            v.string(),
                            v.description('**natural-language description** of *this* tour grade'),
                          ),
                          langServices: v.pipe(
                            v.record(v.string(), v.string()),
                            v.description(
                              '**dictionary** of language service codes and their natural-language descriptors',
                            ),
                          ),
                          merchantNetPriceFrom: MerchantNetPriceFromSchema,
                          merchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
                          priceFrom: v.pipe(
                            v.number(),
                            v.description(
                              '**numeric suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          priceFromFormatted: v.pipe(
                            v.string(),
                            v.description(
                              '**currency-formatted suggested retail price** for *this* tour grade\n- For more information, see: [Merchant pricing](#section/Merchant-APIs/Merchant-pricing)\n',
                            ),
                          ),
                          sortOrder: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('**sort order** of *this* tour grade'),
                          ),
                        }),
                      ),
                    ),
                    v.description('**array** of tour grade objects available for *this* product'),
                  ),
                  tourGradesAvailable: v.pipe(
                    v.boolean(),
                    v.description(
                      '**indicator**: \n- `true`: tour grades are available for this product, meaning you will need to display these tour grades to the user and include a tour grade when booking *this* product\n- `false`: only a default tour grade is available for *this* product\n',
                    ),
                  ),
                  translationLevel: TranslationLevelSchema,
                  userPhotos: v.pipe(
                    v.array(PhotoObjectSchema),
                    v.description('**array** of user photo objects'),
                  ),
                  videoCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('ignore (Viator only) – videos are not available to partners'),
                  ),
                  videos: v.pipe(
                    v.nullable(v.string()),
                    v.description('ignore (Viator only) – videos are not available to partners'),
                  ),
                  voucherOption: v.pipe(
                    v.string(),
                    v.description(
                      '**specifier** of the type(s) of vouchers that can be used:\n\n  - `VOUCHER_PAPER_ONLY` - *only* printed paper vouchers accepted\n  - `VOUCHER_E` - e-vouchers + printed paper vouchers accepted\n',
                    ),
                  ),
                  voucherRequirements: v.pipe(
                    v.any(),
                    v.description(
                      '**natural-language description** of any requirements pertaining to the use of the voucher',
                    ),
                  ),
                  webURL: WebURLSchema,
                }),
              ),
              v.description('**object** containing product details'),
            ),
          }),
        ),
      ]),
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
      v.object({
        topX: v.optional(v.string()),
        code: v.optional(v.string()),
        showUnavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(v.array(PhotoObjectSchema), v.description('**array** of photo objects')),
          }),
        ),
      ]),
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
      v.object({
        sortOrder: v.optional(
          v.picklist(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D']),
        ),
        topX: v.optional(v.string()),
        code: v.optional(v.string()),
        showUnavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(v.array(ReviewObjectSchema), v.description('**array** of review objects')),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency in which to display product pricing information',
            ),
          ),
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination to search within \n- `destinationId` can be retrieved from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n',
            ),
          ),
          searchTypes: v.pipe(
            v.array(v.picklist(['PRODUCT', 'DESTINATION', 'ATTRACTION', 'RECOMMENDATION'])),
            v.description(
              '**array** of search domain specifiers where each item is *one of*:\n  - `"PRODUCT"`: a tour / activity\n  - `"DESTINATION"`: continent, country, city, region\n  - `"ATTRACTION"`: an attraction within a destination (only available to partners with SEO access)\n  - `"RECOMMENDATION"`: an attraction within a destination (only available to partners with SEO access)\n',
            ),
          ),
          sortOrder: SortOrderSchema,
          text: v.pipe(v.string(), v.description('**text** to search for')),
          topX: TopXSchema,
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(SearchFreetextResponseSchema),
              v.description('**array** of search results'),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          catId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of *this* product category to search within\n- `categoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `catId` in conjunction with `seoId`\n',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency** in which to display product prices'),
          ),
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination in which to search for products\n- `destinationId` is available from the [/taxonomy/destinations](#operation/taxonomyDestinations) service\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.description(
              "**end date delimiter** for the search (must be in the future)\n- e.g., `'2019-10-21'`\n",
            ),
          ),
          seoId: v.pipe(
            v.string(),
            v.description(
              '**search restriction specifier** for products associated with an attraction uniquely identified by `seoId`\n- use **EITHER** `destId` **OR** `seoId`, but not both\n',
            ),
          ),
          sortOrder: v.pipe(
            v.picklist([
              'TOP_SELLERS',
              'REVIEW_AVG_RATING_A',
              'REVIEW_AVG_RATING_D',
              'PRICE_FROM_A',
              'PRICE_FROM_D',
            ]),
            v.description(
              '**sort order** in which to return the results that is *one of*:\n\n  - `"TOP_SELLERS"`: the top sellers\n  - `"REVIEW_AVG_RATING_A"`: ascending by average traveler rating (low -&gt; high)\n  - `"REVIEW_AVG_RATING_D"`: descending by average traveler rating (high -&gt; low)\n  - `"PRICE_FROM_A"`: ascending by price (low -&gt; high)\n  - `"PRICE_FROM_D"`: descending by price (high -&gt; low) \n',
            ),
          ),
          startDate: v.pipe(
            v.string(),
            v.description(
              "**start date delimiter** for the search (must be in the future)\n- e.g., `'2018-10-21'`\n",
            ),
          ),
          subCatId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of *this* product subcategory to search within\n- `subcategoryId` can be retrieved from the [/taxonomy/categories](#operation/taxonomyCategories) service\n- at present, it is not possible to use `subCatId` in conjunction with `seoId`\n',
            ),
          ),
          topX: TopXSchema,
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    admission: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    available: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                    bookingEngineId: BookingEngineIdSchema,
                    catIds: v.pipe(
                      v.array(v.pipe(v.number(), v.integer())),
                      v.description(
                        '**list** of unique numeric category identifiers for *this* product\n- the `categoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                      ),
                    ),
                    code: v.pipe(
                      v.string(),
                      v.description('**unique alphanumeric identifier** of *this* product'),
                    ),
                    currencyCode: v.pipe(
                      v.string(),
                      v.description(
                        "**indicator** of the currency in which *this* product's prices are displayed",
                      ),
                      v.metadata({ examples: ['EUR'] }),
                    ),
                    duration: v.pipe(
                      v.string(),
                      v.description(
                        '**natural-language description** of the duration of *this* product',
                      ),
                    ),
                    essential: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    merchantCancellable: v.pipe(
                      v.boolean(),
                      v.description(
                        'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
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
                      v.nullable(v.object({})),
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
                      v.description(
                        "**natural-language name** of *this* product's primary destination",
                      ),
                    ),
                    primaryDestinationUrlName: v.pipe(
                      v.string(),
                      v.description(
                        "**URL-formatted name** of *this* product's primary destination",
                      ),
                    ),
                    primaryGroupId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('ignore (Viator only)'),
                    ),
                    productUrlName: v.pipe(
                      v.string(),
                      v.description('**URL-formatted name** of *this* product'),
                    ),
                    rating: RatingSchema,
                    reviewCount: ReviewCountSchema,
                    rrp: RrpSchema,
                    rrpformatted: RrpFormattedSchema,
                    savingAmount: SavingAmountSchema,
                    savingAmountFormated: SavingAmountFormatedSchema,
                    shortDescription: v.pipe(
                      v.string(),
                      v.description(
                        '**HTML-formatted natural-language description** of *this* product',
                      ),
                    ),
                    shortTitle: v.pipe(
                      v.string(),
                      v.description(
                        '**short natural-language title** of *this* product (for use when there is a need to conserve space)',
                      ),
                    ),
                    sortOrder: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**sort order** for *this* product'),
                    ),
                    specialOfferAvailable: v.pipe(
                      v.boolean(),
                      v.description('ignore (Viator only)'),
                    ),
                    specialReservation: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                    specialReservationDetails: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    sslSupported: v.pipe(v.any(), v.description('ignore (Viator only)')),
                    subCatIds: v.pipe(
                      v.array(v.pipe(v.number(), v.integer())),
                      v.description(
                        '**list** of unique numeric subcategory identifiers for *this* product\n- the `subcategoryId` for the destination is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
                      ),
                    ),
                    supplierCode: v.pipe(
                      v.string(),
                      v.description(
                        "**unique identifier** of *this* product's supplier in text string format",
                      ),
                    ),
                    supplierName: v.pipe(
                      v.string(),
                      v.description("**natural-language name** of *this* product's supplier"),
                      v.metadata({ examples: ['V Theater Group, LLC'] }),
                    ),
                    thumbnailHiResURL: v.pipe(
                      v.string(),
                      v.description('**URL** for the high resolution thumbnail for *this* product'),
                    ),
                    thumbnailURL: v.pipe(
                      v.string(),
                      v.description("**URL** for *this* product's thumbnail image"),
                    ),
                    title: v.pipe(
                      v.string(),
                      v.description('**natural-language title** of *this* product'),
                    ),
                    translationLevel: TranslationLevelSchema,
                    uniqueShortDescription: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    videoCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('ignore (Viator only) – videos are not available to partners'),
                    ),
                    webURL: WebURLSchema,
                  }),
                ),
              ),
              v.description('**array** of product objects'),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency code** for the currency in which to display product pricing'),
          ),
          productCodes: v.pipe(
            v.array(v.string()),
            v.description('**array** of product codes to search for'),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    admission: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    bookingEngineId: BookingEngineIdSchema,
                    catIds: v.pipe(
                      v.array(v.pipe(v.number(), v.integer())),
                      v.description(
                        '**list** of category identifiers *this* product falls under\n- `categoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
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
                      v.description(
                        "**natural-language description** of *this* product's duration",
                      ),
                    ),
                    essential: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    merchantCancellable: v.pipe(
                      v.boolean(),
                      v.description(
                        'ignore (Viator only)\n\n    \nFor cancellation information regarding the booking, please refer to the `merchantTermsAndConditions` object\n',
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
                    pas: v.pipe(v.nullable(v.object({})), v.description('ignore (Viator only)')),
                    photoCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**number** of user photos published for *this* product'),
                    ),
                    price: PriceSchema,
                    priceFormatted: v.pipe(
                      v.string(),
                      v.description(
                        "**currency-formatted suggested sell 'from' price** of *this* product",
                      ),
                    ),
                    primaryDestinationId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "**unique numeric identifier** of *this* product's primary destination",
                      ),
                    ),
                    primaryDestinationName: v.pipe(
                      v.string(),
                      v.description(
                        "**natural-language name** of *this* product's primary destination",
                      ),
                    ),
                    primaryGroupId: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    rating: RatingSchema,
                    reviewCount: ReviewCountSchema,
                    rrp: RrpSchema,
                    rrpformatted: RrpFormattedSchema,
                    savingAmount: SavingAmountSchema,
                    savingAmountFormated: SavingAmountFormatedSchema,
                    shortDescription: v.pipe(
                      v.string(),
                      v.description('**natural-language description** of *this* product (short)'),
                      v.metadata({
                        examples: [
                          "Enjoy a fun filled day out, the whole family can enjoy Manly SEA LIFE Sanctuary! You'll see a vast array of marine life and meet some of Australia's most deadly animals. Learn all about these animals during the daily live shows and guided tours. The expert staff will share stories, interesting facts and answer all of your questions about these often misunderstood creatures.",
                        ],
                      }),
                    ),
                    shortTitle: v.pipe(
                      v.string(),
                      v.description('**natural-language title** (shortened) of *this* product'),
                    ),
                    sortOrder: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**sort order** for *this* search result'),
                    ),
                    specialOfferAvailable: v.pipe(
                      v.boolean(),
                      v.description(
                        "**indicator**: `true` if a special offer is available for *this* product. If `true`, this means that the `specialOffer` field in the response from the [/product] service will contain a text string providing details of the special offer which you may wish to display in your product search results. E.g. 'Book by May 27 to save 34% off our previously offered price!'",
                      ),
                    ),
                    specialReservation: v.pipe(v.boolean(), v.description('ignore (Viator only)')),
                    specialReservationDetails: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    subCatIds: v.pipe(
                      v.array(v.pipe(v.number(), v.integer())),
                      v.description(
                        '**list** of subcategory identifiers that *this* product falls under \n- `subcategoryId` is available from the [/taxonomy/categories](#operation/taxonomyCategories) service\n',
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
                      v.description("**URL** for *this* product's high-resolution thumbnail image"),
                    ),
                    thumbnailURL: v.pipe(
                      v.string(),
                      v.description("**URL** for *this* product's thumbnail image"),
                    ),
                    title: v.pipe(
                      v.string(),
                      v.description('**natural-language title** of *this* product'),
                    ),
                    translationLevel: TranslationLevelSchema,
                    uniqueShortDescription: v.pipe(
                      v.nullable(v.string()),
                      v.description('ignore (Viator only)'),
                    ),
                    videoCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('ignore (Viator only) – videos are not available to partners'),
                    ),
                    webURL: WebURLSchema,
                  }),
                ),
              ),
              v.description('**array** of product objects'),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination in which to search for attractions',
            ),
          ),
          sortOrder: v.pipe(
            v.picklist([
              'SEO_PUBLISHED_DATE_D',
              'SEO_PUBLISHED_DATE_A',
              'SEO_REVIEW_AVG_RATING_D',
              'SEO_REVIEW_AVG_RATING_A',
              'SEO_ALPHABETICAL',
            ]),
            v.description(
              '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
            ),
          ),
          topX: TopXSchema,
        }),
      ),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    attractionCity: v.pipe(
                      v.string(),
                      v.description('**name** of the city in which the attraction is located'),
                    ),
                    attractionLatitude: v.pipe(
                      v.number(),
                      v.description("**latitude component** of the attraction's location"),
                    ),
                    attractionLongitude: v.pipe(
                      v.number(),
                      v.description("**longitude component** of the attraction's location"),
                    ),
                    attractionState: v.pipe(
                      v.string(),
                      v.description('**name** of the state in which the attraction is located'),
                    ),
                    attractionStreetAddress: v.pipe(
                      v.string(),
                      v.description('**street address** of the attraction'),
                    ),
                    destinationId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        '**unique numeric identifier** of the the destination associated with the attraction',
                      ),
                    ),
                    pageUrlName: v.pipe(
                      v.string(),
                      v.description('**URL-formatted title** of the attraction page'),
                    ),
                    photoCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**number** of user photos published for the attraction'),
                    ),
                    primaryDestinationId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "**unique numeric identifier** of the attraction's primary destination",
                      ),
                    ),
                    primaryDestinationName: v.pipe(
                      v.string(),
                      v.description(
                        "**natural-language name** of the attraction's primary destination",
                      ),
                    ),
                    primaryDestinationUrlName: v.pipe(
                      v.string(),
                      v.description(
                        '**URL-formatted name** of the destination associated with *this* attraction',
                      ),
                    ),
                    productCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**number** of products associated with the attraction'),
                    ),
                    publishedDate: v.pipe(
                      v.string(),
                      v.description(
                        '**conventionally-formatted date** on which the attraction was listed',
                      ),
                    ),
                    rating: v.pipe(
                      v.number(),
                      v.description('**average user rating** of the attraction'),
                    ),
                    seoId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        '**unique numeric identifier** of the attraction\n- use as an input for [/search/products](#operation/searchProducts)\n',
                      ),
                    ),
                    sortOrder: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**sort order** of *this* listing'),
                    ),
                    thumbnailHiResURL: v.pipe(
                      v.string(),
                      v.description("**URL** for the attraction's high-resolution thumbnail image"),
                    ),
                    thumbnailURL: v.pipe(
                      v.string(),
                      v.description("**URL** the attraction's thumbnail image"),
                    ),
                    title: v.pipe(
                      v.string(),
                      v.description('**natural-language title** of the attraction'),
                    ),
                    webURL: WebURLSchema,
                  }),
                ),
              ),
              v.description('**array** of attraction objects'),
            ),
          }),
        ),
      ]),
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
      v.object({
        destId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    groupName: v.pipe(
                      v.string(),
                      v.description('**natural-language name** of *this* product category'),
                      v.metadata({ examples: ['Air, Helicopter and Balloon Tours'] }),
                    ),
                    groupUrlName: v.pipe(
                      v.string(),
                      v.description('**URL-formatted name** of *this* product category'),
                    ),
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('**unique numeric identifier** for the category'),
                      v.metadata({ examples: [1] }),
                    ),
                    productCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        '**number** of products in this category in the destination specified by `destId`\n- **note**: will be `null` if no `destId` is included in the query\n',
                      ),
                      v.metadata({ examples: [47] }),
                    ),
                    subcategories: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            categoryId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**unique numeric identifier** of *this* product category',
                              ),
                              v.metadata({ examples: [1] }),
                            ),
                            sortorder: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**sort order** (suggested) of the subcategory within the category',
                              ),
                              v.metadata({ examples: [1] }),
                            ),
                            subCategoryUrlName: v.pipe(
                              v.string(),
                              v.description('**URL-formatted name** of *this* product subcategory'),
                            ),
                            subcategoryId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                '**unique numeric identifier** of *this* product subcategory',
                              ),
                              v.metadata({ examples: [1] }),
                            ),
                            subcategoryName: v.pipe(
                              v.string(),
                              v.description(
                                '**natural-language name** of *this* product subcategory',
                              ),
                              v.metadata({ examples: ['Air Tours'] }),
                            ),
                          }),
                        ),
                      ),
                      v.description('**array** of subcategory objects'),
                    ),
                    thumbnailURL: v.pipe(
                      v.string(),
                      v.description(
                        "**URL** for this category's thumbnail image, selected from the most popular product within the category\n- **note:** will be `null` if no `destId` is included in the query\n",
                      ),
                      v.metadata({
                        examples: [
                          'http://cache.graphicslib.viator.com/graphicslib-prelive/thumbs154x109/2280/SITours/grand-canyon-all-american-helicopter-tour-in-las-vegas-115053.jpg',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
              v.description('**array** of category data objects'),
            ),
          }),
        ),
      ]),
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
      v.intersect([
        BasicErrorModelSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    defaultCurrencyCode: v.pipe(
                      v.string(),
                      v.description(
                        '**currency code** for the currency in which pricing is displayed',
                      ),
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
              ),
              v.description('**array** of destination objects'),
            ),
          }),
        ),
      ]),
    ),
}
