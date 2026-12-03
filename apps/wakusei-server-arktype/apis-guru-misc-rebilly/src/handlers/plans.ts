import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': type('string'),
    }),
  )
  .output(type(PlanSchema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
