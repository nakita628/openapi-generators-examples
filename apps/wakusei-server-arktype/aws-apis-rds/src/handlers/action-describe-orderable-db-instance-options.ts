import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeOrderableDBInstanceOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeOrderableDBInstanceOptions',
    description:
      'Returns a list of orderable DB instance options for the specified DB engine, DB engine version, and DB instance class.',
    successDescription: 'Success',
  })
  .input(
    type({
      Engine: type('string'),
      'EngineVersion?': type('string'),
      'DBInstanceClass?': type('string'),
      'LicenseModel?': type('string'),
      'AvailabilityZoneGroup?': type('string'),
      'Vpc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeOrderableDBInstanceOptions'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeOrderableDBInstanceOptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeOrderableDBInstanceOptions',
    description:
      'Returns a list of orderable DB instance options for the specified DB engine, DB engine version, and DB instance class.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeOrderableDBInstanceOptions'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
