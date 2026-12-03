import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ 'site-currency-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        scheduled_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        currency: v.pipe(CurrencySchema, v.description('Resource object representing currency\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.pipe(
      v.object({
        currency: v.pipe(CurrencySchema, v.description('Resource object representing currency\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'site-currency-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        currency: v.pipe(CurrencySchema, v.description('Resource object representing currency\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'site-currency-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        currency: v.pipe(CurrencySchema, v.description('Resource object representing currency\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'site-currency-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        scheduled_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Timestamp at which the scheduled exchange rate is to be updated on your site.\n',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        currency: v.pipe(CurrencySchema, v.description('Resource object representing currency\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                currency: v.pipe(
                  CurrencySchema,
                  v.description('Resource object representing currency'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
