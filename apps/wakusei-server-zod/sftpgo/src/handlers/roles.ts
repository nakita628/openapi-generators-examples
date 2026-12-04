import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiResponseSchema, RoleSchema } from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['roles'],
    summary: 'Get roles',
    description: 'Returns an array with one or more roles',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['ASC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(RoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoles = os
  .route({
    method: 'POST',
    path: '/roles',
    tags: ['roles'],
    summary: 'Add role',
    description: 'Adds a new role',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(RoleSchema)
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesName = os
  .route({
    method: 'GET',
    path: '/roles/{name}',
    tags: ['roles'],
    summary: 'Find roles by name',
    description: 'Returns the role with the given name if it exists.',
    successDescription: 'successful operation',
  })
  .input(z.object({ name: z.string() }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRolesName = os
  .route({
    method: 'PUT',
    path: '/roles/{name}',
    tags: ['roles'],
    summary: 'Update role',
    description: 'Updates an existing role',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string(),
      id: z.int32().min(1).exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'creation time as unix timestamp in milliseconds' })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in milliseconds' })
        .exactOptional(),
      users: z
        .array(z.string())
        .meta({ description: 'list of usernames associated with this group' })
        .exactOptional(),
      admins: z
        .array(z.string())
        .meta({ description: 'list of admins usernames associated with this group' })
        .exactOptional(),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesName = os
  .route({
    method: 'DELETE',
    path: '/roles/{name}',
    tags: ['roles'],
    summary: 'Delete role',
    description:
      'Deletes an existing role. A role referenced by users or admins cannot be deleted, remove the references first',
    successDescription: 'successful operation',
  })
  .input(z.object({ name: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
