import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessGroupIdSchema } from '../components'

export const getActionDescribeVerifiedAccessGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessGroups',
    description: 'Describe details of existing Verified Access groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'VerifiedAccessGroupId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VerifiedAccessGroupIdSchema).and('unknown')).array(),
      ),
      'VerifiedAccessInstanceId?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 1000'),
      'NextToken?': type('string'),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeVerifiedAccessGroups'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessGroups',
    description: 'Describe details of existing Verified Access groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeVerifiedAccessGroups'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
