import { os } from '@orpc/server'
import { type } from 'arktype'
import { BehaviorEntitySchema, StatusEntitySchema } from '../components'

export const getBehaviors = os
  .route({
    method: 'GET',
    path: '/behaviors',
    tags: ['behaviors'],
    summary: 'List Behaviors',
    description: 'List Behaviors',
    successDescription: 'A list of Behaviors objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'behavior?': type('string'),
    }),
  )
  .output(type(BehaviorEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBehaviors = os
  .route({
    method: 'POST',
    path: '/behaviors',
    tags: ['behaviors'],
    summary: 'Create Behavior',
    description: 'Create Behavior',
    successStatus: 201,
    successDescription: 'The Behaviors object.',
  })
  .output(BehaviorEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBehaviorsFoldersPath = os
  .route({
    method: 'GET',
    path: '/behaviors/folders/{path}',
    tags: ['behaviors'],
    summary: 'List Behaviors by path',
    description: 'List Behaviors by path',
    successDescription: 'A list of Behaviors objects.',
  })
  .input(
    type({
      path: type('string'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'recursive?': type('string'),
      'behavior?': type('string'),
    }),
  )
  .output(type(BehaviorEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBehaviorsWebhookTest = os
  .route({
    method: 'POST',
    path: '/behaviors/webhook/test',
    tags: ['behaviors'],
    summary: 'Test webhook.',
    description: 'Test webhook.',
    successDescription: 'The Behaviors object.',
  })
  .output(StatusEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBehaviorsId = os
  .route({
    method: 'GET',
    path: '/behaviors/{id}',
    tags: ['behaviors'],
    summary: 'Show Behavior',
    description: 'Show Behavior',
    successDescription: 'The Behaviors object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BehaviorEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBehaviorsId = os
  .route({
    method: 'DELETE',
    path: '/behaviors/{id}',
    tags: ['behaviors'],
    summary: 'Delete Behavior',
    description: 'Delete Behavior',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBehaviorsId = os
  .route({
    method: 'PATCH',
    path: '/behaviors/{id}',
    tags: ['behaviors'],
    summary: 'Update Behavior',
    description: 'Update Behavior',
    successDescription: 'The Behaviors object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BehaviorEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
