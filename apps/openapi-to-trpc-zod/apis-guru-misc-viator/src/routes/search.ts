import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchProducts: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchProductsCodes: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
