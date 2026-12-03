import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      behavior: z.string().exactOptional(),
    }),
  )
  .output(z.array(BehaviorEntitySchema))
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
    z.object({
      path: z.string(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      recursive: z.string().exactOptional(),
      behavior: z.string().exactOptional(),
    }),
  )
  .output(z.array(BehaviorEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BehaviorEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
