import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(RoleSchema).array())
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
  .input(type({ name: type('string') }))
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
    type({
      name: type('string'),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'description?': type('string').describe('optional description'),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('creation time as unix timestamp in milliseconds'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in milliseconds'),
      'users?': type('string[]').describe('list of usernames associated with this group'),
      'admins?': type('string[]').describe('list of admins usernames associated with this group'),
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
  .input(type({ name: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
