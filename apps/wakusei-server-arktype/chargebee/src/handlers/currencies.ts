import { os } from '@orpc/server'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

export const postCurrenciesSiteCurrencyIdAddSchedule = os
  .route({
    method: 'POST',
    path: '/currencies/{site-currency-id}/add_schedule',
    tags: ['currencies'],
    summary: 'Add schedule',
    description:
      'This API is used to schedule exchange rate modification for a `manual`\n`forex_type`\ncurrency.\n',
  })
  .input(type({ 'site-currency-id': type('string') }))
  .output(
    type({
      scheduled_at: type('number.integer').describe(
        'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
      ),
      currency: CurrencySchema.describe('Resource object representing currency\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCurrencies = os
  .route({
    method: 'POST',
    path: '/currencies',
    tags: ['currencies'],
    summary: 'Add a new currency',
    description:
      'This API is used to add a new currency to your Chargebee site. Prior to using this API, ensure that the [multi-currency feature](https://www.chargebee.com/docs/2.0/multi-currency-pricing.html#1-adding-and-managing-currencies)\nis enabled.\nIf the `forex_type`\nis set to `manual`\n, you can specify the `manual_exchange_rate`\n. Additionally, the currency code provided must adhere to the three-letter ISO standard currency codes.\n',
  })
  .output(type({ currency: CurrencySchema.describe('Resource object representing currency\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCurrenciesSiteCurrencyId = os
  .route({
    method: 'GET',
    path: '/currencies/{site-currency-id}',
    tags: ['currencies'],
    summary: 'Retrieve a currency',
    description:
      'This API is used to retrieve an individual currency object configured within this site.\n',
  })
  .input(type({ 'site-currency-id': type('string') }))
  .output(type({ currency: CurrencySchema.describe('Resource object representing currency\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCurrenciesSiteCurrencyId = os
  .route({
    method: 'POST',
    path: '/currencies/{site-currency-id}',
    tags: ['currencies'],
    summary: 'Update a currency',
    description:
      'This API is used to update the configured currencies within your Chargebee site.\nAdditionally, If the `forex_type`\nis set to `manual`\n, you can specify the `manual_exchange_rate`\n.\n',
  })
  .input(type({ 'site-currency-id': type('string') }))
  .output(type({ currency: CurrencySchema.describe('Resource object representing currency\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCurrenciesSiteCurrencyIdRemoveSchedule = os
  .route({
    method: 'POST',
    path: '/currencies/{site-currency-id}/remove_schedule',
    tags: ['currencies'],
    summary: 'Remove schedule',
    description: 'This API allows you to remove a scheduled exchange rate from a currency.\n',
  })
  .input(type({ 'site-currency-id': type('string') }))
  .output(
    type({
      scheduled_at: type('number.integer').describe(
        'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
      ),
      currency: CurrencySchema.describe('Resource object representing currency\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCurrenciesList = os
  .route({
    method: 'GET',
    path: '/currencies/list',
    tags: ['currencies'],
    summary: 'List currencies',
    description:
      'This API is used to retrieve the list of all currencies currently configured within the site.\n',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({ currency: CurrencySchema.describe('Resource object representing currency') }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
