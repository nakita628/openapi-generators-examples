import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
      behavior: v.optional(v.string()),
    }),
  )
  .output(v.array(BehaviorEntitySchema))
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
    v.object({
      path: v.string(),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
      recursive: v.optional(v.string()),
      behavior: v.optional(v.string()),
    }),
  )
  .output(v.array(BehaviorEntitySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BehaviorEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
