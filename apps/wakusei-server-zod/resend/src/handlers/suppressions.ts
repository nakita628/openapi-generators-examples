import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      origin: z.enum(['bounce', 'complaint', 'manual']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ suppression: z.string() }))
  .output(GetSuppressionResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionsSuppression = os
  .route({
    method: 'DELETE',
    path: '/suppressions/{suppression}',
    tags: ['Suppressions'],
    summary: 'Remove a single suppression by ID or email',
  })
  .input(z.object({ suppression: z.string() }))
  .output(RemoveSuppressionResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
