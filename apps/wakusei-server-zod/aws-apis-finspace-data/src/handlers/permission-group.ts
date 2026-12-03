import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      permissionGroupId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      userId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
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
    z.object({
      permissionGroupId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      userId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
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
    z.object({
      name: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the permission group.' }),
      description: z
        .string()
        .regex(/[\s\S]*/)
        .min(1)
        .max(4000)
        .meta({ description: 'A brief description for the permission group.' })
        .exactOptional(),
      applicationPermissions: z
        .array(ApplicationPermissionSchema)
        .meta({
          description:
            "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        }),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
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
    z.object({
      permissionGroupId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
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
    z.object({
      permissionGroupId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      name: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the permission group.' })
        .exactOptional(),
      description: z
        .string()
        .regex(/[\s\S]*/)
        .min(1)
        .max(4000)
        .meta({ description: 'A brief description for the permission group.' })
        .exactOptional(),
      applicationPermissions: z
        .array(ApplicationPermissionSchema)
        .meta({
          description:
            "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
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
    z.object({
      permissionGroupId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(128)
        .meta({ description: 'Idempotence Token for API operations' })
        .exactOptional(),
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
    z.object({
      permissionGroupId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(26),
      nextToken: z.string().exactOptional(),
      maxResults: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      ),
    }),
  )
  .output(ListUsersByPermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
