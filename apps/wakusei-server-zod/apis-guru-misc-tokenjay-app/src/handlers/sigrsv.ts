import { os } from '@orpc/server'
import * as z from 'zod'

export const getSigrsvExchange = os
  .route({
    method: 'GET',
    path: '/sigrsv/exchange/',
    tags: ['ageUsd'],
    summary: 'Builds ErgoPayRequest for SigRSV exchange',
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

export const getSigrsvExchangeAmountInfo = os
  .route({
    method: 'GET',
    path: '/sigrsv/exchange/{amount}/info',
    tags: ['ageUsd'],
    summary: 'Calculates SigRSV exchange',
  })
  .input(z.object({ amount: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigrsvPrice = os
  .route({
    method: 'GET',
    path: '/sigrsv/price',
    tags: ['ageUsd'],
    summary: 'Lists price and available volume for SigmaRSV',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
