import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      path: type('string'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(LockEntitySchema).array())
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
  .input(type({ path: type('string') }))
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
  .input(type({ path: type('string'), token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
