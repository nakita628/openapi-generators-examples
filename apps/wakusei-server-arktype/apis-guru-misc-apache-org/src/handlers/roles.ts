import { os } from '@orpc/server'
import { type } from 'arktype'
import { ActionResourceSchema, RoleCollectionSchema, RoleSchema } from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['Role'],
    summary: 'List roles',
    description: 'Get a list of roles.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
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
  .output(RoleCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoles = os
  .route({
    method: 'POST',
    path: '/roles',
    tags: ['Role'],
    summary: 'Create a role',
    description: 'Create a new role.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
  })
  .input(RoleSchema)
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesRoleName = os
  .route({
    method: 'GET',
    path: '/roles/{role_name}',
    tags: ['Role'],
    summary: 'Get a role',
    description: 'Get a role.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
  })
  .input(type({ role_name: type('string') }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesRoleName = os
  .route({
    method: 'DELETE',
    path: '/roles/{role_name}',
    tags: ['Role'],
    summary: 'Delete a role',
    description: 'Delete a role.\n\n*New in version 2.1.0*\n',
    successStatus: 204,
    successDescription: 'Success.',
  })
  .input(type({ role_name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRolesRoleName = os
  .route({
    method: 'PATCH',
    path: '/roles/{role_name}',
    tags: ['Role'],
    summary: 'Update a role',
    description: 'Update a role.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      role_name: type('string'),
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
      'actions?': type(ActionResourceSchema).array(),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
        ),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
