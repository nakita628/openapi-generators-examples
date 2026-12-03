import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1PermissionsListAll = os
  .route({
    method: 'GET',
    path: '/api/v1/permissions.listAll',
    tags: ['Permissions'],
    summary: 'List All Permissions',
    description:
      "Returns the list of <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permissions</a> from the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.73.0            | Added       |",
  })
  .input(type({ 'updatedSince?': type('string') }))
  .output(
    type({
      'update?': type(
        type({ '_id?': 'string', '_updatedAt?': 'string', 'roles?': 'string[]' }),
      ).array(),
      'remove?': type(type({})).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PermissionsUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/permissions.update',
    tags: ['Permissions'],
    summary: 'Update Permissions',
    description:
      "Update the <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permissions</a> on the workspace.\nPermission required: `access-permissions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.66.0            | Added       |",
  })
  .input(
    type({
      permissions: type(
        type({
          '_id?': type('string').describe('Enter the permission ID.'),
          'roles?': type(
            type('string').describe(
              "For default Rocket.Chat roles, you can enter the role names such as `admin`, `user`, `owner`, etc. If you are updating the permissions for a custom role, enter the custom role ID instead of the role name. Use the <a href='https://developer.rocket.chat/apidocs/get-roles' target='_blank'>Get Roles</a> endpoint to get the list of roles with IDs in your workspace.",
            ),
          ).array(),
        }),
      )
        .array()
        .describe('The array of roles to overwrite.'),
    }),
  )
  .output(
    type({
      'permissions?': type(type({ '_id?': 'string', 'roles?': 'string[]' })).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PermissionsAddRole = os
  .route({
    method: 'POST',
    path: '/api/v1/permissions.addRole',
    tags: ['Permissions'],
    summary: 'Add Permission to a Role',
    description:
      "Grant a <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permission</a> to a role. \n\nPermission required: `access-permissions`. \n\nTo modify a setting-level permission, the `access-setting-permissions` permission is also required.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | The `403` response returns `errorType: error-forbidden`.       |\n|8.7.0            | Added       |",
  })
  .input(
    type({
      permissionId: type('string').describe('The permission ID.'),
      role: type('string').describe(
        'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PermissionsRemoveRole = os
  .route({
    method: 'POST',
    path: '/api/v1/permissions.removeRole',
    tags: ['Permissions'],
    summary: 'Remove Role from Permission',
    description:
      "Revoke a <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permission</a> from a role. \n\nPermission required: `access-permissions`. \n\nTo modify a setting-level permission, the `access-setting-permissions` permission is also required.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | The `403` response returns `errorType: error-forbidden`.       |\n|8.7.0            | Added       |",
  })
  .input(
    type({
      permissionId: type('string').describe('The permission ID.'),
      role: type('string').describe(
        'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RolesCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/roles.create',
    tags: ['Roles'],
    summary: 'Create Role',
    description:
      "<div style=\"text-align: center; margin: 1rem 0 1rem 0;\"><img src=\"https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg\" alt=\"Premium tag\" style=\"display: block; margin: auto;\"></div>\n\nCreate a new <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>role</a> in the workspace. See <a href='https://docs.rocket.chat/v1/docs/custom-roles' target='_blank'>Custom Roles</a> for further information.\n\n* You can't create new roles with the same name as existing roles. For example, it is not possible to create a new role with the name `admin`.\n* The scope can either be `Users`(user level) or `Subscriptions`(room level).\n* Permission required: `access-permissions`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Moved to Enterprise plan.       |\n|3.15.0            | The endpoint is no longer used to update roles.       |\n|0.70.0            | Added       |",
  })
  .input(
    type({
      name: type('string').describe("Enter the new role's name."),
      'scope?': type('string').describe(
        "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
      ),
      'description?': type('string').describe('Enter a description for the new role.'),
      'mandatory2fa?': type('boolean').describe(
        'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
      ),
    }),
  )
  .output(
    type({
      'role?': type({
        '_id?': 'string',
        'name?': 'string',
        'scope?': 'string',
        'description?': 'string',
        'protected?': 'boolean',
        'mandatory2fa?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RolesUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/roles.update',
    tags: ['Roles'],
    summary: 'Update Role',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nUpdate a role in the workspace.\n\nPermission required: `access-permissions`\n        \n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Moved to Enterprise plan.       |',
  })
  .input(
    type({
      roleId: type('string').describe('The role ID that you want to update.'),
      name: type('string').describe('The updated name of the role.'),
      'scope?': type('string').describe(
        'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
      ),
      'description?': type('string').describe('Updated description for the role.'),
      'mandatory2fa?': type('boolean').describe(
        'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
      ),
    }),
  )
  .output(
    type({
      'role?': type({
        '_id?': 'string',
        'name?': 'string',
        'scope?': 'string',
        'description?': 'string',
        'protected?': 'boolean',
        'mandatory2fa?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RolesAddUserToRole = os
  .route({
    method: 'POST',
    path: '/api/v1/roles.addUserToRole',
    tags: ['Roles'],
    summary: 'Assign Role to User',
    description:
      'Assign a role to a user. Optionally, you can set this role to a user for a specific room.\n\n**Permissions required**:\n- `access-permissions`: Required to modify permissions for various roles\n- `assign-admin-role`: Permission to assign the admin role to other users\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
  })
  .input(
    type({
      'roleId?': type('string').describe('The ID of an existing role.'),
      username: type('string').describe('The user name.'),
      'roomId?': type('string').describe(
        'The ID of the room where the user should be assigned a role, if it is a room role.',
      ),
      roleName: 'unknown',
    }),
  )
  .output(
    type({
      'role?': type({
        '_id?': 'string',
        'scope?': 'string',
        'description?': 'string',
        'mandatory2fa?': 'boolean',
        'name?': 'string',
        'protected?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RolesGetUsersInRole = os
  .route({
    method: 'GET',
    path: '/api/v1/roles.getUsersInRole',
    tags: ['Roles'],
    summary: 'Get Users of a Role',
    description:
      'Gets the users that belong to a specific role.\n**Permissions required**: \n- `access-permissions`: Required to modify permissions for various roles\n- `view-other-user-channels`: Permission to view channels owned by other users. Required if the request includes a `roomId`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0            | Added       |',
  })
  .input(
    type({
      role: type('string'),
      'roomId?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'type?': 'string',
          'status?': 'string',
          'active?': 'boolean',
          'name?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RolesList = os
  .route({
    method: 'GET',
    path: '/api/v1/roles.list',
    tags: ['Roles'],
    summary: 'Get Roles',
    description:
      'Gets all the roles in the workspace.\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.73.0            | Added `mandatory2fa` property       |\n|0.70.0            | Added       |',
  })
  .output(
    type({
      'roles?': type(
        type({
          '_id?': 'string',
          'description?': 'string',
          'mandatory2fa?': 'boolean',
          'protected?': 'boolean',
          'scope?': 'string',
          'name?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RolesSync = os
  .route({
    method: 'GET',
    path: '/api/v1/roles.sync',
    tags: ['Roles'],
    summary: 'Get Updated Roles',
    description:
      'Gets the roles in the workspace that were created, updated, or deleted after a given date. \n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.1.0            | Added       |',
  })
  .input(
    type({
      'updatedSince?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(
    type({
      'roles?': type({
        'update?': type(
          type({
            '_id?': type('string').describe(
              'The role ID. For default roles, this is the same as the role name. For custom roles, this is a generated ID.',
            ),
            'name?': type('string').describe('The role name.'),
            'scope?': type("'Users' | 'Subscriptions'").describe(
              'Whether the role applies to the whole workspace (`Users`) or to rooms (`Subscriptions`).',
            ),
            'description?': type('string').describe(
              'The role description. Can be an empty string.',
            ),
            'mandatory2fa?': type('boolean').describe(
              'Whether users with this role must use two-factor authentication. This field is optional and can be missing from older roles.',
            ),
            'protected?': type('boolean').describe(
              "Whether the role is a protected default role that can't be deleted.",
            ),
            '_updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date the role was last updated.'),
          }),
        )
          .array()
          .describe('Roles created or updated at or after the `updatedSince` date.'),
        'remove?': type(
          type({
            '_id?': type('string').describe('The role ID.'),
            'name?': type('string').describe('The role name.'),
            'scope?': "'Users' | 'Subscriptions'",
            'description?': 'string',
            'mandatory2fa?': 'boolean',
            'protected?': 'boolean',
            '__collection__?': type('string').describe(
              'The collection the role was deleted from. Always `roles`.',
            ),
            '_deletedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date the role was deleted.'),
            '_updatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date the role was last updated before it was deleted.'),
          }),
        )
          .array()
          .describe('Roles deleted after the `updatedSince` date.'),
      }),
      'success?': 'true',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RolesDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/roles.delete',
    tags: ['Roles'],
    summary: 'Delete Role',
    description:
      "Permission required: `access-permissions`\n- Roles that have the protected value as true can't be deleted (such as: `admin`, `moderator`, `user` and so on).\n- You cannot delete roles that are assigned to users. To do that, you must first remove this role from all the users.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.17.0            | Added       |",
  })
  .input(type({ roleId: type('string').describe('The ID of an existing role.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RolesRemoveUserFromRole = os
  .route({
    method: 'POST',
    path: '/api/v1/roles.removeUserFromRole',
    tags: ['Roles'],
    summary: 'Remove Role from User',
    description: 'Remove a role from a user. Permission required: `access-permissions`',
  })
  .input(
    type({
      roleId: type('string').describe('The ID of an existing role.'),
      username: type('string').describe('The username for which you want to remove the role.'),
      'scope?': type('string').describe(
        'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RolesGetUsersInPublicRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/roles.getUsersInPublicRoles',
    tags: ['Roles'],
    summary: 'Get Users in Public Roles',
    description:
      'Use this endpoint to get the list of roles other than `user`, such as admin, livechat, and custom roles.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.10.0            | Added       |',
  })
  .output(
    type({
      'users?': type(
        type({ '_id?': 'string', 'username?': 'string', 'roles?': 'string[]' }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/users.create',
    tags: ['Users'],
    summary: 'Create User',
    description:
      'Create a new user in your workspace. This endpoint is typically used by admins to create user accounts in the workspace.\n\nPermissions required:\n- `create-user`: Permission to create users\n- `edit-other-user-active-status`: Permission to enable or disable other accounts\n\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|0.48.0            | `role` property is now `roles` which is an array of strings for the roles to create the user with.       |\n|0.45.0            | Users created via this now join the default channels.       |\n|0.40.0            | Added       |',
  })
  .input(
    type({
      name: type('string').describe('The display name of the user.'),
      email: type('string').describe('The email address for the user.'),
      password: type('string').describe('The password for the user.'),
      username: type('string').describe('The username for the user.'),
      'active?': type('boolean').describe(
        "Set the users' active status.  If the user is deactivated, they can not login. By default, the user is active.",
      ),
      'nickname?': type('string').describe('The nickname for the user. '),
      'bio?': type('string').describe('The bio for the user.'),
      'joinDefaultChannels?': type('boolean').describe(
        'Select whether users should automatically join default channels once they are created. By default, it is set to `true`.',
      ),
      'statusText?': type('string').describe('The status text of the user.'),
      'roles?': type('string[]').describe(
        'The roles to be assigned to this user. If it is not specified, the `user` role is assigned by default.\n**Note:**\n* For default roles, the role name and ID are the same. For custom roles, the name and ID are different. \n* If you are setting a custom role for a user, make sure to enter the custom role ID, and not the role name.\nRefer to [Roles](https://docs.rocket.chat/use-rocket.chat/workspace-administration/permissions#roles) for more information.',
      ),
      'requirePasswordChange?': type('boolean').describe(
        'Should the user be required to change their password when they login? It is set to `false` by default',
      ),
      'setRandomPassword?': type('boolean').describe(
        'Should the user be assigned a random password once they are created? It is set to `false` by defualt.',
      ),
      'sendWelcomeEmail?': type('boolean').describe(
        'Should the user get a welcome email? It is set to `true` by default.',
      ),
      'sipExtension?': type('string').describe(
        "The user's SIP extension (formerly `freeSwitchExtension`).",
      ),
      'phones?': type(
        type(
          type({
            number: type('string').describe('The phone number. Spaces are removed.'),
            'label?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A label for the number, for example `Work`.'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe("The user's phone numbers. Up to 10 numbers, each with an optional label."),
      'verified?': type('boolean').describe(
        "Should the user's email address be verified when created? It is set to `false` by default.",
      ),
      'customFields?': type({}).describe(
        'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
      ),
    }),
  )
  .output(
    type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'type?': 'string',
        'roles?': 'string[]',
        'status?': 'string',
        'active?': 'boolean',
        '_updatedAt?': 'string',
        'bio?': 'string',
        'name?': 'string',
        'nickname?': 'string',
        'requirePasswordChange?': 'boolean',
        'settings?': type({}),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegister = os
  .route({
    method: 'POST',
    path: '/api/v1/users.register',
    tags: ['Users'],
    summary: 'Register User',
    description:
      "* An external member can use this endpoint to create an account on the workspace.\n* The number of requests you can make and the interval between each request depends on the workspace's rate limiter settings. You can find the settings from **Manage** > **Workspace** > **Settings** > **Rate Limiter** > **API Rate Limiter**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.50.0            | Added       |",
  })
  .input(
    type({
      username: type('string').describe('The username for the user.'),
      email: type('string').describe('The email for the user.'),
      pass: type('string').describe('The password for the user.'),
      name: type('string').describe(
        'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
      ),
      'secretURL?': type('string').describe(
        'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
      ),
    }),
  )
  .output(
    type({
      'user?': type({
        '_id?': 'string',
        'type?': 'string',
        'status?': 'string',
        'active?': 'boolean',
        'name?': 'string',
        'utcOffset?': 'number.integer',
        'username?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/users.update',
    tags: ['Users'],
    summary: 'Update User Details',
    description:
      "Use this endpoint to update the details of an existing user. This endpoint requires 2FA.\n\n**Permissions required**:\n- `edit-other-user-password`: Permission to modify other user's passwords\n- `edit-other-user-info_description`: Permission to change other user's name, username or email address\n- `edit-other-user-active-status`: Permission to enable or disable other accounts\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|7.0.0             | Removed upsert behaviour and stopped allowing `joinDefaultChannels` param|\n|0.48.0            | Renamed to `users.update`       |\n|0.35.0            | Added       |",
  })
  .input(
    type({
      userId: type('string').describe('The user ID to update. This value must not be empty.'),
      data: type({
        'name?': type('string').describe('The name of the user.'),
        'email?': type('string').describe('The email ID of the user.'),
        'password?': type('string').describe('The password for the user.'),
        'username?': type('string').describe('The username for the user.'),
        'active?': type('boolean').describe(
          'Whether the user is active, which determines if they can log in. Setting this to `false` deactivates the user. If the user is the last owner of any room, or the only member of a private room, the request fails with `user-last-owner` unless `confirmRelinquish` is also `true`. See `confirmRelinquish`.',
        ),
        'roles?': type('string[]').describe('The roles the user has been assigned.'),
        'requirePasswordChange?': type('boolean').describe(
          'Whether the user should be required to change their password when they login.',
        ),
        'sendWelcomeEmail?': type('boolean').describe(
          'Whether the user should get a welcome email.',
        ),
        'sipExtension?': type('string').describe(
          "The user's SIP extension (formerly `freeSwitchExtension`).",
        ),
        'phones?': type(
          type(
            type({
              number: type('string').describe('The phone number. Spaces are removed.'),
              'label?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A label for the number, for example `Work`.'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe("The user's phone numbers. Up to 10 numbers, each with an optional label."),
        'verified?': type('boolean').describe(
          "Whether the user's email address should be verified.",
        ),
        'customFields?': type({}).describe(
          'Any custom fields the user should have on their account.\nTo save custom fields, you must first define the custom fields in the admin panel (Manage > Workspace > Settings > Accounts > Registration > Custom Fields). For details on how to configure this field, see [Custom Fields](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
        ),
      }).describe(
        'The object that includes the user information to update with the following parameters. Note: If you provide an empty object, the user details are returned.',
      ),
      'confirmRelinquish?': type('boolean').describe(
        "Top-level body parameter (not inside `data`). Only used when `data.active` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room.\nIf the room has other active members, the member who joined earliest becomes the new owner. If the user is the only member of a private room, or no other active member can take ownership, that room is deleted, together with every discussion that belongs to it. Public channels are not deleted.\nIf omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner` and the user's active status is not changed.",
      ),
    }),
  )
  .output(
    type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'type?': 'string',
        'roles?': 'string[]',
        'status?': 'string',
        'active?': 'boolean',
        'inactiveReason?': 'string',
        'name?': 'string',
        '_updatedAt?': 'string',
        '__rooms?': 'string[]',
        'requirePasswordChange?': 'boolean',
        'settings?': type({}),
        'statusText?': 'string',
        'livechatStatusSystemModified?': 'boolean',
        'statusLivechat?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUpdateOwnBasicInfo = os
  .route({
    method: 'POST',
    path: '/api/v1/users.updateOwnBasicInfo',
    tags: ['Users'],
    summary: 'Update Own Basic Information',
    description:
      "Update your account information using this endpoint.\n* To change your email or password, you must confirm it using TOTP. If you don't have 2FA enabled in your account (token code or email), TOTP will require the current password method. Note that if 2FA is not enabled in the workspace, the 2FA headers are not required.\n* If you add the `currentPassword` encrypted in SHA256 to the request body, the request won't require TOTP again.\n\nRequests are limited to 5 per minute per client IP address. Users with the `api-bypass-rate-limit` permission are not rate limited.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.1.0            | Rate limit raised to 5/min. `newPassword` limited to 256 characters. |\n|9.0.0            | Added the `phones` field.       |\n|6.4.0            | Add `bio` and `statusType` parameters.       |\n|0.62.2            | Added       |",
  })
  .input(
    type({
      data: type({
        'email?': type('string').describe('Email ID of the user.'),
        'newPassword?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new password of the user. Up to 256 characters.'),
        'currentPassword?': type('string').describe(
          'The password for the user encrypted in SHA256.',
        ),
        'nickname?': type('string').describe('The nickname of the user.'),
        'bio?': type('string').describe('The bio of the user.'),
        'username?': type('string').describe('The username of the user.'),
        'name?': type('string').describe('Name of the user.'),
        'statusType?': type('string').describe(
          'The status type of the user. It can be `online`, `busy`, `away`, or `offline`.',
        ),
        'statusText?': type('string').describe('The status text of the user.'),
        'phones?': type(
          type(
            type({
              number: type('string').describe('The phone number. Spaces are removed.'),
              'label?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A label for the number, for example `Work`.'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe("The user's phone numbers. Up to 10 numbers, each with an optional label."),
      }).describe(
        'An object of user data to be updated with the following parameters. If you enter an empty string, the user details are returned.',
      ),
      'customFields?': type({}).describe(
        'Any custom fields the user should have on their account. You must define the custom fields in the workspace settings.',
      ),
    }),
  )
  .output(
    type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'services?': type({
          'password?': type({ 'bcrypt?': 'string' }),
          'email2fa?': type({ 'enabled?': 'boolean', 'changedAt?': 'string' }),
          'resume?': type({
            'loginTokens?': type(
              type({
                'when?': 'string',
                'hashedToken?': 'string',
                'twoFactorAuthorizedHash?': 'string',
                'twoFactorAuthorizedUntil?': 'string',
              }),
            ).array(),
          }),
          'email?': type({
            'verificationTokens?': type(
              type({ 'token?': 'string', 'address?': 'string', 'when?': 'string' }),
            ).array(),
          }),
          'totp?': type({ 'enabled?': 'boolean' }),
          'passwordHistory?': 'string[]',
        }),
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'type?': 'string',
        'status?': 'string',
        'active?': 'boolean',
        '_updatedAt?': 'string',
        '__rooms?': 'string[]',
        'roles?': 'string[]',
        'name?': 'string',
        'settings?': type({
          'preferences?': type({ 'themeAppearence?': 'string' }),
          'profile?': type({}),
        }),
        'lastLogin?': 'string',
        'statusConnection?': 'string',
        'utcOffset?': 'number.integer',
        'banners?': type({
          'versionUpdate-6_0_0?': type({
            'id?': 'string',
            'priority?': 'number.integer',
            'title?': 'string',
            'text?': 'string',
            'textArguments?': 'string[]',
            'link?': 'string',
            'modifiers?': type(type({})).array(),
            'read?': 'boolean',
          }),
          'versionUpdate-6_2_8?': type({
            'id?': 'string',
            'priority?': 'number.integer',
            'title?': 'string',
            'text?': 'string',
            'textArguments?': 'string[]',
            'link?': 'string',
            'modifiers?': type(type({})).array(),
          }),
        }),
        'statusDefault?': 'string',
        'statusText?': 'string',
        'operator?': 'boolean',
        'livechatStatusSystemModified?': 'boolean',
        'statusLivechat?': 'string',
        'livechatCount?': 'number.integer',
        'livechat?': type({ 'maxNumberSimultaneousChat?': 'string' }),
        'bio?': 'string',
        'nickname?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/users.info',
    tags: ['Users'],
    summary: "Get User's Info",
    description:
      "Retrieves information about a user, limited to the details the caller is allowed to view. Look up the user by `userId`, `username`, `importId`, `email`, or `sipExtension`. Provide exactly one of these parameters per request.\n\nThis endpoint doesn't support the `fields` parameter. Use `includeUserRooms` instead.\n\nWhen the Premium **User status hiding** feature is enabled and the requested user has hidden their status from the caller, the response shows the user as `offline` and omits `statusText`, `statusSource`, `statusExpiresAt`, `statusDefault`, and `statusConnection`. This restriction also applies to administrators. Users always see their own status.\n\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|8.8.0             | Added status visibility filtering |\n|8.5.0             | Added `freeSwitchExtension` query parameter for user lookup |\n|8.4.0             | Added `email` query parameter for user lookup |\n|7.0.0             | Removed the `fields` query parameter       |\n|3.4.0             | Added `unread` property inside `rooms` object       |\n|0.70.0            | Added `rooms` property to response if the user request it and has the `view-other-user-channels` permission       |\n|0.49.0            | Updated to support `userId` or `username`       |\n|0.48.0            | Renamed to `users.info`       |\n|0.35.0            | Added       |",
  })
  .input(
    type({
      'userId?': type('string'),
      'username?': type('string'),
      'importId?': type('string'),
      'includeUserRooms?': type('string'),
      'email?': type('string'),
      'sipExtension?': type('string'),
    }),
  )
  .output(
    type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'type?': 'string',
        'status?': 'string',
        'active?': 'boolean',
        'roles?': 'string[]',
        'name?': 'string',
        'requirePasswordChange?': 'boolean',
        'lastLogin?': 'string',
        'statusConnection?': 'string',
        'utcOffset?': 'number.integer',
        'sipExtension?': type('string').describe(
          "The user's SIP extension (formerly `freeSwitchExtension`).",
        ),
        'phones?': type(
          type(
            type({
              number: type('string').describe('The phone number. Spaces are removed.'),
              'label?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A label for the number, for example `Work`.'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe(
            "The user's phone numbers. Up to 10 numbers, each with an optional label. Phones are returned only when the caller can see the user's full profile, for example their own user.",
          ),
        'canViewAllInfo?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersList = os
  .route({
    method: 'GET',
    path: '/api/v1/users.list',
    tags: ['Users'],
    summary: 'Get Users List',
    description:
      "Retrieves workspace users and the information the caller is allowed to view.\nFilter by `username`, `email`, or custom field values to locate a user and obtain their `userId` for the `users.info` endpoint.\n\nThe response only contains the default user fields. To read `customFields`, set `includeCustomFields` to `true`. Other fields, such as `utcOffset`, `nickname`, `bio`, and `statusText`, are not returned by this endpoint. Use the `users.info` endpoint instead.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller appear as `offline`, and their detailed status fields are omitted.\n\n**Permissions required**:\n- `view-d-room`: View direct messages.\n- `view-full-other-user-info`: View complete user details, such as account creation and last login. Also required to use the `customFields` and `includeCustomFields` parameters.\n- `view-outside-room`: View users outside the caller's rooms when `Apply_permission_view-outside-room` is enabled under **Settings** > **General** > **REST API**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `query` and `fields` parameters. Requests that include them return a `400` error. Added the `username`, `customFields`, and `includeCustomFields` query parameters.       |\n|8.8.0             | Added status visibility filtering |\n|8.4.0             | Added `email` query parameter for filtering |\n|0.49.0            | `Count` and `offset` query parameters supported.       |\n|0.35.0            | Added       |",
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'email?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'username?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'customFields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ '[string]': 'string' }),
      ),
      'includeCustomFields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'type?': 'string',
          'status?': 'string',
          'active?': 'boolean',
          'roles?': 'string[]',
          'name?': 'string',
          'lastLogin?': type('string').describe('Returned only for users who have logged in.'),
          'nameInsensitive?': 'string',
          'avatarETag?': 'string',
          'customFields?': type({}).describe(
            'Returned only when `includeCustomFields` is `true` and the user has custom fields.',
          ),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersSetAvatar = os
  .route({
    method: 'POST',
    path: '/api/v1/users.setAvatar',
    tags: ['Users'],
    summary: 'Set User Avatar',
    description:
      "Use this endpoint to change your or another user's avatar. You can change avatars only if the `AllowUserAvatarChange` setting under **Accounts** is enabled. To change another user's avatar, you need the permission: `edit-other-user-avatar`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0             | Added optional `service` multipart field (stored as `avatarOrigin`)       |\n|0.56.0            | Add support for `username` argument.       |\n|0.48.0            | Set other users avatars if the callee has permission.       |\n|0.46.0            | Added       |",
  })
  .input(
    type({
      avatarUrl: type('string').describe('Enter the image URL you want to set as the user avatar.'),
      'userId?': type('string').describe(
        'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersGetAvatar = os
  .route({
    method: 'GET',
    path: '/api/v1/users.getAvatar',
    tags: ['Users'],
    summary: 'Get User Avatar',
    description:
      "View a user's avatar.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|0.50.0        | Added       |",
  })
  .input(type({ userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersResetAvatar = os
  .route({
    method: 'POST',
    path: '/api/v1/users.resetAvatar',
    tags: ['Users'],
    summary: 'Reset Avatar',
    description:
      "Reset a user's avatar to the default icon. By default, icons contain the user's initials.\nPermissions required, if the setting `AllowUserAvatarChange` is enabled: \n  * `edit-other-user-avatar`: Permission to change other user's avatar\n  * `manage-moderation-actions`: Permission to manage moderation actions, perform actions on reported users\n  \n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n  |0.55.0            | Added       |",
  })
  .input(
    type({
      userId: type('string').describe(
        'The user ID. Alternatively, you can enter the `username` parameter.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersSetStatus = os
  .route({
    method: 'POST',
    path: '/api/v1/users.setStatus',
    tags: ['Users'],
    summary: 'Set User Status',
    description:
      "* You can set the status for yourself or another user. The `AllowUserStatusMessageChange` setting must be enabled in the `Accounts` workspace settings.\n* To change another user's status, you must have the `edit-other-user-info` permission.\n* According to your workspace settings (under **Accounts**), you will only be able to set the invisible or `offline` status if the `Allow Invisible status option` setting is enabled.\n  \n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.1.0            | Unknown top-level body fields return `400`. Validation error messages changed. |\n  |8.6.0            | Added `expiresAt` request parameter for timed status expiration. |\n  |1.2.0            | Added       |",
  })
  .input(
    type({
      'message?': type('string').describe(
        "The user's status message. At least one of the `message` or `status` parameters is required.",
      ),
      'status?': type('string').describe(
        "The user's status like `online`, `away`, `busy`, or `offline`. At least one of the `message` or `status` parameters is required.",
      ),
      'expiresAt?': type('string').describe(
        "Date as an ISO 8601 string. Sets an expiration time for the status. When this time passes, the presence engine restores the user's previous status. Must be a future date. Omit this parameter to keep the status until it is changed again.",
      ),
      'userId?': type('string').describe(
        "The user ID for which you want to set the status. You don't need to add this if you are setting the status for yourself. Alternatively, you can use the `username` parameter and enter the username for which you want to set the status.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersGetStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/users.getStatus',
    tags: ['Users'],
    summary: 'Get Status',
    description:
      "Gets a user's status in your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.6.0            | Added `statusSource` and `statusExpiresAt` response fields. |\n|1.2.0            | Added       |",
  })
  .input(type({ 'userId?': type('string') }))
  .output(
    type({
      '_id?': type('string').describe('The user ID.'),
      'connectionStatus?': type('string').describe(
        "The connection status. Returned when requesting the authenticated user's own status.",
      ),
      'status?': 'string',
      'statusSource?': type('string').describe(
        'The claim that set the current status. One of `internal`, `manual`, or `external`. Omitted when the user has no recorded status source.',
      ),
      'statusExpiresAt?': type('string').describe(
        'Date as an ISO 8601 string indicating when the current status expires. Omitted when the status has no expiration.',
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersSetActiveStatus = os
  .route({
    method: 'POST',
    path: '/api/v1/users.setActiveStatus',
    tags: ['Users'],
    summary: "Set User's Status Active",
    description:
      "Activate or deactivate a user in the workspace.\n\nAny one of the following permissions is required:\n* `edit-other-user-active-status`: Change another user's active status.\n* `manage-moderation-actions`: Manage moderation actions on reported users.\n\nWhen a user is deactivated (`activeStatus=false`), Rocket.Chat revokes all of the user's login tokens and OAuth access tokens, refresh tokens, and authorization codes. The user can no longer call the REST API with previously issued OAuth credentials.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.5.0            | Added OAuth access token, refresh token, and authorization code revocation on deactivation. |\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.75.0            | Added       |",
  })
  .input(
    type({
      activeStatus: type('boolean').describe('The value of the active status.'),
      userId: type('string').describe('The user ID whose status value is to be changed.'),
      'confirmRelinquish?': type('boolean').describe(
        'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
      ),
    }),
  )
  .output(
    type({ 'user?': type({ '_id?': 'string', 'active?': 'boolean' }), 'success?': 'boolean' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersDeactivateIdle = os
  .route({
    method: 'POST',
    path: '/api/v1/users.deactivateIdle',
    tags: ['Users'],
    summary: 'Deactivate Idle Users',
    description:
      "Automatically deactivate idle users in your workspace based on the number of days and roles.\n\nFor every user that this endpoint deactivates, Rocket.Chat clears the user's login tokens and revokes their OAuth access tokens, refresh tokens, and authorization codes. Deactivated users can no longer call the REST API with previously issued OAuth credentials.\n\nPermission required: `edit-other-user-active-status`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.5.0            | Added login and OAuth token revocation for users deactivated by this endpoint. |\n|3.1.0            | Added       |",
  })
  .input(
    type({
      daysIdle: type('number.integer').describe('The number of days that the user is idle.'),
      'role?': type('string').describe('The user role.'),
    }),
  )
  .output(type({ 'count?': 'number.integer', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersGetPresence = os
  .route({
    method: 'GET',
    path: '/api/v1/users.getPresence',
    tags: ['Users'],
    summary: "Get Specific User's Presence",
    description:
      "Get a user's presence in the workspace (offline, busy, active, or away).\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.49.0            | Updated to support `userId` or `username`       |\n|0.48.0            | Renamed to `users.getPresence`       |\n|0.35.0            | Added       |",
  })
  .input(type({ 'userId?': type('string') }))
  .output(type({ 'presence?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersPresence = os
  .route({
    method: 'GET',
    path: '/api/v1/users.presence',
    tags: ['Users'],
    summary: 'Get Users Presence',
    description:
      'Get presence of multiple workspace users. You can filter by date and user IDs.\n\nIf the `Presence_broadcast_disabled` setting is true, the endpoint returns an empty array. You can find this setting under **Manage** > **Workspace** > **Settings** > **Troubleshoot**.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller are omitted from the response. This applies to full results and requests filtered by `from` or `ids`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added status visibility filtering. |\n|8.6.0            | Added `statusSource` and `statusExpiresAt` to returned user objects. |\n|8.5.0            | Restored comma-separated `ids` query parameter support.       |\n|1.1.0            | Added       |',
  })
  .input(type({ 'from?': type('string'), 'ids?': type('string') }))
  .output(
    type({
      'users?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'username?': 'string',
          'status?': 'string',
          'utcOffset?': 'number.integer',
          'statusText?': type('string').describe("The user's status message."),
          'statusSource?': type('string').describe(
            "The claim that set the user's current status. One of `internal`, `manual`, or `external` (priority order: `internal` > `manual` > `external`). Omitted when the user has no recorded status source.",
          ),
          'statusExpiresAt?': type('string').describe(
            "Date as an ISO 8601 string indicating when the user's current status expires. Omitted when the status has no expiration.",
          ),
          'avatarETag?': 'string',
        }),
      ).array(),
      'full?': 'boolean',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/users.delete',
    tags: ['Users'],
    summary: 'Delete User',
    description:
      'Permanently deletes an existing user from your workspace. Permission required: `delete-user`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.35.0            | Added       |',
  })
  .input(
    type({
      userId: type('string').describe(
        'The `userId` of the user. Alternatively, you can use the `username` property and value.',
      ),
      'confirmRelinquish?': type('boolean').describe(
        'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
      ),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'deletedRooms?': type(type({}))
        .array()
        .describe('The rooms deleted as part of the user deletion process.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersDeleteOwnAccount = os
  .route({
    method: 'POST',
    path: '/api/v1/users.deleteOwnAccount',
    tags: ['Users'],
    summary: 'Delete Own Account',
    description:
      'Deletes your own user account. Requires the `Allow Users to Delete Own Account` setting enabled. Access this setting from **Manage** > **Workspace** > **Settings** > **Accounts**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.67.0            | Added       |',
  })
  .input(
    type({
      password: type('string').describe('The password of user (encrypted in SHA256).'),
      'confirmRelinquish?': type('boolean').describe(
        'Deletes own account even if user is the last owner of a room.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersCreateToken = os
  .route({
    method: 'POST',
    path: '/api/v1/users.createToken',
    tags: ['Users'],
    summary: 'Create Users Token',
    description:
      'As a workspace admin, you can create temporary authentication tokens for users. This is the same type of session authentication token a user gets via <a href="https://developer.rocket.chat/apidocs/login-with-username-and-password" target="_blank">login</a> and expires the same way.\n* To use this endpoint, you must set a secret with the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a> in your deployment configuration. This secret will be used to authorize all requests made to this endpoint.\n* For SaaS workspaces, <a href="https://desk.rocket.chat/portal/en/signin" target="_blank">contact</a> support to set this variable.\n* Permission required: `user-generate-access-token`. This permission is required only when you generate a token for another user; it is not required when you generate a token for your own account.\n* The maximum number of login tokens per user is 50. See this <a href=\'https://github.com/RocketChat/Rocket.Chat/pull/32216\' target=\'_blank\'>GitHub PR</a> for details.\n  \n### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n  |8.7.0             | Enforced the `user-generate-access-token` permission when generating a token for another user.|\n  |8.0.0             | Added `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a> to define a shared secret that will be used to authorize this endpoint.|\n  |2.1.0            | Added ENV VAR to be able to use this endpoint (process.env.CREATE_TOKENS_FOR_USERS).       |\n  |0.56.0            | Added       |',
  })
  .input(
    type({
      userId: type('string').describe('The ID of the user you want to generate a token for.'),
      secret: type('string').describe(
        'The secret defined in the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a>. Without the valid secret, you can\'t access this endpoint.',
      ),
    }),
  )
  .output(
    type({ 'data?': type({ 'userId?': 'string', 'authToken?': 'string' }), 'success?': 'boolean' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersGetPreferences = os
  .route({
    method: 'GET',
    path: '/api/v1/users.getPreferences',
    tags: ['Users'],
    summary: "Get User's Preferences",
    description: 'Gets all the preferences of the authenticated user in the workspace.',
  })
  .output(
    type({
      'preferences?': type({
        'newRoomNotification?': 'string',
        'newMessageNotification?': 'string',
        'muteFocusedConversations?': 'boolean',
        'useEmojis?': 'boolean',
        'convertAsciiEmoji?': 'boolean',
        'saveMobileBandwidth?': 'boolean',
        'collapseMediaByDefault?': 'boolean',
        'autoImageLoad?': 'boolean',
        'emailNotificationMode?': 'string',
        'roomsListExhibitionMode?': 'string',
        'unreadAlert?': 'boolean',
        'notificationsSoundVolume?': 'number.integer',
        'desktopNotifications?': 'string',
        'mobileNotifications?': 'string',
        'enableAutoAway?': 'boolean',
        'highlights?': type(type({})).array(),
        'desktopNotificationDuration?': 'number.integer',
        'viewMode?': 'number.integer',
        'hideUsernames?': 'boolean',
        'hideRoles?': 'boolean',
        'hideAvatars?': 'boolean',
        'hideFlexTab?': 'boolean',
        'sendOnEnter?': 'string',
        'roomCounterSidebar?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersSetPreferences = os
  .route({
    method: 'POST',
    path: '/api/v1/users.setPreferences',
    tags: ['Users'],
    summary: 'Set User Preferences',
    description:
      "Set preferences for your account. If you want to edit another user's preferences, you need the permission `edit-other-user-info`.\n\nUse `statusVisibilityDenied` to specify the usernames of people who cannot see your presence and status message. Send an empty array to clear the list. Status hiding takes effect only when the Premium **User status hiding** setting (`Accounts_StatusVisibility_Enabled`) is enabled. You can change only your own list; if `userId` identifies another user, this preference is ignored.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0            | Added the `sidebarCategories` preference. |\n|8.8.0            | Added the `statusVisibilityDenied` preference. |\n|8.6.0            | Added `utcOffset` property.       |\n|2.3.0            | Added `desktopNotificationRequireInteraction` property.       |",
  })
  .input(
    type({
      'userId?': type('string').describe(
        'The user ID whose preferences you want to change. If an ID is not provided, the preferences will be set for the user who is sending the request.',
      ),
      data: type({
        'language?': type('string').describe('The preferred language for the user.'),
        'newRoomNotification?': type('string').describe(
          'Set the sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
        ),
        'newMessageNotification?': type('string').describe(
          'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
        ),
        'muteFocusedConversations?': type('boolean').describe(
          'When set to true, open and active rooms will not create notification sounds.',
        ),
        'clockMode?': type('number.integer').describe(
          'The valid display formats for the clock. You can enter the values 0, 1, or 2.\n* `0`: System default\n* `1`: 12-hour clock\n* `2`: 24-hour clock',
        ),
        'useEmojis?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to use emojis.',
        ),
        'convertAsciiEmoji?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to convert ASCII emojis.',
        ),
        'saveMobileBandwidth?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to save mobile bandwidth.',
        ),
        'collapseMediaByDefault?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to collapse media by default.',
        ),
        'autoImageLoad?': type('boolean').describe(
          'A boolean value indicates whether the user has enabled the option to load images automatically.',
        ),
        'emailNotificationMode?': type('string').describe(
          'The preferred mode for email notifications. The options are:\n  * `all`: Get desktop notifications for all messages.\n  * `mentions`: Get the notifications only for mentions.\n  * `nothing`: Get no desktop notifications.',
        ),
        'unreadAlert?': type('boolean').describe(
          'A boolean value indicates whether the user has enabled the option.',
        ),
        'notificationsSoundVolume?': type('number.integer').describe(
          'The sound volume for notifications.',
        ),
        'desktopNotifications?': type('string').describe(
          'The type of desktop notifications.\n* `all`: Get desktop notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no desktop notifications.',
        ),
        'pushNotifications?': type('string').describe(
          'The type of push notifications.\n* `all`: Get push notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no push notifications.',
        ),
        'enableAutoAway?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to update the status as away after a certain amount of idle time.',
        ),
        'highlights?': type('string[]').describe(
          'The message highlights section. You will be notified when someone mentions a word or phrase that you add here. Highlight words are not case-sensitive.',
        ),
        'messageViewMode?': type('number.integer').describe(
          'The preferred view mode for the messages i. The available options are:\n  * `0` - Normal\n  * `1` - Cozy\n  * `2` - Compact',
        ),
        'hideUsernames?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to hide usernames.',
        ),
        'hideRoles?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to hide roles.',
        ),
        'displayAvatars?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to display user avatars.',
        ),
        'hideFlexTab?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to automatically close the right sidebar in rooms when you click outside them.',
        ),
        'sendOnEnter?': type('string').describe(
          'Set how you want the **Enter** key to behave when sending messages.\n\n* `normal` - Send messages with the **Enter** key.\n* `alternative` - Send messages with **Enter** + **Ctrl/Alt/Shift/Cmd**.\n* `desktop` - Send messages with **Enter** only on the desktop.',
        ),
        'idleTimeLimit?': type('number.integer').describe(
          'The time limit that is to be considered as idle time. After this time, the user status changes to `away`.',
        ),
        'sidebarShowFavorites?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to show favorites on the sidebar.',
        ),
        'sidebarShowUnread?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to show unread messages in the sidebar.',
        ),
        'statusVisibilityDenied?': type('string[]').describe(
          'The usernames of users who cannot see your presence and status message. Send an empty array to clear the list.',
        ),
        'sidebarSortby?': type('string').describe(
          'To sort the messages in the sidebar alphabetically or by activity. The values can be:\n  * `activity`\n  * `alphabetical`',
        ),
        'sidebarViewMode?': type('string').describe(
          'The view mode of the sidebar. The values can be:\n  * `extended`\n  * `medium`\n  * `condensed`',
        ),
        'sidebarDisplayAvatar?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to display avatars in the sidebar.',
        ),
        'sidebarGroupByType?': type('boolean').describe(
          'A boolean value that indicates whether the user has enabled the option to show the grouped values in the sidebar.',
        ),
        'sidebarCategories?': type(
          type({
            _id: type('string').describe(
              'The category ID. For system groups, this is the group key, for example `Favorites`, `Channels`, `Direct_Messages`, `Discussions`, or `Teams`.',
            ),
            name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
              .describe('The category name.'),
            'default?': type('boolean').describe(
              'Whether the entry is a system group rather than a custom category.',
            ),
            'showUnreads?': type('boolean').describe(
              'Whether to show unread rooms in the category.',
            ),
            'keepUnreadsOnTop?': type('boolean').describe(
              'Whether to keep unread rooms at the top of the category.',
            ),
            '+': 'reject',
          }),
        )
          .array()
          .describe(
            'The full, ordered list of sidebar categories for the user. The array replaces the stored list, so include every category you want to keep. Each entry is either a system group (such as `Favorites` or `Channels`) marked with `default: true`, or a custom category created by the user.\n\nCustom category names are trimmed and must contain 1 to 30 characters, and `_id` values must be unique in the array. Otherwise, the request fails with `error-invalid-param`. Custom categories are available in Commercial, Government, and Defense plans.',
          ),
        'dontAskAgainList?': type(type({ 'action?': 'string', 'label?': 'string' }))
          .array()
          .describe(
            'This field stores all the "warnings" a user opted not to be displayed again. An example where this works is when hiding a room.\n"dontAskAgainList\\":[{\\"action\\":\\"hideRoom\\",\\"label\\":\\"Hide\\"}]"',
          ),
        'notifyCalendarEvents?': type('boolean').describe(
          'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this parameter.',
        ),
        'themeAppearence?': type('string').describe(
          'Set your preferrred workspace theme. The options are:\r\n* `light`\r\n* `dark`\r\n* `auto`\r\n* `high-contrast`',
        ),
        'masterVolume?': type('number').describe(
          'Control the volume for all sounds coming from your workspace.',
        ),
        'alsoSendThreadToChannel?': type('string').describe(
          'When replying to a thread, select how your replies should be sent to the room:\r\n* `never`: Thread replies are not sent to the channel.\r\n* `always`: Thread replies are sent to the channel.\r\n* `default`: Defaults to the workspace settings set by the admin.',
        ),
        'desktopNotificationRequireInteraction?': type('boolean').describe(
          'When set to true, notifications will remain in the notification panel until they are visited or closed.',
        ),
        'showThreadsInMainChannel?': type('boolean').describe(
          "When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
        ),
        'fontSize?': type('string').describe(
          'Set the font size. The options are:\r\n* `small`\r\n* `medium`\r\n* `large`',
        ),
        'receiveLoginDetectionEmail?': type('boolean').describe(
          'Set this option to true to get an email notification whenever a login is made to your account.',
        ),
        'omnichannelTranscriptPDF?': type('boolean').describe(
          'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
        ),
        'omnichannelTranscriptEmail?': type('boolean').describe(
          'Set to true to always send the transcript to contacts at the end of conversations.',
        ),
        'omnichannelHideConversationAfterClosing?': type('boolean').describe(
          'Set to true to redirect agents to the home page after closing a conversation.',
        ),
        'enableMobileRinging?': type('boolean').describe(
          'If you are using the Rocket.Chat Voice feature, you can set this parameter to true for mobile call notifications.',
        ),
        'utcOffset?': type('number').describe(
          "The user's UTC offset in hours. Used to localize times such as notification schedules.",
        ),
      }).describe('The object with the following preference details.'),
    }),
  )
  .output(
    type({
      'user?': type({
        '_id?': 'string',
        'settings?': type({
          'preferences?': type({
            'enableAutoAway?': 'boolean',
            'idleTimeLimit?': 'number.integer',
            'desktopNotificationRequireInteraction?': 'boolean',
            'desktopNotifications?': 'string',
            'pushNotifications?': 'string',
            'unreadAlert?': 'boolean',
            'useEmojis?': 'boolean',
            'convertAsciiEmoji?': 'boolean',
            'autoImageLoad?': 'boolean',
            'saveMobileBandwidth?': 'boolean',
            'collapseMediaByDefault?': 'boolean',
            'hideUsernames?': 'boolean',
            'hideRoles?': 'boolean',
            'hideFlexTab?': 'boolean',
            'displayAvatars?': 'boolean',
            'sidebarGroupByType?': 'boolean',
            'sidebarCategories?': type(
              type({
                '_id?': 'string',
                'name?': 'string',
                'default?': 'boolean',
                'showUnreads?': 'boolean',
                'keepUnreadsOnTop?': 'boolean',
              }),
            )
              .array()
              .describe(
                'The sidebar categories saved for the user, including system groups and custom categories, in display order.',
              ),
            'sidebarViewMode?': 'string',
            'sidebarDisplayAvatar?': 'boolean',
            'sidebarShowUnread?': 'boolean',
            'sidebarSortby?': 'string',
            'statusVisibilityDenied?': type('string[]').describe(
              "The usernames of users who cannot see the authenticated user's presence and status message. Returned only to the authenticated user when the feature is enabled and the list is not empty.",
            ),
            'showMessageInMainThread?': 'boolean',
            'sidebarShowFavorites?': 'boolean',
            'sendOnEnter?': 'string',
            'messageViewMode?': 'number.integer',
            'emailNotificationMode?': 'string',
            'newRoomNotification?': 'string',
            'newMessageNotification?': 'string',
            'muteFocusedConversations?': 'boolean',
            'notificationsSoundVolume?': 'number.integer',
            'enableMessageParserEarlyAdoption?': 'boolean',
            'mobileNotifications?': 'string',
            'desktopNotificationDuration?': 'number.integer',
            'dontAskAgainList?': type(type({})).array(),
            'highlights?': type(type({})).array(),
            'language?': 'string',
          }),
        }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersForgotPassword = os
  .route({
    method: 'POST',
    path: '/api/v1/users.forgotPassword',
    tags: ['Users'],
    summary: 'Forgot Password',
    description:
      'Send an email to reset your password. Ensure that you have completed the configuration of the email; otherwise, your users will not receive the mail normally. Access this from **Manage** > **Workspace** > **Settings** > **Email**.\n\nTo use this endpoint, the `PasswordReset` setting must be enabled in **Settings** > **Accounts** > **Registration** > **Password Reset**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.64.0            | Added       |',
  })
  .input(type({ email: type('string').describe('The email to send password reset link.') }))
  .output(type({ 'status?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersGetUsernameSuggestion = os
  .route({
    method: 'GET',
    path: '/api/v1/users.getUsernameSuggestion',
    tags: ['Users'],
    summary: 'Get Username Suggestion',
    description:
      'Get a username suggestion for the authenticated user.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.65.0            | Added       |',
  })
  .output(type({ 'result?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersGetAvatarSuggestion = os
  .route({
    method: 'GET',
    path: '/api/v1/users.getAvatarSuggestion',
    tags: ['Users'],
    summary: 'Get Avatar Suggestion',
    description:
      'Use this endpoint to get avatar suggestions for the user from their connected OAuth services. The response is empty if no suggestions are found.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0            | Removed Gravatar suggestions.       |',
  })
  .output(
    type({
      'suggestions?': type({
        'google?': type({
          'service?': 'string',
          'url?': 'string',
          'blob?': 'string',
          'contentType?': 'string',
        }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersCheckUsernameAvailability = os
  .route({
    method: 'GET',
    path: '/api/v1/users.checkUsernameAvailability',
    tags: ['Users'],
    summary: 'Check Username Availability',
    description: 'Check if the username is available or used by another user',
  })
  .input(type({ username: type('string') }))
  .output(type({ 'result?': 'boolean', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersGeneratePersonalAccessToken = os
  .route({
    method: 'POST',
    path: '/api/v1/users.generatePersonalAccessToken',
    tags: ['Users'],
    summary: 'Generate Personal Access Token',
    description:
      'Permission required: `create-personal-access-tokens`. \n\n* This endpoint requires <a href="https://developer.rocket.chat/apidocs/introduction-to-two-factor-authentication" target="_blank">two-factor authentication</a>.\n\n* Note that the generated access tokens are irrecoverable, so storing them safely is essential. If a token is lost or forgotten, it can be regenerated or deleted.\n* When making calls to the API that mandate authentication, include the generated token in the `X-Auth-Token` header and your user ID in the `X-User-Id` header to authenticate the requests.\nVisit the <a href="https://docs.rocket.chat/docs/manage-personal-access-tokens" target="_blank"> Personal Access Token user guide</a> for more details.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.1.0            | Added `bypassTwoFactor` param       |\n|0.69.0            | Added       |',
  })
  .input(
    type({
      tokenName: type('string').describe('The name of the token.'),
      'bypassTwoFactor?': type('boolean').describe(
        'If 2FA requirement should be ignored when using this token.',
      ),
    }),
  )
  .output(type({ 'token?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegeneratePersonalAccessToken = os
  .route({
    method: 'POST',
    path: '/api/v1/users.regeneratePersonalAccessToken',
    tags: ['Users'],
    summary: 'Regenerate Personal Access Token',
    description:
      'Permission required: `create-personal-access-tokens`.\nThis endpoint requires 2FA.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|0.69.0            | Added       |',
  })
  .input(type({ tokenName: type('string').describe('The name of the token.') }))
  .output(type({ 'token?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersGetPersonalAccessTokens = os
  .route({
    method: 'GET',
    path: '/api/v1/users.getPersonalAccessTokens',
    tags: ['Users'],
    summary: 'Get Personal Access Tokens',
    description:
      'Permission required: `create-personal-access-tokens`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|0.69.0            | Added       |',
  })
  .output(
    type({
      'tokens?': type(
        type({ 'name?': 'string', 'createdAt?': 'string', 'lastTokenPart?': 'string' }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRemovePersonalAccessToken = os
  .route({
    method: 'POST',
    path: '/api/v1/users.removePersonalAccessToken',
    tags: ['Users'],
    summary: 'Remove Personal Access Token',
    description:
      'This endpoint requires 2FA and the `create-personal-access-tokens` permission.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.69.0            | Added       |',
  })
  .input(type({ tokenName: type('string').describe('The name of the token.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersRequestDataDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/users.requestDataDownload',
    tags: ['Users'],
    summary: 'Request Data Download',
    description:
      "Request download of your personal data using this endpoint. The <a href='https://docs.rocket.chat/v1/docs/user-data-download' target='_blank'>User Data Download</a> feature must be configured in the workspace by the admin. The exported file is available in the configured directory.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added as `users.requestDataDownload`       |",
  })
  .input(
    type({
      'fullExport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'requested?': 'boolean',
      'exportOperation?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'userId?': 'string',
        'roomList?': type(
          type({
            'roomId?': 'string',
            'roomName?': 'string',
            'userId?': 'string | null',
            'exportedCount?': 'number.integer',
            'status?': 'string',
            'targetFile?': 'string',
            'type?': 'string',
          }),
        ).array(),
        'status?': 'string',
        'exportPath?': 'string',
        'assetsPath?': 'string',
        'fileList?': type(type({})).array(),
        'generatedFile?': 'string',
        'fullExport?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersLogoutOtherClients = os
  .route({
    method: 'POST',
    path: '/api/v1/users.logoutOtherClients',
    tags: ['Users'],
    summary: 'Logout Other Clients',
    description:
      'Logs out of user sessions in other clients while keeping the current session active. The response the current token and its expiration date. Requires the `LoginExpiration` settings enabled in **Accounts** > **Login Expiration in Days** which defines how long a login token remains valid before expiration.\n',
  })
  .output(type({ 'token?': 'string', 'tokenExpires?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v1/users.autocomplete',
    tags: ['Users'],
    summary: 'Autocomplete User',
    description: 'List the users whose names match a given pattern.',
  })
  .input(type({ selector: type({}) }))
  .output(
    type({
      'items?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          'name?': 'string',
          'nickname?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRemoveOtherTokens = os
  .route({
    method: 'POST',
    path: '/api/v1/users.removeOtherTokens',
    tags: ['Users'],
    summary: 'Remove Other Tokens',
    description:
      "Remove user's login tokens. This endpoint is primarily used when a user changes their password and they need to log in to the workspace again on other devices.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.1.0            | Added       |",
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersResetE2EKey = os
  .route({
    method: 'POST',
    path: '/api/v1/users.resetE2EKey',
    tags: ['Users'],
    summary: 'Reset Users E2E Key',
    description:
      '<a href="https://docs.rocket.chat/docs/manage-your-account-settings#endtoend-encryption" target="_blank">Reset the E2E key</a> for your account or another user in the workspace.\n* To reset other users\' E2EE key, you need the `edit-other-user-e2ee` permission.\n* This endpoint requires 2FA, if 2FA is enabled and configured on your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.6.0            | Added       |',
  })
  .input(
    type({
      'userId?': type('string').describe(
        "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersResetTOTP = os
  .route({
    method: 'POST',
    path: '/api/v1/users.resetTOTP',
    tags: ['Users'],
    summary: 'Reset Users TOTP',
    description:
      'Reset 2FA via TOTP for a user in the workspace. Make sure that the `Enable Two Factor Authentication` setting is enabled under **Manage** > **Workspace** > **Settings** > **Accounts** > **Two Factor Authentication**.\n* Permission required: `edit-other-user-totp`.\n* It requires two-factor authentication, if 2FA is enabled and configured in your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.6.0            | Added       |',
  })
  .input(
    type({
      'userId?': type('string').describe(
        "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersListTeams = os
  .route({
    method: 'GET',
    path: '/api/v1/users.listTeams',
    tags: ['Users'],
    summary: "List User's Teams",
    description:
      'Get the list of teams that a specific user is a member of. The teams returned by the endpoint depend on your permissions. To view all teams, you need the `view-all-teams` permission.',
  })
  .input(type({ userId: type('string') }))
  .output(
    type({
      'teams?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'type?': 'number.integer',
          'createdAt?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          'roomId?': 'string',
          'isOwner?': 'boolean',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ModerationReportUser = os
  .route({
    method: 'POST',
    path: '/api/v1/moderation.reportUser',
    tags: ['Users'],
    summary: 'Report User',
    description:
      'Report a user for offensive messages in the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |',
  })
  .input(
    type({
      userId: type('string').describe('The ID of the user to be reported.'),
      description: type('string').describe('The reason for reporting the user.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersLogout = os
  .route({
    method: 'POST',
    path: '/api/v1/users.logout',
    tags: ['Users'],
    summary: 'Logout User',
    description:
      "Log out of your account. You can also log out of another user's session. You will need the `logout-other-user` permission.",
  })
  .input(type({ 'userId?': type('string').describe('Enter the user ID to be logged out.') }))
  .output(type({ 'message?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LdapSyncNow = os
  .route({
    method: 'POST',
    path: '/api/v1/ldap.syncNow',
    tags: ['LDAP'],
    summary: 'LDAP Sync',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSyncs your <a href="https://docs.rocket.chat/use-rocket.chat/authentication/ldap" target="_blank">LDAP data</a> based on the <a href="https://docs.rocket.chat/use-rocket.chat/authentication/ldap/ldap-data-sync-settings" target="_blank">data sync configurations</a>. This endpoint requires 2FA.\n\nMake sure LDAP is enabled before using this endpoint.\n\nPermission required: `sync-auth-services-users`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Moved to premium plans. Added the `LDAP_Background_Sync_disabled` and `LDAP_Sync_failed` errors. |\n|5.2.0            | Include `syncAvatars`       |\n|4.0.0            | Added       |',
  })
  .output(type({ 'message?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LdapTestConnection = os
  .route({
    method: 'POST',
    path: '/api/v1/ldap.testConnection',
    tags: ['LDAP'],
    summary: 'Test LDAP Connection',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest if Rocket.Chat can connect to the specified LDAP server using the port and host provided in the Rocket.Chat settings.\nMake sure LDAP is enabled before using this endpoint.\n\nPermission required: `test-admin-options`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moved to premium plans. |\n| 9.0.0   | Added the `LDAP_Bind_failed` and `LDAP_Connection_failed_reason` errors. Removed the `Connection_failed` error. |',
  })
  .output(type({ 'message?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LdapTestSearch = os
  .route({
    method: 'POST',
    path: '/api/v1/ldap.testSearch',
    tags: ['LDAP'],
    summary: 'Test LDAP User Search',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest if a given username can be found in the LDAP server using the authentication and filter <a href=\'https://docs.rocket.chat/docs/configure-ldap-connection\' target=\'_blank\'>settings</a> provided to Rocket.Chat.\nMake sure LDAP is enabled in **Settings** > **LDAP** > **Enable** before using this endpoint.\n\nPermission required: `test-admin-options`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moved to premium plans. Requires a license with the `ldap-enterprise` module. |\n| 9.0.0   | Added the `LDAP_Bind_failed`, `LDAP_User_not_found`, and `LDAP_Multiple_users_found` errors. |',
  })
  .input(type({ username: type('string').describe('The username that you want to search.') }))
  .output(type({ 'message?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AvatarSubject = os
  .route({
    method: 'GET',
    path: '/api/v1/avatar/{subject}',
    tags: ['Users'],
    summary: 'Get Avatars',
    description:
      "Note:\n  * This is a RESTful endpoint that sits separately from the REST API in the server codebase and behaves slightly differently.\n  * The `rc_uid` and `rc_token` can alternately be provided as cookies (already present in the web interface), but not as auth headers.\n  * When requesting the avatar of a user, if they have a custom avatar set, this will override the user's choices of format or size.\n  * If no uploaded avatar exists for a user, a default one will be generated for them based on the initial of their username in a randomly colored square.\n  * If `UI_Use_Name_Avatar` is set and the user has a real name set, the generated avatar will be based on their actual name instead of the username.\n  * If no format is requested, or the format requested isn't supported, the format returned will be SVG.",
  })
  .input(
    type({
      subject: type('string'),
      'format?': type('string'),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rc_uid?': type('string'),
      'rc_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersSendWelcomeEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users.sendWelcomeEmail',
    tags: ['Users'],
    summary: 'Send Welcome Email to User',
    description:
      "Ensure that you have configured the <a href='https://docs.rocket.chat/docs/email' target='_blank'>email settings</a> in your workspace to send emails. \n\nPermission required: `send-mail`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.8.0         | Added       |",
  })
  .input(
    type({
      email: type('string').describe(
        "The user's email address to which you want to send the welcome email.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SendInvitationEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/sendInvitationEmail',
    tags: ['Users'],
    summary: 'Send Invitation Email',
    description: 'Send workspace invitation emails using this endpoint.',
  })
  .input(
    type({
      emails: type('string[]').describe(
        'Enter the list of emails to which you want to send the invitation.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersSendConfirmationEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users.sendConfirmationEmail',
    tags: ['Users'],
    summary: 'Send Email Verification',
    description:
      "Send an email to verify a user's email address. The user receives the email and they must click the confirmation button to confirm their email address. Rate limit applies: One request can be sent every 60000ms. This endpoint does not require authentication. An unverified user can call it from the login screen to resend their own verification email.\n\n### Changelog\n | Version    | Description                            |\n | ---------- | -------------------------------------- |\n | 8.6.0 | Authentication is no longer required.  |",
  })
  .input(
    type({ email: type('string').describe('Enter the email address that needs to be verified.') }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersVerifyEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users.verifyEmail',
    tags: ['Users'],
    summary: 'Verify User Email',
    description:
      "Verifies a user's email address using the token embedded in the verification sent to their email.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `anonymous` role swap on verification.       |\n|8.7.0            | Added       |",
  })
  .input(
    type({
      token: type('string').describe('The email verification token the user received by email.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersListByStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/users.listByStatus',
    tags: ['Users'],
    summary: 'List Users by Status',
    description:
      "Returns users filtered by activation status, whether they have logged in, user type, role, search term, or inactive reason.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller remain in the response but appear as `offline`, and their detailed status fields are omitted.\n\n**Permissions required**:\n- `view-d-room`: View direct messages.\n- `view-outside-room`: View users outside the caller's rooms when `Apply_permission_view-outside-room` is enabled under **Settings** > **General** > **REST API**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added status visibility filtering. |\n|6.8.0            | Added       |",
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type('string'),
      'hasLoggedIn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': type('string'),
      'roles[]?': type('string'),
      'searchTerm?': type('string'),
      'inactiveReason[]?': type('string'),
    }),
  )
  .output(
    type({
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'type?': 'string',
          'roles?': 'string[]',
          'status?': 'string',
          'active?': 'boolean',
          'name?': 'string',
          'lastLogin?': 'string',
          'avatarETag?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SamlParseMetadata = os
  .route({
    method: 'POST',
    path: '/api/v1/saml.parseMetadata',
    tags: ['SAML'],
    summary: 'Parse SAML IdP Metadata',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nFetches and parses a SAML identity provider (IdP) metadata document from a URL. It returns the IdP certificate, sign-in URL, sign-out URL, and identifier format when those values are available in the metadata.\n\nThe **Import IdP metadata** button at the top of **Manage** → **Workspace** → **Settings** → **SAML** uses this endpoint to prefill the corresponding SAML settings. The imported values can be reviewed and edited before they are saved. This endpoint does not save or change any workspace settings.\n\nThe metadata request is subject to SSRF protection and the workspace\'s SSRF allowlist. It has a 20-second timeout and a 1 MB response-size limit.\n\n**Permission required**:\n- `test-admin-options`\n\nFrom Rocket.Chat 9.0.0, SAML is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces, where this endpoint returns `error-action-not-allowed`. See <a href="https://docs.rocket.chat/docs/our-plans" target="_blank">Our Plans</a> for details.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Added premium plan availability details. The `403` response returns `errorType: error-forbidden`.       |\n|8.8.0            | Added       |',
    successDescription: 'The metadata was parsed successfully.',
  })
  .input(
    type({
      url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The URL of the SAML IdP metadata document.'),
      '+': 'reject',
    }),
  )
  .output(
    type({
      'entryPoint?': type('string').describe(
        'The IdP URL where Rocket.Chat sends SAML sign-in requests.',
      ),
      'idpSLORedirectURL?': type('string').describe(
        'The IdP URL where Rocket.Chat sends SAML sign-out requests.',
      ),
      'cert?': type('string').describe('The IdP signing certificate in PEM format.'),
      'identifierFormat?': type('string').describe(
        'The first SAML NameID format found in the metadata. The SAML settings page applies this value when the Enterprise-only Identifier Format setting is available.',
      ),
      warnings: type('string[]').describe(
        'Warnings about missing or multiple usable values in the metadata.',
      ),
      success: 'true',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
