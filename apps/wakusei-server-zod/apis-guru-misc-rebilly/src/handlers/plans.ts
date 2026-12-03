import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      filter: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
    }),
  )
  .output(z.array(PlanSchema))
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
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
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
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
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
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
