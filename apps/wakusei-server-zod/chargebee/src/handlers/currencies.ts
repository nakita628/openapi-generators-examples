import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'site-currency-id': z.string() }))
  .output(
    z
      .object({
        scheduled_at: z
          .int()
          .meta({
            description:
              'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
            examples: [null],
            deprecated: false,
          }),
        currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
      })
      .meta({ examples: [null] }),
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
  .output(
    z
      .object({
        currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
      })
      .meta({ examples: [null] }),
  )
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
  .input(z.object({ 'site-currency-id': z.string() }))
  .output(
    z
      .object({
        currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
      })
      .meta({ examples: [null] }),
  )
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
  .input(z.object({ 'site-currency-id': z.string() }))
  .output(
    z
      .object({
        currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCurrenciesSiteCurrencyIdRemoveSchedule = os
  .route({
    method: 'POST',
    path: '/currencies/{site-currency-id}/remove_schedule',
    tags: ['currencies'],
    summary: 'Remove schedule',
    description: 'This API allows you to remove a scheduled exchange rate from a currency.\n',
  })
  .input(z.object({ 'site-currency-id': z.string() }))
  .output(
    z
      .object({
        scheduled_at: z
          .int()
          .meta({
            description:
              'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
            examples: [null],
            deprecated: false,
          }),
        currency: CurrencySchema.meta({ description: 'Resource object representing currency\n' }),
      })
      .meta({ examples: [null] }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                currency: CurrencySchema.meta({
                  description: 'Resource object representing currency',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
