import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessInstanceIdSchema } from '../components'

export const getActionDescribeVerifiedAccessInstanceLoggingConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    description:
      'Describes the current logging configuration for the Amazon Web Services Verified Access instances.',
    successDescription: 'Success',
  })
  .input(
    type({
      'VerifiedAccessInstanceId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VerifiedAccessInstanceIdSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'NextToken?': type('string'),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeVerifiedAccessInstanceLoggingConfigurations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessInstanceLoggingConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    description:
      'Describes the current logging configuration for the Amazon Web Services Verified Access instances.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeVerifiedAccessInstanceLoggingConfigurations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
