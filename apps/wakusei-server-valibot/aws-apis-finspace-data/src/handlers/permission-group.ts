import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/.*\S.*/),
        v.minCodePoints(1),
        v.maxCodePoints(26),
      ),
      userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Idempotence Token for API operations'),
        ),
      ),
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
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/.*\S.*/),
        v.minCodePoints(1),
        v.maxCodePoints(26),
      ),
      userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Idempotence Token for API operations'),
        ),
      ),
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the permission group.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4000)),
          v.description('A brief description for the permission group.'),
        ),
      ),
      applicationPermissions: v.pipe(
        v.array(ApplicationPermissionSchema),
        v.description(
          "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Idempotence Token for API operations'),
        ),
      ),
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
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/.*\S.*/),
        v.minCodePoints(1),
        v.maxCodePoints(26),
      ),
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
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/.*\S.*/),
        v.minCodePoints(1),
        v.maxCodePoints(26),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the permission group.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4000)),
          v.description('A brief description for the permission group.'),
        ),
      ),
      applicationPermissions: v.optional(
        v.pipe(
          v.array(ApplicationPermissionSchema),
          v.description(
            "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          ),
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Idempotence Token for API operations'),
        ),
      ),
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
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/.*\S.*/),
        v.minCodePoints(1),
        v.maxCodePoints(26),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Idempotence Token for API operations'),
        ),
      ),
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
    v.object({
      permissionGroupId: v.pipe(
        v.string(),
        v.regex(/.*\S.*/),
        v.minCodePoints(1),
        v.maxCodePoints(26),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  )
  .output(ListUsersByPermissionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
