import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order_by: v.optional(v.string()),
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
  .input(v.object({ role_name: v.string() }))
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
  .input(v.object({ role_name: v.string() }))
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
    v.object({
      role_name: v.string(),
      update_mask: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      actions: v.optional(v.array(ActionResourceSchema)),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
          ),
        ),
      ),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
