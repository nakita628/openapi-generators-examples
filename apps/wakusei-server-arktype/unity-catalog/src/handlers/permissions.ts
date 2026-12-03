import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      securable_type: SecurableTypeSchema,
      full_name: type('string'),
      'principal?': type('string'),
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
    type({
      securable_type: SecurableTypeSchema,
      full_name: type('string'),
      changes: type(PermissionsChangeSchema)
        .array()
        .describe('Array of permissions change objects.'),
    }),
  )
  .output(PermissionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
