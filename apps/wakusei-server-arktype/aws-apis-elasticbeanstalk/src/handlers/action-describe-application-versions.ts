import { os } from '@orpc/server'
import { type } from 'arktype'
import { VersionLabelSchema } from '../components'

export const getActionDescribeApplicationVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeApplicationVersions',
    description: 'Retrieve a list of application versions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ApplicationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'VersionLabels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(VersionLabelSchema).array(),
      ),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': type('string'),
      Action: type("'DescribeApplicationVersions'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeApplicationVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeApplicationVersions',
    description: 'Retrieve a list of application versions.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeApplicationVersions'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
