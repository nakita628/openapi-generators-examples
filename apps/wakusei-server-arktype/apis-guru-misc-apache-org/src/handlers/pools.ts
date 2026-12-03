import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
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
  .input(type({ pool_name: type('string') }))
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
  .input(type({ pool_name: type('string') }))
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
    type({
      pool_name: type('string'),
      'update_mask?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'description?': type('string | null').describe(
        'The description of the pool.\n\n*New in version 2.3.0*\n',
      ),
      'name?': type('string').describe('The name of pool.'),
      'occupied_slots?': type('number.integer').describe(
        'The number of slots used by running/queued tasks at the moment.',
      ),
      'open_slots?': type('number.integer').describe('The number of free slots at the moment.'),
      'queued_slots?': type('number.integer').describe(
        'The number of slots used by queued tasks at the moment.',
      ),
      'slots?': type('number.integer').describe(
        'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
      ),
      'used_slots?': type('number.integer').describe(
        'The number of slots used by running tasks at the moment.',
      ),
    }),
  )
  .output(PoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
