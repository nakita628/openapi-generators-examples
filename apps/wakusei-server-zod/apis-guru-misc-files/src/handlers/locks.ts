import { os } from '@orpc/server'
import * as z from 'zod'
import { LockEntitySchema } from '../components'

export const getLocksPath = os
  .route({
    method: 'GET',
    path: '/locks/{path}',
    tags: ['locks'],
    summary: 'List Locks by path',
    description: 'List Locks by path',
    successDescription: 'A list of Locks objects.',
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
      include_children: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(LockEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocksPath = os
  .route({
    method: 'POST',
    path: '/locks/{path}',
    tags: ['locks'],
    summary: 'Create Lock',
    description: 'Create Lock',
    successStatus: 201,
    successDescription: 'The Locks object.',
  })
  .input(z.object({ path: z.string() }))
  .output(LockEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLocksPath = os
  .route({
    method: 'DELETE',
    path: '/locks/{path}',
    tags: ['locks'],
    summary: 'Delete Lock',
    description: 'Delete Lock',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(z.object({ path: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
