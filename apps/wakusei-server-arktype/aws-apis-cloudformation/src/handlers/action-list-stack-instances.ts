import { os } from '@orpc/server'
import { type } from 'arktype'
import { StackInstanceFilterSchema } from '../components'

export const getActionListStackInstances = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackInstances',
    description:
      'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
    successDescription: 'Success',
  })
  .input(
    type({
      StackSetName: type('string'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StackInstanceFilterSchema).array()).and(type('unknown[] <= 3')),
      ),
      'StackInstanceAccount?': type('string').and(/^[0-9]{12}$/),
      'StackInstanceRegion?': type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'ListStackInstances'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackInstances = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackInstances',
    description:
      'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListStackInstances'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
