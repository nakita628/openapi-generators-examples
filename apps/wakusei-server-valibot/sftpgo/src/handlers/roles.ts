import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
    }),
  )
  .output(v.array(RoleSchema))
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
  .input(v.object({ name: v.string() }))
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
    v.object({
      name: v.string(),
      id: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('creation time as unix timestamp in milliseconds'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('last update time as unix timestamp in milliseconds'),
        ),
      ),
      users: v.optional(
        v.pipe(v.array(v.string()), v.description('list of usernames associated with this group')),
      ),
      admins: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('list of admins usernames associated with this group'),
        ),
      ),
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
  .input(v.object({ name: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
