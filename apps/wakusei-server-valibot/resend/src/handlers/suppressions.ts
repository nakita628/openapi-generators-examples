import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      origin: v.optional(v.picklist(['bounce', 'complaint', 'manual'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ suppression: v.string() }))
  .output(GetSuppressionResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionsSuppression = os
  .route({
    method: 'DELETE',
    path: '/suppressions/{suppression}',
    tags: ['Suppressions'],
    summary: 'Remove a single suppression by ID or email',
  })
  .input(v.object({ suppression: v.string() }))
  .output(RemoveSuppressionResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
