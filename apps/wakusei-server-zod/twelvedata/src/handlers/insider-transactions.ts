import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(GetInsiderTransactions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
