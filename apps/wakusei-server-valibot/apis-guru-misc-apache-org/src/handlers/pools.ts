import { os } from '@orpc/server'
import * as v from 'valibot'
import { PoolCollectionSchema, PoolSchema } from '../components'

export const getPools = os
  .route({
    method: 'GET',
    path: '/pools',
    tags: ['Pool'],
    summary: 'List pools',
    successDescription: 'List of pools.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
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
      order_by: v.optional(v.string()),
    }),
  )
  .output(PoolCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPools = os
  .route({
    method: 'POST',
    path: '/pools',
    tags: ['Pool'],
    summary: 'Create a pool',
    successDescription: 'Success.',
  })
  .input(PoolSchema)
  .output(PoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoolsPoolName = os
  .route({
    method: 'GET',
    path: '/pools/{pool_name}',
    tags: ['Pool'],
    summary: 'Get a pool',
    successDescription: 'Success.',
  })
  .input(v.object({ pool_name: v.string() }))
  .output(PoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoolsPoolName = os
  .route({
    method: 'DELETE',
    path: '/pools/{pool_name}',
    tags: ['Pool'],
    summary: 'Delete a pool',
    successStatus: 204,
    successDescription: 'Success.',
  })
  .input(v.object({ pool_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoolsPoolName = os
  .route({
    method: 'PATCH',
    path: '/pools/{pool_name}',
    tags: ['Pool'],
    summary: 'Update a pool',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      pool_name: v.string(),
      update_mask: v.optional(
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
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The description of the pool.\n\n*New in version 2.3.0*\n'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of pool.'))),
      occupied_slots: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of slots used by running/queued tasks at the moment.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      open_slots: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of free slots at the moment.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      queued_slots: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of slots used by queued tasks at the moment.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      slots: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
          ),
        ),
      ),
      used_slots: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of slots used by running tasks at the moment.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .output(PoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
