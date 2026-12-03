import { os } from '@orpc/server'
import { type } from 'arktype'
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
      Action: type("'AcceptReservedInstancesExchangeQuote'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'AcceptReservedInstancesExchangeQuote'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
