import { os } from '@orpc/server'
import * as z from 'zod'
import { ReservationIdSchema, TargetConfigurationRequestSchema } from '../components'

export const getActionAcceptReservedInstancesExchangeQuote = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptReservedInstancesExchangeQuote',
    description:
      'Accepts the Convertible Reserved Instance exchange quote described in the <a>GetReservedInstancesExchangeQuote</a> call.',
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
      Action: z.literal('AcceptReservedInstancesExchangeQuote'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptReservedInstancesExchangeQuote = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptReservedInstancesExchangeQuote',
    description:
      'Accepts the Convertible Reserved Instance exchange quote described in the <a>GetReservedInstancesExchangeQuote</a> call.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('AcceptReservedInstancesExchangeQuote'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
