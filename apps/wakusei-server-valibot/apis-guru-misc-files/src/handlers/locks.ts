import { os } from '@orpc/server'
import * as v from 'valibot'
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
      include_children: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(LockEntitySchema))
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
  .input(v.object({ path: v.string() }))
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
  .input(v.object({ path: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
