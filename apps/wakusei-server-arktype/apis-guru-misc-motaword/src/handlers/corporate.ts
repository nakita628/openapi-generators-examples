import { os } from '@orpc/server'
import {
  CorporateAccountSchema,
  PermissionListSchema,
  UserGroupListSchema,
  UserGroupSchema,
  UserListSchema,
  UserSchema,
  UserUpdateContentSchema,
} from '../components'

export const getCorporate = os
  .route({
    method: 'GET',
    path: '/corporate',
    tags: ['Corporate'],
    summary: 'View your corporate account',
    description: 'View the details of the corporate account that your user account belongs to.',
    successDescription: 'Corporate account details',
  })
  .output(CorporateAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporatePermissions = os
  .route({
    method: 'GET',
    path: '/corporate/permissions',
    tags: ['Corporate'],
    summary: 'View available permissions',
    description:
      'View a list of available permissions for your corporate account. They are used when assigning permissions to your corporate users.',
    successDescription: 'List of permission strings',
  })
  .output(PermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateUserGroups = os
  .route({
    method: 'GET',
    path: '/corporate/user-groups',
    tags: ['Corporate'],
    summary: 'View user groups',
    description:
      'View a list of user groups under my corporate account. User groups are a part of our RBAC implementation and can be used to configure complex permission scenarios.',
    successDescription: 'User group list',
  })
  .output(UserGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporateUserGroups = os
  .route({
    method: 'POST',
    path: '/corporate/user-groups',
    tags: ['Corporate'],
    summary: 'Create or update a corporate user group',
    description: 'Create or update a corporate user group',
    successDescription: 'User group list',
  })
  .input(UserGroupSchema)
  .output(UserGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCorporateUsers = os
  .route({
    method: 'GET',
    path: '/corporate/users',
    tags: ['Corporate'],
    summary: 'View users',
    description:
      'View a list of users under your corporate account. This endpoint will only return information if your user account is permitted to view corporate account users, configured by your administrator.',
    successDescription: 'User list',
  })
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCorporateUsers = os
  .route({
    method: 'POST',
    path: '/corporate/users',
    tags: ['Corporate'],
    summary: 'Create or update a user',
    description:
      'Create or update a user under your corporate account. This endpoint requires permissions for corporate user management, configured by your administrator.',
    successDescription: 'Created or updated user',
  })
  .input(UserUpdateContentSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
