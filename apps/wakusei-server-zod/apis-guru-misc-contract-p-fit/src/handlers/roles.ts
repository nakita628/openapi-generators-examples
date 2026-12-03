import { os } from '@orpc/server'
import * as z from 'zod'
import { PermissionsModelSchema, RoleModelGetSchema, RoleModelPostSchema } from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['roles'],
    summary: 'Get all roles',
    description: 'Return the list of roles',
    successDescription: 'Success',
  })
  .output(z.array(RoleModelGetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoles = os
  .route({
    method: 'POST',
    path: '/roles',
    tags: ['roles'],
    summary: 'Create role',
    description: 'Create a new role\n\n**Permission required:** edit_users',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(RoleModelPostSchema)
  .output(RoleModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesRoleId = os
  .route({
    method: 'GET',
    path: '/roles/{role_id}',
    tags: ['roles'],
    summary: 'Get role',
    description: 'Return role attributes',
    successDescription: 'Success',
  })
  .input(z.object({ role_id: z.string() }))
  .output(RoleModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/roles/{role_id}',
    tags: ['roles'],
    summary: 'Delete a role',
    description:
      'Delete the given role.\n\n**WARNING** This will completely remove the role, this is not recoverable\n\n**Permission required:** edit_users',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ role_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRolesRoleId = os
  .route({
    method: 'PATCH',
    path: '/roles/{role_id}',
    tags: ['roles'],
    summary: 'Update role',
    description: 'Modify the role with the given arguments\n\n**Permission required:** edit_users',
    successDescription: 'Success',
  })
  .input(
    z.object({
      role_id: z.string(),
      name: z.string().exactOptional(),
      permissions: PermissionsModelSchema.exactOptional(),
    }),
  )
  .output(RoleModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
