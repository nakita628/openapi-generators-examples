import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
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
  .input(z.object({ pool_name: z.string() }))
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
  .input(z.object({ pool_name: z.string() }))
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
    z.object({
      pool_name: z.string(),
      update_mask: z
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
      description: z
        .string()
        .nullable()
        .meta({ description: 'The description of the pool.\n\n*New in version 2.3.0*\n' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of pool.' }).exactOptional(),
      occupied_slots: z
        .int()
        .meta({
          description: 'The number of slots used by running/queued tasks at the moment.',
          readOnly: true,
        })
        .exactOptional(),
      open_slots: z
        .int()
        .meta({ description: 'The number of free slots at the moment.', readOnly: true })
        .exactOptional(),
      queued_slots: z
        .int()
        .meta({
          description: 'The number of slots used by queued tasks at the moment.',
          readOnly: true,
        })
        .exactOptional(),
      slots: z
        .int()
        .meta({
          description:
            'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
        })
        .exactOptional(),
      used_slots: z
        .int()
        .meta({
          description: 'The number of slots used by running tasks at the moment.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(PoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
