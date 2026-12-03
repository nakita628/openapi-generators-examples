import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateALimitParametersSchema, LimitListSchema, LimitSchema } from '../components'

export const getLimits = os
  .route({
    method: 'GET',
    path: '/limits',
    summary: 'List Limits',
    successDescription: 'Limit List',
  })
  .input(
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'model_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The model to retrieve limits for.'),
      'status?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The status to retrieve limits for.'),
    }),
  )
  .output(LimitListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLimits = os
  .route({
    method: 'POST',
    path: '/limits',
    summary: 'Create a Limit',
    successDescription: 'Limit',
  })
  .input(CreateALimitParametersSchema)
  .output(LimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLimitsLimitId = os
  .route({
    method: 'GET',
    path: '/limits/{limit_id}',
    summary: 'Retrieve a Limit',
    successDescription: 'Limit',
  })
  .input(type({ limit_id: type('string').describe('The identifier of the Limit to retrieve.') }))
  .output(LimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLimitsLimitId = os
  .route({
    method: 'PATCH',
    path: '/limits/{limit_id}',
    summary: 'Update a Limit',
    successDescription: 'Limit',
  })
  .input(
    type({
      limit_id: type('string').describe('The limit to update.'),
      status: type("'inactive' | 'active'").describe('The status to update the limit with.'),
    }),
  )
  .output(LimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
