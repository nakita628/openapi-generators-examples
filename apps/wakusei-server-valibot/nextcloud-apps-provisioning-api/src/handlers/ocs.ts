import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      filter: v.optional(v.optional(v.nullable(v.picklist(['enabled', 'disabled'])), null)),
    }),
  )
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apps: v.array(v.string()) }) }),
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
  .input(v.object({ app: v.string() }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.nullable(v.object({}))) }),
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
  .input(v.object({ app: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ app: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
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
    v.object({
      search: v.optional(v.optional(v.string(), '')),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(v.string()) }) }),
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
    v.object({
      groupid: v.pipe(v.string(), v.description('ID of the group')),
      displayname: v.pipe(v.optional(v.string(), ''), v.description('Display name of the group')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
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
    v.object({
      groupId: v.pipe(v.string(), v.regex(/^.+$/)),
      key: v.pipe(v.string(), v.description("Key to update, only 'displayname'")),
      value: v.pipe(v.string(), v.description('New value for the key')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      search: v.optional(v.optional(v.string(), '')),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      enabled: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          null,
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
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
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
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
    v.object({ userId: v.string(), groupid: v.pipe(v.string(), v.description('ID of the group')) }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ userId: v.string(), groupid: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.array(v.string()) }) }),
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
  .input(v.object({ app: v.string() }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.array(v.string()) }) }),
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
    v.object({
      app: v.string(),
      key: v.string(),
      defaultValue: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ data: v.string() }) }) }),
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
    v.object({
      app: v.string(),
      key: v.string(),
      value: v.pipe(v.string(), v.description('New value for the key')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ app: v.string(), key: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      search: v.optional(v.optional(v.string(), '')),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ groups: v.array(GroupDetailsSchema) }),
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
  .input(v.object({ groupId: v.pipe(v.string(), v.regex(/^.+$/)) }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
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
    v.object({
      groupId: v.pipe(v.string(), v.regex(/^.+$/)),
      search: v.optional(v.optional(v.string(), '')),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      enabled: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          null,
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
          groups: v.array(UserDetailsGroupDisplaynameSchema),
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
    v.object({
      search: v.optional(v.optional(v.string(), '')),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ users: v.array(v.string()) }) }),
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
    v.object({
      userid: v.pipe(v.string(), v.description('ID of the user')),
      password: v.pipe(v.optional(v.string(), ''), v.description('Password of the user')),
      displayName: v.pipe(v.optional(v.string(), ''), v.description('Display name of the user')),
      email: v.pipe(v.optional(v.string(), ''), v.description('Email of the user')),
      groups: v.pipe(v.optional(v.array(v.string()), []), v.description('Groups of the user')),
      subadmin: v.pipe(
        v.optional(v.array(v.string()), []),
        v.description('Groups where the user is subadmin'),
      ),
      quota: v.pipe(v.optional(v.string(), ''), v.description('Quota of the user')),
      language: v.pipe(v.optional(v.string(), ''), v.description('Language of the user')),
      manager: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('Manager of the user'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ id: v.string() }) }) }))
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
    v.object({
      search: v.optional(v.optional(v.string(), '')),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      enabled: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          null,
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
          groups: v.array(UserDetailsGroupDisplaynameSchema),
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
    v.object({
      search: v.optional(v.optional(v.string(), '')),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          users: v.record(v.string(), v.union([UserDetailsSchema, v.object({ id: v.string() })])),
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
    v.object({
      location: v.pipe(
        v.string(),
        v.description('Location of the phone number (for country code)'),
      ),
      search: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('Phone numbers to search for'),
      ),
    }),
  )
  .output(
    v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.string()) }) }),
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
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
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
    v.object({
      userId: v.string(),
      key: v.pipe(v.string(), v.description('Key that will be updated')),
      value: v.pipe(v.string(), v.description('New value for the key')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      userId: v.string(),
      displayName: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New display name (null = no change)'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New password (null = no change)'),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description("New primary email (null = no change, '' = clear)"),
        ),
      ),
      quota: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New quota e.g. "5 GB" (null = no change)'),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Language code e.g. "de" (null = no change)'),
        ),
      ),
      manager: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description("Manager user ID (null = no change, '' = clear)"),
        ),
      ),
      groups: v.optional(
        v.pipe(
          v.optional(v.nullable(v.array(v.string())), null),
          v.description('Group IDs to assign (null = no change, [] = remove all)'),
        ),
      ),
      subadminGroups: v.optional(
        v.pipe(
          v.optional(v.nullable(v.array(v.string())), null),
          v.description('Subadmin group IDs (null = no change, [] = remove all)'),
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUser = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user',
    tags: ['users'],
    summary: 'Get the details of the current user',
    successDescription: 'Current user returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUserFields = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user/fields',
    tags: ['users'],
    summary: 'Get a list of fields that are editable for the current user',
    successDescription: 'Editable fields returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUserFieldsUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user/fields/{userId}',
    tags: ['users'],
    summary: 'Get a list of fields that are editable for a user',
    successDescription: 'Editable fields for user returned',
  })
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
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
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ apps: v.array(v.string()) }) }),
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
    v.object({
      userId: v.string(),
      collectionName: v.pipe(v.string(), v.regex(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/)),
      key: v.pipe(v.string(), v.description('Key that will be updated')),
      value: v.pipe(v.string(), v.description('New value for the key')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserIdGroups = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}/groups',
    tags: ['users'],
    summary: 'Get a list of groups the user belongs to',
    successDescription: 'Users groups returned',
  })
  .input(v.object({ userId: v.string() }))
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ groups: v.array(v.string()) }) }),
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
    v.object({
      userId: v.string(),
      groupid: v.optional(v.pipe(v.optional(v.string(), ''), v.description('ID of the group'))),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
  .input(v.object({ userId: v.string(), groupid: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserIdGroupsDetails = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}/groups/details',
    tags: ['users'],
    summary: 'Get a list of groups with details',
    successDescription: 'Users groups returned',
  })
  .input(v.object({ userId: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ groups: v.array(GroupDetailsSchema) }),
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
  .input(v.object({ userId: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ groups: v.array(GroupDetailsSchema) }),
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
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      appId: v.string(),
      configKey: v.string(),
      configValue: v.pipe(v.string(), v.description('New value')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}/{configKey}',
    tags: ['preferences'],
    summary: 'Delete a preference for an app',
    successDescription: 'Preference deleted successfully',
  })
  .input(v.object({ appId: v.string(), configKey: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      appId: v.string(),
      configs: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Key-value pairs of the preferences'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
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
    v.object({
      appId: v.string(),
      'configKeys[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
