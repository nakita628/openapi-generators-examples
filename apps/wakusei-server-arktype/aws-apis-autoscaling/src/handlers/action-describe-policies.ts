import { os } from '@orpc/server'
import { type } from 'arktype'
import { ResourceNameSchema, XmlStringMaxLen64Schema } from '../components'

export const getActionDescribePolicies = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePolicies',
    description: 'Gets information about the scaling policies in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'AutoScalingGroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'PolicyNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceNameSchema).array(),
      ),
      'PolicyTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen64Schema).array(),
      ),
      'NextToken?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'DescribePolicies'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePolicies = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePolicies',
    description: 'Gets information about the scaling policies in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribePolicies'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
