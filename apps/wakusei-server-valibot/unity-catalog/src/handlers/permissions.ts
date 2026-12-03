import { os } from '@orpc/server'
import * as v from 'valibot'
import { PermissionsChangeSchema, PermissionsListSchema, SecurableTypeSchema } from '../components'

export const getPermissionsSecurableTypeFullName = os
  .route({
    method: 'GET',
    path: '/permissions/{securable_type}/{full_name}',
    tags: ['Grants'],
    summary: 'Get permissions',
    description: 'Gets the permissions for a securable.\n',
    successDescription: 'The permissions list for securable was successfully retrieved.',
  })
  .input(
    v.object({
      securable_type: SecurableTypeSchema,
      full_name: v.string(),
      principal: v.optional(v.string()),
    }),
  )
  .output(PermissionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPermissionsSecurableTypeFullName = os
  .route({
    method: 'PATCH',
    path: '/permissions/{securable_type}/{full_name}',
    tags: ['Grants'],
    summary: 'Update a permission',
    description: 'Updates the permissions for a securable.\n',
    successDescription: 'The permissions list for securable was successfully updated.',
  })
  .input(
    v.object({
      securable_type: SecurableTypeSchema,
      full_name: v.string(),
      changes: v.pipe(
        v.array(PermissionsChangeSchema),
        v.description('Array of permissions change objects.'),
      ),
    }),
  )
  .output(PermissionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
