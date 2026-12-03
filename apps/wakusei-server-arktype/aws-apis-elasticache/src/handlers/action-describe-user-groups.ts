import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeUserGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeUserGroups',
    description: 'Returns a list of user groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'UserGroupId?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeUserGroups'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeUserGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeUserGroups',
    description: 'Returns a list of user groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeUserGroups'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
