import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetInsiderTransactions200ResponseSchema } from '../components'

export const getInsiderTransactions = os
  .route({
    method: 'GET',
    path: '/insider_transactions',
    tags: ['regulatory'],
    summary: 'Insider transaction',
    description:
      "The insider transaction endpoint provides detailed data on trades executed by company insiders, such as executives and directors. It returns information including the insider's name, their role, the transaction type, the number of shares, the transaction date, and the price per share. This endpoint is useful for tracking insider activity and understanding potential insider sentiment towards a company's stock.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  )
  .output(GetInsiderTransactions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
