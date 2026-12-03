import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchAddSuppressionsOptionsSchema,
  BatchAddSuppressionsResponseSuccessSchema,
  BatchRemoveSuppressionsOptionsSchema,
  BatchRemoveSuppressionsResponseSuccessSchema,
  CreateSuppressionOptionsSchema,
  CreateSuppressionResponseSuccessSchema,
  GetSuppressionResponseSuccessSchema,
  ListSuppressionsResponseSuccessSchema,
  RemoveSuppressionResponseSuccessSchema,
} from '../components'

export const getSuppressions = os
  .route({
    method: 'GET',
    path: '/suppressions',
    tags: ['Suppressions'],
    summary: 'Retrieve a list of suppressions',
  })
  .input(
    type({
      'origin?': type("'bounce' | 'complaint' | 'manual'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListSuppressionsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuppressions = os
  .route({
    method: 'POST',
    path: '/suppressions',
    tags: ['Suppressions'],
    summary: 'Create a suppression',
    successStatus: 201,
  })
  .input(CreateSuppressionOptionsSchema)
  .output(CreateSuppressionResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuppressionsBatchAdd = os
  .route({
    method: 'POST',
    path: '/suppressions/batch/add',
    tags: ['Suppressions'],
    summary: 'Add up to 100 suppressions at once',
    successStatus: 201,
  })
  .input(BatchAddSuppressionsOptionsSchema)
  .output(BatchAddSuppressionsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuppressionsBatchRemove = os
  .route({
    method: 'POST',
    path: '/suppressions/batch/remove',
    tags: ['Suppressions'],
    summary: 'Remove up to 100 suppressions at once',
  })
  .input(BatchRemoveSuppressionsOptionsSchema)
  .output(BatchRemoveSuppressionsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionsSuppression = os
  .route({
    method: 'GET',
    path: '/suppressions/{suppression}',
    tags: ['Suppressions'],
    summary: 'Retrieve a single suppression by ID or email',
  })
  .input(type({ suppression: type('string') }))
  .output(GetSuppressionResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionsSuppression = os
  .route({
    method: 'DELETE',
    path: '/suppressions/{suppression}',
    tags: ['Suppressions'],
    summary: 'Remove a single suppression by ID or email',
  })
  .input(type({ suppression: type('string') }))
  .output(RemoveSuppressionResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
