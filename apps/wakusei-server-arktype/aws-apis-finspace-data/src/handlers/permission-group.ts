import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApplicationPermissionSchema,
  AssociateUserToPermissionGroupResponseSchema,
  CreatePermissionGroupResponseSchema,
  DeletePermissionGroupResponseSchema,
  DisassociateUserFromPermissionGroupResponseSchema,
  GetPermissionGroupResponseSchema,
  ListUsersByPermissionGroupResponseSchema,
  UpdatePermissionGroupResponseSchema,
} from '../components'

export const postPermissionGroupPermissionGroupIdUsersUserId = os
  .route({
    method: 'POST',
    path: '/permission-group/{permissionGroupId}/users/{userId}',
    description:
      'Adds a user account to a permission group to grant permissions for actions a user can perform in FinSpace.',
    successDescription: 'Success',
  })
  .input(
    type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    }),
  )
  .output(AssociateUserToPermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionGroupPermissionGroupIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/permission-group/{permissionGroupId}/users/{userId}',
    description: 'Removes a user account from a permission group.',
    successDescription: 'Success',
  })
  .input(
    type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    }),
  )
  .output(DisassociateUserFromPermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGroup = os
  .route({
    method: 'POST',
    path: '/permission-group',
    description:
      'Creates a group of permissions for various actions that a user can perform in FinSpace.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the permission group.'),
      'description?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe('A brief description for the permission group.'),
      applicationPermissions: type(ApplicationPermissionSchema)
        .array()
        .describe(
          "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        ),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    }),
  )
  .output(CreatePermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionGroupPermissionGroupId = os
  .route({
    method: 'GET',
    path: '/permission-group/{permissionGroupId}',
    description: 'Retrieves the details of a specific permission group.',
    successDescription: 'Success',
  })
  .input(
    type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    }),
  )
  .output(GetPermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPermissionGroupPermissionGroupId = os
  .route({
    method: 'PUT',
    path: '/permission-group/{permissionGroupId}',
    description:
      'Modifies the details of a permission group. You cannot modify a <code>permissionGroupID</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      'name?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the permission group.'),
      'description?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe('A brief description for the permission group.'),
      'applicationPermissions?': type(ApplicationPermissionSchema)
        .array()
        .describe(
          "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        ),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    }),
  )
  .output(UpdatePermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionGroupPermissionGroupId = os
  .route({
    method: 'DELETE',
    path: '/permission-group/{permissionGroupId}',
    description: 'Deletes a permission group. This action is irreversible.',
    successDescription: 'Success',
  })
  .input(
    type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    }),
  )
  .output(DeletePermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionGroupPermissionGroupIdUsersMaxResults = os
  .route({
    method: 'GET',
    path: '/permission-group/{permissionGroupId}/users#maxResults',
    description: 'Lists details of all the users in a specific permission group.',
    successDescription: 'Success',
  })
  .input(
    type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      'nextToken?': type('string'),
      maxResults: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ListUsersByPermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
