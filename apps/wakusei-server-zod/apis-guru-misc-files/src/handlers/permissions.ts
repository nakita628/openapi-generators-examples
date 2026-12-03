import { os } from '@orpc/server'
import * as z from 'zod'
import { PermissionEntitySchema } from '../components'

export const getPermissions = os
  .route({
    method: 'GET',
    path: '/permissions',
    tags: ['permissions'],
    summary: 'List Permissions',
    description: 'List Permissions',
    successDescription: 'A list of Permissions objects.',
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
      path: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      include_groups: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(PermissionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissions = os
  .route({
    method: 'POST',
    path: '/permissions',
    tags: ['permissions'],
    summary: 'Create Permission',
    description: 'Create Permission',
    successStatus: 201,
    successDescription: 'The Permissions object.',
  })
  .output(PermissionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionsId = os
  .route({
    method: 'DELETE',
    path: '/permissions/{id}',
    tags: ['permissions'],
    summary: 'Delete Permission',
    description: 'Delete Permission',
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
