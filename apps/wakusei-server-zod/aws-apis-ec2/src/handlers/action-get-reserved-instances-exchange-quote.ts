import { os } from '@orpc/server'
import * as z from 'zod'
import { ReservationIdSchema, TargetConfigurationRequestSchema } from '../components'

export const getActionGetReservedInstancesExchangeQuote = os
  .route({
    method: 'GET',
    path: '/#Action=GetReservedInstancesExchangeQuote',
    description:
      'Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use <a>AcceptReservedInstancesExchangeQuote</a> to perform the exchange.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ReservedInstanceId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(ReservationIdSchema, z.any())),
      ),
      TargetConfiguration: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TargetConfigurationRequestSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('GetReservedInstancesExchangeQuote'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetReservedInstancesExchangeQuote = os
  .route({
    method: 'POST',
    path: '/#Action=GetReservedInstancesExchangeQuote',
    description:
      'Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use <a>AcceptReservedInstancesExchangeQuote</a> to perform the exchange.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetReservedInstancesExchangeQuote'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
