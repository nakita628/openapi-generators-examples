import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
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
  .input(z.object({ role_name: z.string() }))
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
  .input(z.object({ role_name: z.string() }))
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
    z.object({
      role_name: z.string(),
      update_mask: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      actions: z.array(ActionResourceSchema).exactOptional(),
      name: z
        .string()
        .min(1)
        .meta({
          description:
            "The name of the role\n\n*Changed in version 2.3.0*&#58; A minimum character length requirement ('minLength') is added.\n",
        })
        .exactOptional(),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
