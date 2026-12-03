import { os } from '@orpc/server'
import { type } from 'arktype'
import { StackResourceDriftStatusSchema } from '../components'

export const getActionListStackInstanceResourceDrifts = os
  .route({
    method: 'GET',
    path: '/#Action=ListStackInstanceResourceDrifts',
    description:
      '<p>Returns drift information for resources in a stack instance.</p> <note> <p> <code>ListStackInstanceResourceDrifts</code> returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      StackSetName: type('string').and(
        /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'StackInstanceResourceDriftStatuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StackResourceDriftStatusSchema).array()).and(type('1 <= unknown[] <= 4')),
      ),
      StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
      StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
      OperationId: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'ListStackInstanceResourceDrifts'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStackInstanceResourceDrifts = os
  .route({
    method: 'POST',
    path: '/#Action=ListStackInstanceResourceDrifts',
    description:
      '<p>Returns drift information for resources in a stack instance.</p> <note> <p> <code>ListStackInstanceResourceDrifts</code> returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ListStackInstanceResourceDrifts'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
