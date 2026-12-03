import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSigusdExchange = os
  .route({
    method: 'GET',
    path: '/sigusd/exchange/',
    tags: ['ageUsd'],
    summary: 'Builds ErgoPayRequest for SigUSD exchange',
  })
  .input(
    v.object({
      amount: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      address: v.string(),
      checkRate: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      executionFee: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigusdExchangeAmountInfo = os
  .route({
    method: 'GET',
    path: '/sigusd/exchange/{amount}/info',
    tags: ['ageUsd'],
    summary: 'Calculates SigUSD exchange',
  })
  .input(
    v.object({
      amount: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigusdPrice = os
  .route({
    method: 'GET',
    path: '/sigusd/price',
    tags: ['ageUsd'],
    summary: 'Lists price and available volume for SigmaUSD',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
