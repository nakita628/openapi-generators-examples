import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ReservedInstanceId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([ReservationIdSchema, v.any()])),
      ),
      TargetConfiguration: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TargetConfigurationRequestSchema, v.any()])),
        ),
      ),
      Action: v.literal('AcceptReservedInstancesExchangeQuote'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('AcceptReservedInstancesExchangeQuote'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
