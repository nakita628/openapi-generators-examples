import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribePendingMaintenanceActions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePendingMaintenanceActions',
    description:
      'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ResourceIdentifier?': type('string'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'Marker?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'DescribePendingMaintenanceActions'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePendingMaintenanceActions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePendingMaintenanceActions',
    description:
      'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribePendingMaintenanceActions'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
