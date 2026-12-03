import * as v from 'valibot'

export const BuyRecommendationResponseSchema = v.partial(
  v.object({
    buyRecommendations: v.array(v.string()),
    numberOfProducts: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    responseMessage: v.pipe(v.string(), v.metadata({ examples: ['Product successfully found!'] })),
    responseStatus: v.pipe(v.string(), v.metadata({ examples: ['PRODUCT_FOUND_RESPONSE'] })),
  }),
)

export type BuyRecommendationResponseSchema = v.InferOutput<typeof BuyRecommendationResponseSchema>

export const KeywordSearchResponseSchema = v.partial(
  v.object({
    domainCode: v.pipe(v.string(), v.metadata({ examples: ['com'] })),
    foundProducts: v.array(v.string()),
    keyword: v.pipe(v.string(), v.metadata({ examples: ['Playstation 4'] })),
    numberOfProducts: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    responseMessage: v.pipe(v.string(), v.metadata({ examples: ['Product successfully found!'] })),
    responseStatus: v.pipe(v.string(), v.metadata({ examples: ['PRODUCT_FOUND_RESPONSE'] })),
    sortStrategy: v.pipe(v.string(), v.metadata({ examples: ['date-desc-rank'] })),
  }),
)

export type KeywordSearchResponseSchema = v.InferOutput<typeof KeywordSearchResponseSchema>

export const ProductDetailsResponseSchema = v.partial(
  v.object({
    answeredQuestions: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    asin: v.pipe(v.string(), v.metadata({ examples: ['B077Q3YRP5'] })),
    countReview: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    features: v.array(v.string()),
    fulfilledBy: v.pipe(v.string(), v.metadata({ examples: ['Amazon'] })),
    manufacturer: v.pipe(v.string(), v.metadata({ examples: ['Sony'] })),
    price: v.number(),
    priceSaving: v.pipe(v.string(), v.metadata({ examples: ['You Save: $59,58 (43%)'] })),
    priceShippingInformation: v.pipe(v.string(), v.metadata({ examples: ['free'] })),
    prime: v.boolean(),
    productRating: v.pipe(v.string(), v.metadata({ examples: ['4.4 out of 5 stars'] })),
    productTitle: v.pipe(v.string(), v.metadata({ examples: ['Playstation 4'] })),
    responseMessage: v.pipe(v.string(), v.metadata({ examples: ['Product successfully found!'] })),
    responseStatus: v.pipe(v.string(), v.metadata({ examples: ['PRODUCT_FOUND_RESPONSE'] })),
    retailPrice: v.number(),
    sizeSelection: v.array(v.string()),
    soldBy: v.pipe(v.string(), v.metadata({ examples: ['Sony'] })),
    warehouseAvailability: v.pipe(v.string(), v.metadata({ examples: ['In Stock'] })),
  }),
)

export type ProductDetailsResponseSchema = v.InferOutput<typeof ProductDetailsResponseSchema>

export const SortOptionResponseSchema = v.partial(
  v.object({
    responseMessage: v.pipe(v.string(), v.metadata({ examples: ['Product successfully found!'] })),
    responseStatus: v.pipe(v.string(), v.metadata({ examples: ['PRODUCT_FOUND_RESPONSE'] })),
    resultSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sortOptions: v.array(
      v.partial(
        v.object({
          order: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sortName: v.pipe(v.string(), v.metadata({ examples: ['relevanceblender'] })),
          strategy: v.pipe(v.string(), v.metadata({ examples: ['AMAZON_FEATURED'] })),
        }),
      ),
    ),
  }),
)

export type SortOptionResponseSchema = v.InferOutput<typeof SortOptionResponseSchema>
