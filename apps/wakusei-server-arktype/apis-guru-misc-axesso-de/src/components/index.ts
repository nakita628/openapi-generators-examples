import { type } from 'arktype'

export const BuyRecommendationResponseSchema = type({
  'buyRecommendations?': 'string[]',
  'numberOfProducts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'responseMessage?': 'string',
  'responseStatus?': 'string',
})

export type BuyRecommendationResponseSchema = typeof BuyRecommendationResponseSchema.infer

export const KeywordSearchResponseSchema = type({
  'domainCode?': 'string',
  'foundProducts?': 'string[]',
  'keyword?': 'string',
  'numberOfProducts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'responseMessage?': 'string',
  'responseStatus?': 'string',
  'sortStrategy?': 'string',
})

export type KeywordSearchResponseSchema = typeof KeywordSearchResponseSchema.infer

export const ProductDetailsResponseSchema = type({
  'answeredQuestions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'asin?': 'string',
  'countReview?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'features?': 'string[]',
  'fulfilledBy?': 'string',
  'manufacturer?': 'string',
  'price?': 'number',
  'priceSaving?': 'string',
  'priceShippingInformation?': 'string',
  'prime?': 'boolean',
  'productRating?': 'string',
  'productTitle?': 'string',
  'responseMessage?': 'string',
  'responseStatus?': 'string',
  'retailPrice?': 'number',
  'sizeSelection?': 'string[]',
  'soldBy?': 'string',
  'warehouseAvailability?': 'string',
})

export type ProductDetailsResponseSchema = typeof ProductDetailsResponseSchema.infer

export const SortOptionResponseSchema = type({
  'responseMessage?': 'string',
  'responseStatus?': 'string',
  'resultSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sortOptions?': type(
    type({
      'order?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sortName?': 'string',
      'strategy?': 'string',
    }),
  ).array(),
})

export type SortOptionResponseSchema = typeof SortOptionResponseSchema.infer
