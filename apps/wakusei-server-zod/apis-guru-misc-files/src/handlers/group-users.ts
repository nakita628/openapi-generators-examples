import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupUserEntitySchema } from '../components'

export const getGroupUsers = os
  .route({
    method: 'GET',
    path: '/group_users',
    tags: ['group_users'],
    summary: 'List Group Users',
    description: 'List Group Users',
    successDescription: 'A list of GroupUsers objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      group_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(GroupUserEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupUsers = os
  .route({
    method: 'POST',
    path: '/group_users',
    tags: ['group_users'],
    summary: 'Create Group User',
    description: 'Create Group User',
    successStatus: 201,
    successDescription: 'The GroupUsers object.',
  })
  .output(GroupUserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupUsersId = os
  .route({
    method: 'DELETE',
    path: '/group_users/{id}',
    tags: ['group_users'],
    summary: 'Delete Group User',
    description: 'Delete Group User',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupUsersId = os
  .route({
    method: 'PATCH',
    path: '/group_users/{id}',
    tags: ['group_users'],
    summary: 'Update Group User',
    description: 'Update Group User',
    successDescription: 'The GroupUsers object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(GroupUserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
