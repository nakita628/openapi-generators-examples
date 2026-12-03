import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlanSchema } from '../components'

export const getPlans = os
  .route({
    method: 'GET',
    path: '/plans',
    tags: ['Plans'],
    summary: 'Retrieve a list of plans',
    description: 'Retrieve a list of plans.\n',
    successDescription: 'A list of Plans was retrieved successfully.',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(PlanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlans = os
  .route({
    method: 'POST',
    path: '/plans',
    tags: ['Plans'],
    summary: 'Create a plan',
    description: 'Create a plan.\n',
    successStatus: 201,
    successDescription: 'Plan was created.',
  })
  .input(PlanSchema)
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlansId = os
  .route({
    method: 'GET',
    path: '/plans/{id}',
    tags: ['Plans'],
    summary: 'Retrieve a plan',
    description: 'Retrieve a plan with specified identifier string.\n',
    successDescription: 'Plan was retrieved successfully.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPlansId = os
  .route({
    method: 'PUT',
    path: '/plans/{id}',
    tags: ['Plans'],
    summary: 'Create or update a Plan with predefined ID',
    description: 'Create or update a Plan with predefined identifier string.\n',
    successDescription: 'Plan was updated.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlansId = os
  .route({
    method: 'DELETE',
    path: '/plans/{id}',
    tags: ['Plans'],
    summary: 'Delete a Plan',
    description: 'Delete a Plan with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Plan was deleted.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
