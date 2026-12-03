import { os } from '@orpc/server'
import { PermissionListSchema } from '../components'

export const getPermissions = os
  .route({
    method: 'GET',
    path: '/permissions',
    tags: ['User'],
    summary: 'View your permissions',
    description:
      'View a list of permissions that your user account is authorized for, configured either by default, or by your account administator.',
    successDescription: 'List of permission strings',
  })
  .output(PermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
