import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetReservedNodeExchangeOfferings = os
  .route({
    method: 'GET',
    path: '/#Action=GetReservedNodeExchangeOfferings',
    description:
      'Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReservedNodeId: z.string().max(2147483647),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      Action: z.literal('GetReservedNodeExchangeOfferings'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetReservedNodeExchangeOfferings = os
  .route({
    method: 'POST',
    path: '/#Action=GetReservedNodeExchangeOfferings',
    description:
      'Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('GetReservedNodeExchangeOfferings'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
