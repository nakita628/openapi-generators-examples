import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetGroupsForCapacityReservation = os
  .route({
    method: 'GET',
    path: '/#Action=GetGroupsForCapacityReservation',
    description: 'Lists the resource groups to which a Capacity Reservation has been added.',
    successDescription: 'Success',
  })
  .input(
    type({
      CapacityReservationId: type('string'),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'GetGroupsForCapacityReservation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetGroupsForCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#Action=GetGroupsForCapacityReservation',
    description: 'Lists the resource groups to which a Capacity Reservation has been added.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'GetGroupsForCapacityReservation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
