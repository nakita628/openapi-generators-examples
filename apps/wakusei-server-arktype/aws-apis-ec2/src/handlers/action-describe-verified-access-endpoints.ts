import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessEndpointIdSchema } from '../components'

export const getActionDescribeVerifiedAccessEndpoints = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessEndpoints',
    description: 'Describe Amazon Web Services Verified Access endpoints.',
    successDescription: 'Success',
  })
  .input(
    type({
      'VerifiedAccessEndpointId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VerifiedAccessEndpointIdSchema).and('unknown')).array(),
      ),
      'VerifiedAccessInstanceId?': type('string'),
      'VerifiedAccessGroupId?': type('string'),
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
      Action: type("'DescribeVerifiedAccessEndpoints'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessEndpoints = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessEndpoints',
    description: 'Describe Amazon Web Services Verified Access endpoints.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeVerifiedAccessEndpoints'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
