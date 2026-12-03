import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationResultFilterSchema } from '../components'

export const getActionListStackSetOperationResults = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackSetOperationResults',
    description: 'Returns summary information about the results of a stack set operation.',
    successDescription: 'Success',
  })
  .input(
    type({
      StackSetName: type('string'),
      OperationId: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(OperationResultFilterSchema).array()).and(type('unknown[] <= 1')),
      ),
      Action: type("'ListStackSetOperationResults'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackSetOperationResults = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackSetOperationResults',
    description: 'Returns summary information about the results of a stack set operation.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListStackSetOperationResults'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
