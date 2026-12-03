import { os } from '@orpc/server'
import * as z from 'zod'

export const getSigusdExchange = os
  .route({
    method: 'GET',
    path: '/sigusd/exchange/',
    tags: ['ageUsd'],
    summary: 'Builds ErgoPayRequest for SigUSD exchange',
  })
  .input(
    z.object({
      amount: z.coerce.bigint().pipe(z.int64()),
      address: z.string(),
      checkRate: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      executionFee: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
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
  .input(z.object({ amount: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigusdPrice = os
  .route({
    method: 'GET',
    path: '/sigusd/price',
    tags: ['ageUsd'],
    summary: 'Lists price and available volume for SigmaUSD',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
