import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListStackSetOperations = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackSetOperations',
    description: 'Returns summary information about operations performed on a stack set.',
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
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'ListStackSetOperations'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackSetOperations = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackSetOperations',
    description: 'Returns summary information about operations performed on a stack set.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListStackSetOperations'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
