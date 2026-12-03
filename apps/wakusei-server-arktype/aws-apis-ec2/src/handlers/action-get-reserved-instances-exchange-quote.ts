import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ReservedInstanceId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ReservationIdSchema).and('unknown')).array(),
      ),
      'TargetConfiguration?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TargetConfigurationRequestSchema).and('unknown')).array(),
      ),
      Action: type("'GetReservedInstancesExchangeQuote'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'GetReservedInstancesExchangeQuote'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
