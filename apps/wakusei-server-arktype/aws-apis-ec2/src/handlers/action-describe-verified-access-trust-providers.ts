import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessTrustProviderIdSchema } from '../components'

export const getActionDescribeVerifiedAccessTrustProviders = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessTrustProviders',
    description: 'Describe details of existing Verified Access trust providers.',
    successDescription: 'Success',
  })
  .input(
    type({
      'VerifiedAccessTrustProviderId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VerifiedAccessTrustProviderIdSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 200'),
      'NextToken?': type('string'),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeVerifiedAccessTrustProviders'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessTrustProviders = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessTrustProviders',
    description: 'Describe details of existing Verified Access trust providers.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeVerifiedAccessTrustProviders'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
