import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionGetSubnetCidrReservations = os
  .route({
    method: 'GET',
    path: '/#Action=GetSubnetCidrReservations',
    description: 'Gets information about the subnet CIDR reservations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      SubnetId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 1000'),
      Action: type("'GetSubnetCidrReservations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSubnetCidrReservations = os
  .route({
    method: 'POST',
    path: '/#Action=GetSubnetCidrReservations',
    description: 'Gets information about the subnet CIDR reservations.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetSubnetCidrReservations'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
