import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'filter?': type("'enabled' | 'disabled' | null") }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ apps: 'string[]' }) }) }))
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
  .input(type({ app: type('string') }))
  .output(
    type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(type({})).or('null') }) }),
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
  .input(type({ app: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ app: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ groupId: type('string').and(/^.+$/) }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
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
    type({
      'search?': type('string'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ groups: 'string[]' }) }) }))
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
    type({
      groupid: type('string').describe('ID of the group'),
      'displayname?': type('string').describe('Display name of the group'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ groupId: type('string').and(/^.+$/) }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }))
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
    type({
      groupId: type('string').and(/^.+$/),
      key: type('string').describe("Key to update, only 'displayname'"),
      value: type('string').describe('New value for the key'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ groupId: type('string').and(/^.+$/) }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      'search?': type('string'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'enabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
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
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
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
  .input(type({ userId: type('string'), groupid: type('string').describe('ID of the group') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ userId: type('string'), groupid: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string[]' }) }) }))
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
  .input(type({ app: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string[]' }) }) }))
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
  .input(type({ app: type('string'), key: type('string'), 'defaultValue?': type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ data: 'string' }) }) }))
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
    type({
      app: type('string'),
      key: type('string'),
      value: type('string').describe('New value for the key'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ app: type('string'), key: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      'search?': type('string'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      ocs: type({ meta: OCSMetaSchema, data: type({ groups: type(GroupDetailsSchema).array() }) }),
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
  .input(type({ groupId: type('string').and(/^.+$/) }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }))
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
    type({
      groupId: type('string').and(/^.+$/),
      'search?': type('string'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'enabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
          groups: type(UserDetailsGroupDisplaynameSchema).array(),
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
    type({
      'search?': type('string'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ users: 'string[]' }) }) }))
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
    type({
      userid: type('string').describe('ID of the user'),
      'password?': type('string').describe('Password of the user'),
      'displayName?': type('string').describe('Display name of the user'),
      'email?': type('string').describe('Email of the user'),
      'groups?': type('string[]').describe('Groups of the user'),
      'subadmin?': type('string[]').describe('Groups where the user is subadmin'),
      'quota?': type('string').describe('Quota of the user'),
      'language?': type('string').describe('Language of the user'),
      'manager?': type('string | null').describe('Manager of the user'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ id: 'string' }) }) }))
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
    type({
      'search?': type('string'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'enabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
          groups: type(UserDetailsGroupDisplaynameSchema).array(),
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
    type({
      'search?': type('string'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({
          users: type({ '[string]': type(UserDetailsSchema).or(type({ id: 'string' })) }),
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
    type({
      location: type('string').describe('Location of the phone number (for country code)'),
      search: type({ '[string]': 'string[]' }).describe('Phone numbers to search for'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': 'string' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}',
    tags: ['users'],
    summary: 'Get the details of a user',
    successDescription: 'User returned',
  })
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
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
    type({
      userId: type('string'),
      key: type('string').describe('Key that will be updated'),
      value: type('string').describe('New value for the key'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      userId: type('string'),
      'displayName?': type('string | null').describe('New display name (null = no change)'),
      'password?': type('string | null').describe('New password (null = no change)'),
      'email?': type('string | null').describe("New primary email (null = no change, '' = clear)"),
      'quota?': type('string | null').describe('New quota e.g. "5 GB" (null = no change)'),
      'language?': type('string | null').describe('Language code e.g. "de" (null = no change)'),
      'manager?': type('string | null').describe("Manager user ID (null = no change, '' = clear)"),
      'groups?': type('string[] | null').describe(
        'Group IDs to assign (null = no change, [] = remove all)',
      ),
      'subadminGroups?': type('string[] | null').describe(
        'Subadmin group IDs (null = no change, [] = remove all)',
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUser = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user',
    tags: ['users'],
    summary: 'Get the details of the current user',
    successDescription: 'Current user returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: UserDetailsSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUserFields = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user/fields',
    tags: ['users'],
    summary: 'Get a list of fields that are editable for the current user',
    successDescription: 'Editable fields returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUserFieldsUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user/fields/{userId}',
    tags: ['users'],
    summary: 'Get a list of fields that are editable for a user',
    successDescription: 'Editable fields for user returned',
  })
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUserApps = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/user/apps',
    tags: ['users'],
    summary: 'Get a list of enabled apps for the current user',
    successDescription: 'Enabled apps returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ apps: 'string[]' }) }) }))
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
    type({
      userId: type('string'),
      collectionName: type('string').and(/^(?!enable$|disable$)[a-zA-Z0-9_]*$/),
      key: type('string').describe('Key that will be updated'),
      value: type('string').describe('New value for the key'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserIdGroups = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}/groups',
    tags: ['users'],
    summary: 'Get a list of groups the user belongs to',
    successDescription: 'Users groups returned',
  })
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ groups: 'string[]' }) }) }))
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
  .input(type({ userId: type('string'), 'groupid?': type('string').describe('ID of the group') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
  .input(type({ userId: type('string'), groupid: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpCloudUsersUserIdGroupsDetails = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/cloud/users/{userId}/groups/details',
    tags: ['users'],
    summary: 'Get a list of groups with details',
    successDescription: 'Users groups returned',
  })
  .input(type({ userId: type('string') }))
  .output(
    type({
      ocs: type({ meta: OCSMetaSchema, data: type({ groups: type(GroupDetailsSchema).array() }) }),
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
  .input(type({ userId: type('string') }))
  .output(
    type({
      ocs: type({ meta: OCSMetaSchema, data: type({ groups: type(GroupDetailsSchema).array() }) }),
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
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      appId: type('string'),
      configKey: type('string'),
      configValue: type('string').describe('New value'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsProvisioningApiApiV1ConfigUsersAppIdConfigKey = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/provisioning_api/api/v1/config/users/{appId}/{configKey}',
    tags: ['preferences'],
    summary: 'Delete a preference for an app',
    successDescription: 'Preference deleted successfully',
  })
  .input(type({ appId: type('string'), configKey: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      appId: type('string'),
      configs: type({ '[string]': 'string' }).describe('Key-value pairs of the preferences'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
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
    type({
      appId: type('string'),
      'configKeys[]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
