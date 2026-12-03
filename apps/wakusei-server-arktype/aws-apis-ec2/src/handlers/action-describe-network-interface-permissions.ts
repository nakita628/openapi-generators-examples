import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkInterfacePermissionIdSchema } from '../components'

export const getActionDescribeNetworkInterfacePermissions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInterfacePermissions',
    description: 'Describes the permissions for your network interfaces. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'NetworkInterfacePermissionId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(NetworkInterfacePermissionIdSchema).array(),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 255'),
      Action: type("'DescribeNetworkInterfacePermissions'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInterfacePermissions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInterfacePermissions',
    description: 'Describes the permissions for your network interfaces. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeNetworkInterfacePermissions'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
