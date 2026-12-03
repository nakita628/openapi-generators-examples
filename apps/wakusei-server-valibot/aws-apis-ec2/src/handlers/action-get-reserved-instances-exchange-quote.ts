import { os } from '@orpc/server'
import * as v from 'valibot'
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
      Action: v.literal('GetReservedInstancesExchangeQuote'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('GetReservedInstancesExchangeQuote'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
