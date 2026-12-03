import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GroupDetailsSchema,
  OCSMetaSchema,
  UserDetailsGroupDisplaynameSchema,
  UserDetailsSchema,
} from '../components'

export const getOcsV2PhpCloudApps = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/apps',
    tags: ['apps'],
    summary: 'Get a list of installed apps',
    description: 'This endpoint requires admin access',
    successDescription: 'Installed apps returned',
  })
  .input(
    z.object({ filter: z.enum(['enabled', 'disabled']).nullable().default(null).exactOptional() }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apps: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudAppsApp = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/apps/{app}',
    tags: ['apps'],
    summary: 'Get the app info for an app',
    description: 'This endpoint requires admin access',
    successDescription: 'App info returned',
  })
  .input(z.object({ app: z.string() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({}).nullable()) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudAppsApp = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/apps/{app}',
    tags: ['apps'],
    summary: 'Enable an app',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'App enabled successfully',
  })
  .input(z.object({ app: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpCloudAppsApp = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/cloud/apps/{app}',
    tags: ['apps'],
    summary: 'Disable an app',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'App disabled successfully',
  })
  .input(z.object({ app: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudGroupsGroupIdSubadmins = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/groups/{groupId}/subadmins',
    tags: ['groups'],
    summary: 'Get the list of user IDs that are a subadmin of the group',
    description: 'This endpoint requires admin access',
    successDescription: 'Sub admins returned',
  })
  .input(z.object({ groupId: z.string().regex(/^.+$/) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudGroups = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/groups',
    tags: ['groups'],
    summary: 'Get a list of groups',
    successDescription: 'Groups returned',
  })
  .input(
    z.object({
      search: z.string().default('').exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudGroups = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/groups',
    tags: ['groups'],
    summary: 'Create a new group',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'Group created successfully',
  })
  .input(
    z.object({
      groupid: z.string().meta({ description: 'ID of the group' }),
      displayname: z
        .string()
        .default('')
        .meta({ description: 'Display name of the group' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/groups/{groupId}',
    tags: ['groups'],
    summary: 'Get a list of users in the specified group',
    deprecated: true,
    successDescription: 'Group users returned',
  })
  .input(z.object({ groupId: z.string().regex(/^.+$/) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpCloudGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/cloud/groups/{groupId}',
    tags: ['groups'],
    summary: 'Update a group',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'Group updated successfully',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^.+$/),
      key: z.string().meta({ description: "Key to update, only 'displayname'" }),
      value: z.string().meta({ description: 'New value for the key' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpCloudGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/cloud/groups/{groupId}',
    tags: ['groups'],
    summary: 'Delete a group',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'Group deleted successfully',
  })
  .input(z.object({ groupId: z.string().regex(/^.+$/) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersRecent = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/recent',
    tags: ['users'],
    summary: 'Gets the list of users sorted by lastLogin, from most recent to least recent',
    description: 'This endpoint requires admin access',
    successDescription: 'Users details returned based on last logged in information',
  })
  .input(
    z.object({
      search: z.string().default('').exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      enabled: z
        .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(null))
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserIdSubadmins = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}/subadmins',
    tags: ['users'],
    summary: 'Get the groups a user is a subadmin of',
    description: 'This endpoint requires admin access',
    successDescription: 'User subadmin groups returned',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudUsersUserIdSubadmins = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/users/{userId}/subadmins',
    tags: ['users'],
    summary: 'Make a user a subadmin of a group',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'User added as group subadmin successfully',
  })
  .input(
    z.object({ userId: z.string(), groupid: z.string().meta({ description: 'ID of the group' }) }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpCloudUsersUserIdSubadmins = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/cloud/users/{userId}/subadmins',
    tags: ['users'],
    summary: 'Remove a user from the subadmins of a group',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'User removed as group subadmin successfully',
  })
  .input(z.object({ userId: z.string(), groupid: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigApps = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps',
    tags: ['app_config'],
    summary: 'Get a list of apps',
    description: 'This endpoint requires admin access',
    successDescription: 'Apps returned',
  })
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsApp = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}',
    tags: ['app_config'],
    summary: 'Get the config keys of an app',
    description: 'This endpoint requires admin access',
    successDescription: 'Keys returned',
  })
  .input(z.object({ app: z.string() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}/{key}',
    tags: ['app_config'],
    summary: 'Get a the config value of an app',
    description: 'This endpoint requires admin access',
    successDescription: 'Value returned',
  })
  .input(
    z.object({
      app: z.string(),
      key: z.string(),
      defaultValue: z.string().default('').exactOptional(),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ data: z.string() }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}/{key}',
    tags: ['app_config'],
    summary: 'Update the config value of an app',
    description: 'This endpoint requires password confirmation',
    successDescription: 'Value updated successfully',
  })
  .input(
    z.object({
      app: z.string(),
      key: z.string(),
      value: z.string().meta({ description: 'New value for the key' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigAppsAppKey = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/apps/{app}/{key}',
    tags: ['app_config'],
    summary: 'Delete a config key of an app',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'Key deleted successfully',
  })
  .input(z.object({ app: z.string(), key: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudGroupsDetails = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/groups/details',
    tags: ['groups'],
    summary: 'Get a list of groups details',
    successDescription: 'Groups details returned',
  })
  .input(
    z.object({
      search: z.string().default('').exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ groups: z.array(GroupDetailsSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudGroupsGroupIdUsers = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/groups/{groupId}/users',
    tags: ['groups'],
    summary: 'Get a list of users in the specified group',
    successDescription: 'User IDs returned',
  })
  .input(z.object({ groupId: z.string().regex(/^.+$/) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudGroupsGroupIdUsersDetails = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/groups/{groupId}/users/details',
    tags: ['groups'],
    summary: 'Get a list of users details in the specified group',
    successDescription: 'Group users details returned',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^.+$/),
      search: z.string().default('').exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      enabled: z
        .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(null))
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
          groups: z.array(UserDetailsGroupDisplaynameSchema),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsers = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users',
    tags: ['users'],
    summary: 'Get a list of users',
    successDescription: 'Users returned',
  })
  .input(
    z.object({
      search: z.string().default('').exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ users: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudUsers = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/users',
    tags: ['users'],
    summary: 'Create a new user',
    description: 'This endpoint requires password confirmation',
    successDescription: 'User added successfully',
  })
  .input(
    z.object({
      userid: z.string().meta({ description: 'ID of the user' }),
      password: z
        .string()
        .default('')
        .meta({ description: 'Password of the user' })
        .exactOptional(),
      displayName: z
        .string()
        .default('')
        .meta({ description: 'Display name of the user' })
        .exactOptional(),
      email: z.string().default('').meta({ description: 'Email of the user' }).exactOptional(),
      groups: z
        .array(z.string())
        .default([])
        .meta({ description: 'Groups of the user' })
        .exactOptional(),
      subadmin: z
        .array(z.string())
        .default([])
        .meta({ description: 'Groups where the user is subadmin' })
        .exactOptional(),
      quota: z.string().default('').meta({ description: 'Quota of the user' }).exactOptional(),
      language: z
        .string()
        .default('')
        .meta({ description: 'Language of the user' })
        .exactOptional(),
      manager: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'Manager of the user' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ id: z.string() }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersDetails = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/details',
    tags: ['users'],
    summary: 'Get a list of users and their details',
    successDescription: 'Users details returned',
  })
  .input(
    z.object({
      search: z.string().default('').exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      enabled: z
        .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable().default(null))
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
          groups: z.array(UserDetailsGroupDisplaynameSchema),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersDisabled = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/disabled',
    tags: ['users'],
    summary: 'Get the list of disabled users and their details',
    successDescription: 'Disabled users details returned',
  })
  .input(
    z.object({
      search: z.string().default('').exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          users: z.record(z.string(), z.union([UserDetailsSchema, z.object({ id: z.string() })])),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudUsersSearchByPhone = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/users/search/by-phone',
    tags: ['users'],
    summary: 'Search users by their phone numbers',
    successDescription: 'Users returned',
  })
  .input(
    z.object({
      location: z.string().meta({ description: 'Location of the phone number (for country code)' }),
      search: z
        .record(z.string(), z.array(z.string()))
        .meta({ description: 'Phone numbers to search for' }),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.string()) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}',
    tags: ['users'],
    summary: 'Get the details of a user',
    successDescription: 'User returned',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpCloudUsersUserId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/cloud/users/{userId}',
    tags: ['users'],
    summary: "Update a value of the user's details",
    description: 'This endpoint requires password confirmation',
    successDescription: 'User value edited successfully',
  })
  .input(
    z.object({
      userId: z.string(),
      key: z.string().meta({ description: 'Key that will be updated' }),
      value: z.string().meta({ description: 'New value for the key' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpCloudUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/cloud/users/{userId}',
    tags: ['users'],
    summary: 'Delete a user',
    description: 'This endpoint requires password confirmation',
    successDescription: 'User deleted successfully',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOcsV2PhpCloudUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/ocs/v2.php/cloud/users/{userId}',
    tags: ['users'],
    summary:
      'Update multiple user account fields atomically. All submitted fields are validated first; if any fail, no changes are applied.',
    description:
      'Unlike editUser (which updates one field at a time via key/value), this method accepts named fields and applies them all in a single request.\nThis endpoint requires password confirmation',
    successDescription: 'User updated successfully',
  })
  .input(
    z.object({
      userId: z.string(),
      displayName: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'New display name (null = no change)' })
        .exactOptional(),
      password: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'New password (null = no change)' })
        .exactOptional(),
      email: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: "New primary email (null = no change, '' = clear)" })
        .exactOptional(),
      quota: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'New quota e.g. "5 GB" (null = no change)' })
        .exactOptional(),
      language: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'Language code e.g. "de" (null = no change)' })
        .exactOptional(),
      manager: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: "Manager user ID (null = no change, '' = clear)" })
        .exactOptional(),
      groups: z
        .array(z.string())
        .nullable()
        .default(null)
        .meta({ description: 'Group IDs to assign (null = no change, [] = remove all)' })
        .exactOptional(),
      subadminGroups: z
        .array(z.string())
        .nullable()
        .default(null)
        .meta({ description: 'Subadmin group IDs (null = no change, [] = remove all)' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUser = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user',
    tags: ['users'],
    summary: 'Get the details of the current user',
    successDescription: 'Current user returned',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUserFields = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user/fields',
    tags: ['users'],
    summary: 'Get a list of fields that are editable for the current user',
    successDescription: 'Editable fields returned',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUserFieldsUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user/fields/{userId}',
    tags: ['users'],
    summary: 'Get a list of fields that are editable for a user',
    successDescription: 'Editable fields for user returned',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUserApps = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user/apps',
    tags: ['users'],
    summary: 'Get a list of enabled apps for the current user',
    successDescription: 'Enabled apps returned',
  })
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ apps: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpCloudUsersUserIdCollectionName = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/cloud/users/{userId}/{collectionName}',
    tags: ['users'],
    summary: "Update multiple values of the user's details",
    description: 'This endpoint requires password confirmation',
    successDescription: 'User values edited successfully',
  })
  .input(
    z.object({
      userId: z.string(),
      collectionName: z.string().regex(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
      key: z.string().meta({ description: 'Key that will be updated' }),
      value: z.string().meta({ description: 'New value for the key' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudUsersUserIdWipe = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/users/{userId}/wipe',
    tags: ['users'],
    summary: 'Wipe all devices of a user',
    description: 'This endpoint requires password confirmation',
    successDescription: 'Wiped all user devices successfully',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpCloudUsersUserIdEnable = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/cloud/users/{userId}/enable',
    tags: ['users'],
    summary: 'Enable a user',
    description: 'This endpoint requires password confirmation',
    successDescription: 'User enabled successfully',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpCloudUsersUserIdDisable = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/cloud/users/{userId}/disable',
    tags: ['users'],
    summary: 'Disable a user',
    description: 'This endpoint requires password confirmation',
    successDescription: 'User disabled successfully',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserIdGroups = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}/groups',
    tags: ['users'],
    summary: 'Get a list of groups the user belongs to',
    successDescription: 'Users groups returned',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ groups: z.array(z.string()) }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudUsersUserIdGroups = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/users/{userId}/groups',
    tags: ['users'],
    summary: 'Add a user to a group',
    description: 'This endpoint requires password confirmation',
    successDescription: 'User added to group successfully',
  })
  .input(
    z.object({
      userId: z.string(),
      groupid: z.string().default('').meta({ description: 'ID of the group' }).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpCloudUsersUserIdGroups = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/cloud/users/{userId}/groups',
    tags: ['users'],
    summary: 'Remove a user from a group',
    description: 'This endpoint requires password confirmation',
    successDescription: 'User removed from group successfully',
  })
  .input(z.object({ userId: z.string(), groupid: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserIdGroupsDetails = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}/groups/details',
    tags: ['users'],
    summary: 'Get a list of groups with details',
    successDescription: 'Users groups returned',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ groups: z.array(GroupDetailsSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserIdSubadminsDetails = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}/subadmins/details',
    tags: ['users'],
    summary: 'Get a list of the groups the user is a subadmin of, with details',
    successDescription: 'Users subadmin groups returned',
  })
  .input(z.object({ userId: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ groups: z.array(GroupDetailsSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCloudUsersUserIdWelcome = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/cloud/users/{userId}/welcome',
    tags: ['users'],
    summary: 'Resend the welcome message',
    description: 'This endpoint requires password confirmation',
    successDescription: 'Resent welcome message successfully',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}/{configKey}',
    tags: ['preferences'],
    summary: 'Update a preference value of an app',
    successDescription: 'Preference updated successfully',
  })
  .input(
    z.object({
      appId: z.string(),
      configKey: z.string(),
      configValue: z.string().meta({ description: 'New value' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}/{configKey}',
    tags: ['preferences'],
    summary: 'Delete a preference for an app',
    successDescription: 'Preference deleted successfully',
  })
  .input(z.object({ appId: z.string(), configKey: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}',
    tags: ['preferences'],
    summary: 'Update multiple preference values of an app',
    successDescription: 'Preferences updated successfully',
  })
  .input(
    z.object({
      appId: z.string(),
      configs: z
        .record(z.string(), z.string())
        .meta({ description: 'Key-value pairs of the preferences' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}',
    tags: ['preferences'],
    summary: 'Delete multiple preferences for an app',
    successDescription: 'Preferences deleted successfully',
  })
  .input(
    z.object({
      appId: z.string(),
      'configKeys[]': z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
