import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchProducts: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchProductsCodes: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
