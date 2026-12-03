import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetReservedNodeExchangeOfferings = os
  .route({
    method: 'GET',
    path: '/#Action=GetReservedNodeExchangeOfferings',
    description:
      'Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ReservedNodeId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('GetReservedNodeExchangeOfferings'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('GetReservedNodeExchangeOfferings'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
