import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApiV1PermissionsListAll: oc
    .route({
      method: 'GET',
      path: '/api/v1/permissions.listAll',
      tags: ['Permissions'],
      summary: 'List All Permissions',
      description:
        "Returns the list of <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permissions</a> from the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.73.0            | Added       |",
    })
    .input(z.object({ updatedSince: z.string().exactOptional() }))
    .output(
      z.object({
        update: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        remove: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1PermissionsUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/permissions.update',
      tags: ['Permissions'],
      summary: 'Update Permissions',
      description:
        "Update the <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permissions</a> on the workspace.\nPermission required: `access-permissions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.66.0            | Added       |",
    })
    .input(
      z.object({
        permissions: z
          .array(
            z.object({
              _id: z
                .string()
                .meta({ description: 'Enter the permission ID.', examples: ['access-permissions'] })
                .exactOptional(),
              roles: z
                .array(
                  z
                    .string()
                    .meta({
                      description:
                        "For default Rocket.Chat roles, you can enter the role names such as `admin`, `user`, `owner`, etc. If you are updating the permissions for a custom role, enter the custom role ID instead of the role name. Use the <a href='https://developer.rocket.chat/apidocs/get-roles' target='_blank'>Get Roles</a> endpoint to get the list of roles with IDs in your workspace.",
                      examples: ['admin'],
                    }),
                )
                .exactOptional(),
            }),
          )
          .meta({ description: 'The array of roles to overwrite.' }),
      }),
    )
    .output(
      z.object({
        permissions: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1PermissionsAddRole: oc
    .route({
      method: 'POST',
      path: '/api/v1/permissions.addRole',
      tags: ['Permissions'],
      summary: 'Add Permission to a Role',
      description:
        "Grant a <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permission</a> to a role. \n\nPermission required: `access-permissions`. \n\nTo modify a setting-level permission, the `access-setting-permissions` permission is also required.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | The `403` response returns `errorType: error-forbidden`.       |\n|8.7.0            | Added       |",
    })
    .input(
      z.object({
        permissionId: z
          .string()
          .meta({ description: 'The permission ID.', examples: ['create-team-channel'] }),
        role: z
          .string()
          .meta({
            description:
              'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
            examples: ['user'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1PermissionsRemoveRole: oc
    .route({
      method: 'POST',
      path: '/api/v1/permissions.removeRole',
      tags: ['Permissions'],
      summary: 'Remove Role from Permission',
      description:
        "Revoke a <a href='https://docs.rocket.chat/docs/permissions' target='_blank'>permission</a> from a role. \n\nPermission required: `access-permissions`. \n\nTo modify a setting-level permission, the `access-setting-permissions` permission is also required.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | The `403` response returns `errorType: error-forbidden`.       |\n|8.7.0            | Added       |",
    })
    .input(
      z.object({
        permissionId: z
          .string()
          .meta({ description: 'The permission ID.', examples: ['create-team-channel'] }),
        role: z
          .string()
          .meta({
            description:
              'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
            examples: ['user'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RolesCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/roles.create',
      tags: ['Roles'],
      summary: 'Create Role',
      description:
        "<div style=\"text-align: center; margin: 1rem 0 1rem 0;\"><img src=\"https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg\" alt=\"Premium tag\" style=\"display: block; margin: auto;\"></div>\n\nCreate a new <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>role</a> in the workspace. See <a href='https://docs.rocket.chat/v1/docs/custom-roles' target='_blank'>Custom Roles</a> for further information.\n\n* You can't create new roles with the same name as existing roles. For example, it is not possible to create a new role with the name `admin`.\n* The scope can either be `Users`(user level) or `Subscriptions`(room level).\n* Permission required: `access-permissions`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Moved to Enterprise plan.       |\n|3.15.0            | The endpoint is no longer used to update roles.       |\n|0.70.0            | Added       |",
    })
    .input(
      z.object({
        name: z.string().meta({ description: "Enter the new role's name.", examples: ['newRole'] }),
        scope: z
          .string()
          .meta({
            description:
              "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
            examples: ['Subscriptions'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Enter a description for the new role.',
            examples: ['Role description'],
          })
          .exactOptional(),
        mandatory2fa: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        role: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            description: z.string().exactOptional(),
            protected: z.boolean().exactOptional(),
            mandatory2fa: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RolesUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/roles.update',
      tags: ['Roles'],
      summary: 'Update Role',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nUpdate a role in the workspace.\n\nPermission required: `access-permissions`\n        \n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0            | Moved to Enterprise plan.       |',
    })
    .input(
      z.object({
        roleId: z
          .string()
          .meta({
            description: 'The role ID that you want to update.',
            examples: ['646c431fa8c3a3ba32d0e1c4'],
          }),
        name: z
          .string()
          .meta({ description: 'The updated name of the role.', examples: ['newRole'] }),
        scope: z
          .string()
          .meta({
            description:
              'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
            examples: ['Subscriptions'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Updated description for the role.',
            examples: ['Role description'],
          })
          .exactOptional(),
        mandatory2fa: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        role: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            description: z.string().exactOptional(),
            protected: z.boolean().exactOptional(),
            mandatory2fa: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RolesAddUserToRole: oc
    .route({
      method: 'POST',
      path: '/api/v1/roles.addUserToRole',
      tags: ['Roles'],
      summary: 'Assign Role to User',
      description:
        'Assign a role to a user. Optionally, you can set this role to a user for a specific room.\n\n**Permissions required**:\n- `access-permissions`: Required to modify permissions for various roles\n- `assign-admin-role`: Permission to assign the admin role to other users\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.70.0            | Added       |',
    })
    .input(
      z
        .looseObject({
          roleId: z
            .string()
            .meta({
              description: 'The ID of an existing role.',
              examples: ['6579adcf2dd9f9d9514f6'],
            })
            .exactOptional(),
          username: z.string().meta({ description: 'The user name.', examples: ['test.fun'] }),
          roomId: z
            .string()
            .meta({
              description:
                'The ID of the room where the user should be assigned a role, if it is a room role.',
              examples: ['4adb09baa5ad42'],
            })
            .exactOptional(),
        })
        .refine((val) => ['roleName'].every((key) => key in val)),
    )
    .output(
      z.object({
        role: z
          .object({
            _id: z.string().exactOptional(),
            scope: z.string().exactOptional(),
            description: z.string().exactOptional(),
            mandatory2fa: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            protected: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RolesGetUsersInRole: oc
    .route({
      method: 'GET',
      path: '/api/v1/roles.getUsersInRole',
      tags: ['Roles'],
      summary: 'Get Users of a Role',
      description:
        'Gets the users that belong to a specific role.\n**Permissions required**: \n- `access-permissions`: Required to modify permissions for various roles\n- `view-other-user-channels`: Permission to view channels owned by other users. Required if the request includes a `roomId`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0            | Added       |',
    })
    .input(
      z.object({
        role: z.string().meta({ examples: ['653ec9873c7460e18e6f'] }),
        roomId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              type: z.string().exactOptional(),
              status: z.string().exactOptional(),
              active: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RolesList: oc
    .route({
      method: 'GET',
      path: '/api/v1/roles.list',
      tags: ['Roles'],
      summary: 'Get Roles',
      description:
        'Gets all the roles in the workspace.\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.73.0            | Added `mandatory2fa` property       |\n|0.70.0            | Added       |',
    })
    .output(
      z.object({
        roles: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              description: z.string().exactOptional(),
              mandatory2fa: z.boolean().exactOptional(),
              protected: z.boolean().exactOptional(),
              scope: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RolesSync: oc
    .route({
      method: 'GET',
      path: '/api/v1/roles.sync',
      tags: ['Roles'],
      summary: 'Get Updated Roles',
      description:
        'Gets the roles in the workspace that were created, updated, or deleted after a given date. \n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.1.0            | Added       |',
    })
    .input(z.object({ updatedSince: z.iso.datetime({ offset: true }).exactOptional() }))
    .output(
      z.object({
        roles: z
          .object({
            update: z
              .array(
                z.object({
                  _id: z
                    .string()
                    .meta({
                      description:
                        'The role ID. For default roles, this is the same as the role name. For custom roles, this is a generated ID.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'The role name.' }).exactOptional(),
                  scope: z
                    .enum(['Users', 'Subscriptions'])
                    .meta({
                      description:
                        'Whether the role applies to the whole workspace (`Users`) or to rooms (`Subscriptions`).',
                    })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'The role description. Can be an empty string.' })
                    .exactOptional(),
                  mandatory2fa: z
                    .boolean()
                    .meta({
                      description:
                        'Whether users with this role must use two-factor authentication. This field is optional and can be missing from older roles.',
                    })
                    .exactOptional(),
                  protected: z
                    .boolean()
                    .meta({
                      description:
                        "Whether the role is a protected default role that can't be deleted.",
                    })
                    .exactOptional(),
                  _updatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The date the role was last updated.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Roles created or updated at or after the `updatedSince` date.',
              })
              .exactOptional(),
            remove: z
              .array(
                z.object({
                  _id: z.string().meta({ description: 'The role ID.' }).exactOptional(),
                  name: z.string().meta({ description: 'The role name.' }).exactOptional(),
                  scope: z.enum(['Users', 'Subscriptions']).exactOptional(),
                  description: z.string().exactOptional(),
                  mandatory2fa: z.boolean().exactOptional(),
                  protected: z.boolean().exactOptional(),
                  __collection__: z
                    .string()
                    .meta({
                      description: 'The collection the role was deleted from. Always `roles`.',
                    })
                    .exactOptional(),
                  _deletedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The date the role was deleted.' })
                    .exactOptional(),
                  _updatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'The date the role was last updated before it was deleted.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Roles deleted after the `updatedSince` date.' })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.literal(true).exactOptional(),
      }),
    ),
  postApiV1RolesDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/roles.delete',
      tags: ['Roles'],
      summary: 'Delete Role',
      description:
        "Permission required: `access-permissions`\n- Roles that have the protected value as true can't be deleted (such as: `admin`, `moderator`, `user` and so on).\n- You cannot delete roles that are assigned to users. To do that, you must first remove this role from all the users.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.17.0            | Added       |",
    })
    .input(
      z.object({
        roleId: z
          .string()
          .meta({
            description: 'The ID of an existing role.',
            examples: ['6579adcf2dd9f9d9514f6'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RolesRemoveUserFromRole: oc
    .route({
      method: 'POST',
      path: '/api/v1/roles.removeUserFromRole',
      tags: ['Roles'],
      summary: 'Remove Role from User',
      description: 'Remove a role from a user. Permission required: `access-permissions`',
    })
    .input(
      z.object({
        roleId: z
          .string()
          .meta({
            description: 'The ID of an existing role.',
            examples: ['6579adcf2dd9f9d9514f6'],
          }),
        username: z
          .string()
          .meta({
            description: 'The username for which you want to remove the role.',
            examples: ['user08'],
          }),
        scope: z
          .string()
          .meta({
            description:
              'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1RolesGetUsersInPublicRoles: oc
    .route({
      method: 'GET',
      path: '/api/v1/roles.getUsersInPublicRoles',
      tags: ['Roles'],
      summary: 'Get Users in Public Roles',
      description:
        'Use this endpoint to get the list of roles other than `user`, such as admin, livechat, and custom roles.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.10.0            | Added       |',
    })
    .output(
      z.object({
        users: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.create',
      tags: ['Users'],
      summary: 'Create User',
      description:
        'Create a new user in your workspace. This endpoint is typically used by admins to create user accounts in the workspace.\n\nPermissions required:\n- `create-user`: Permission to create users\n- `edit-other-user-active-status`: Permission to enable or disable other accounts\n\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|0.48.0            | `role` property is now `roles` which is an array of strings for the roles to create the user with.       |\n|0.45.0            | Users created via this now join the default channels.       |\n|0.40.0            | Added       |',
    })
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'The display name of the user.', examples: ['Test User'] }),
        email: z
          .string()
          .meta({ description: 'The email address for the user.', examples: ['email@user.tld1'] }),
        password: z
          .string()
          .meta({ description: 'The password for the user.', examples: ['anypassyouwant'] }),
        username: z
          .string()
          .meta({ description: 'The username for the user.', examples: ['uniqueusername1'] }),
        active: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Set the users' active status.  If the user is deactivated, they can not login. By default, the user is active.",
            examples: [true],
          })
          .exactOptional(),
        nickname: z
          .string()
          .meta({ description: 'The nickname for the user. ', examples: ['testusername'] })
          .exactOptional(),
        bio: z
          .string()
          .meta({ description: 'The bio for the user.', examples: ['All about the user'] })
          .exactOptional(),
        joinDefaultChannels: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Select whether users should automatically join default channels once they are created. By default, it is set to `true`.',
            examples: [true],
          })
          .exactOptional(),
        statusText: z
          .string()
          .meta({ description: 'The status text of the user.', examples: ['On a vacation'] })
          .exactOptional(),
        roles: z
          .array(z.string().meta({ examples: ['bot'] }))
          .meta({
            description:
              'The roles to be assigned to this user. If it is not specified, the `user` role is assigned by default.\n**Note:**\n* For default roles, the role name and ID are the same. For custom roles, the name and ID are different. \n* If you are setting a custom role for a user, make sure to enter the custom role ID, and not the role name.\nRefer to [Roles](https://docs.rocket.chat/use-rocket.chat/workspace-administration/permissions#roles) for more information.',
          })
          .exactOptional(),
        requirePasswordChange: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Should the user be required to change their password when they login? It is set to `false` by default',
            examples: [false],
          })
          .exactOptional(),
        setRandomPassword: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Should the user be assigned a random password once they are created? It is set to `false` by defualt.',
            examples: [false],
          })
          .exactOptional(),
        sendWelcomeEmail: z
          .boolean()
          .default(false)
          .meta({
            description: 'Should the user get a welcome email? It is set to `true` by default.',
            examples: [false],
          })
          .exactOptional(),
        sipExtension: z
          .string()
          .meta({ description: "The user's SIP extension (formerly `freeSwitchExtension`)." })
          .exactOptional(),
        phones: z
          .array(
            z.object({
              number: z.string().meta({ description: 'The phone number. Spaces are removed.' }),
              label: z
                .string()
                .max(50)
                .meta({ description: 'A label for the number, for example `Work`.' })
                .exactOptional(),
            }),
          )
          .max(10)
          .meta({
            description: "The user's phone numbers. Up to 10 numbers, each with an optional label.",
          })
          .exactOptional(),
        verified: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Should the user's email address be verified when created? It is set to `false` by default.",
            examples: [false],
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
            examples: [{ clearance: 'High', team: 'Queen' }],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        user: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            username: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            type: z.string().exactOptional(),
            roles: z.array(z.string()).exactOptional(),
            status: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            bio: z.string().exactOptional(),
            name: z.string().exactOptional(),
            nickname: z.string().exactOptional(),
            requirePasswordChange: z.boolean().exactOptional(),
            settings: z.object({}).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersRegister: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.register',
      tags: ['Users'],
      summary: 'Register User',
      description:
        "* An external member can use this endpoint to create an account on the workspace.\n* The number of requests you can make and the interval between each request depends on the workspace's rate limiter settings. You can find the settings from **Manage** > **Workspace** > **Settings** > **Rate Limiter** > **API Rate Limiter**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.50.0            | Added       |",
    })
    .input(
      z.object({
        username: z
          .string()
          .meta({ description: 'The username for the user.', examples: ['rogersmith'] }),
        email: z
          .string()
          .meta({ description: 'The email for the user.', examples: ['roger@example.com'] }),
        pass: z
          .string()
          .meta({ description: 'The password for the user.', examples: ['passw0rd'] }),
        name: z
          .string()
          .meta({
            description:
              'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
            examples: ['Roger Smith'],
          }),
        secretURL: z
          .string()
          .meta({
            description:
              'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
            examples: ['Jjwjg6gouWLXhMGKW'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        user: z
          .object({
            _id: z.string().exactOptional(),
            type: z.string().exactOptional(),
            status: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            utcOffset: z.int().exactOptional(),
            username: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.update',
      tags: ['Users'],
      summary: 'Update User Details',
      description:
        "Use this endpoint to update the details of an existing user. This endpoint requires 2FA.\n\n**Permissions required**:\n- `edit-other-user-password`: Permission to modify other user's passwords\n- `edit-other-user-info_description`: Permission to change other user's name, username or email address\n- `edit-other-user-active-status`: Permission to enable or disable other accounts\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|7.0.0             | Removed upsert behaviour and stopped allowing `joinDefaultChannels` param|\n|0.48.0            | Renamed to `users.update`       |\n|0.35.0            | Added       |",
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The user ID to update. This value must not be empty.',
            examples: ['PMGoujw82oETsaw9828rQh2oXM'],
          }),
        data: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the user.', examples: ['Agent 2 Updated'] })
              .exactOptional(),
            email: z
              .string()
              .meta({ description: 'The email ID of the user.', examples: ['agent2@agent.com'] })
              .exactOptional(),
            password: z
              .string()
              .meta({ description: 'The password for the user.', examples: ['passw0rd'] })
              .exactOptional(),
            username: z
              .string()
              .meta({ description: 'The username for the user.', examples: ['example'] })
              .exactOptional(),
            active: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'Whether the user is active, which determines if they can log in. Setting this to `false` deactivates the user. If the user is the last owner of any room, or the only member of a private room, the request fails with `user-last-owner` unless `confirmRelinquish` is also `true`. See `confirmRelinquish`.',
              })
              .exactOptional(),
            roles: z
              .array(z.string())
              .meta({ description: 'The roles the user has been assigned.' })
              .exactOptional(),
            requirePasswordChange: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Whether the user should be required to change their password when they login.',
              })
              .exactOptional(),
            sendWelcomeEmail: z
              .boolean()
              .default(false)
              .meta({ description: 'Whether the user should get a welcome email.' })
              .exactOptional(),
            sipExtension: z
              .string()
              .meta({ description: "The user's SIP extension (formerly `freeSwitchExtension`)." })
              .exactOptional(),
            phones: z
              .array(
                z.object({
                  number: z.string().meta({ description: 'The phone number. Spaces are removed.' }),
                  label: z
                    .string()
                    .max(50)
                    .meta({ description: 'A label for the number, for example `Work`.' })
                    .exactOptional(),
                }),
              )
              .max(10)
              .meta({
                description:
                  "The user's phone numbers. Up to 10 numbers, each with an optional label.",
              })
              .exactOptional(),
            verified: z
              .boolean()
              .default(true)
              .meta({ description: "Whether the user's email address should be verified." })
              .exactOptional(),
            customFields: z
              .object({})
              .meta({
                description:
                  'Any custom fields the user should have on their account.\nTo save custom fields, you must first define the custom fields in the admin panel (Manage > Workspace > Settings > Accounts > Registration > Custom Fields). For details on how to configure this field, see [Custom Fields](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
                examples: [{ clearance: 'High', team: 'Queen' }],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The object that includes the user information to update with the following parameters. Note: If you provide an empty object, the user details are returned.',
          }),
        confirmRelinquish: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Top-level body parameter (not inside `data`). Only used when `data.active` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room.\nIf the room has other active members, the member who joined earliest becomes the new owner. If the user is the only member of a private room, or no other active member can take ownership, that room is deleted, together with every discussion that belongs to it. Public channels are not deleted.\nIf omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner` and the user's active status is not changed.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        user: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            username: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            type: z.string().exactOptional(),
            roles: z.array(z.string()).exactOptional(),
            status: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            inactiveReason: z.string().exactOptional(),
            name: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            __rooms: z.array(z.string()).exactOptional(),
            requirePasswordChange: z.boolean().exactOptional(),
            settings: z.object({}).exactOptional(),
            statusText: z.string().exactOptional(),
            livechatStatusSystemModified: z.boolean().exactOptional(),
            statusLivechat: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersUpdateOwnBasicInfo: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.updateOwnBasicInfo',
      tags: ['Users'],
      summary: 'Update Own Basic Information',
      description:
        "Update your account information using this endpoint.\n* To change your email or password, you must confirm it using TOTP. If you don't have 2FA enabled in your account (token code or email), TOTP will require the current password method. Note that if 2FA is not enabled in the workspace, the 2FA headers are not required.\n* If you add the `currentPassword` encrypted in SHA256 to the request body, the request won't require TOTP again.\n\nRequests are limited to 5 per minute per client IP address. Users with the `api-bypass-rate-limit` permission are not rate limited.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.1.0            | Rate limit raised to 5/min. `newPassword` limited to 256 characters. |\n|9.0.0            | Added the `phones` field.       |\n|6.4.0            | Add `bio` and `statusType` parameters.       |\n|0.62.2            | Added       |",
    })
    .input(
      z.object({
        data: z
          .object({
            email: z
              .string()
              .meta({ description: 'Email ID of the user.', examples: ['example@example.com'] })
              .exactOptional(),
            newPassword: z
              .string()
              .max(256)
              .meta({
                description: 'The new password of the user. Up to 256 characters.',
                examples: ['passw0rd'],
              })
              .exactOptional(),
            currentPassword: z
              .string()
              .meta({
                description: 'The password for the user encrypted in SHA256.',
                examples: ['5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5'],
              })
              .exactOptional(),
            nickname: z
              .string()
              .meta({ description: 'The nickname of the user.', examples: ['cake'] })
              .exactOptional(),
            bio: z
              .string()
              .meta({ description: 'The bio of the user.', examples: ['Engineer'] })
              .exactOptional(),
            username: z
              .string()
              .meta({ description: 'The username of the user.', examples: ['example'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the user.', examples: ['Example User'] })
              .exactOptional(),
            statusType: z
              .string()
              .meta({
                description:
                  'The status type of the user. It can be `online`, `busy`, `away`, or `offline`.',
                examples: ['offline'],
              })
              .exactOptional(),
            statusText: z
              .string()
              .meta({ description: 'The status text of the user.', examples: ['On a vacation'] })
              .exactOptional(),
            phones: z
              .array(
                z.object({
                  number: z.string().meta({ description: 'The phone number. Spaces are removed.' }),
                  label: z
                    .string()
                    .max(50)
                    .meta({ description: 'A label for the number, for example `Work`.' })
                    .exactOptional(),
                }),
              )
              .max(10)
              .meta({
                description:
                  "The user's phone numbers. Up to 10 numbers, each with an optional label.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object of user data to be updated with the following parameters. If you enter an empty string, the user details are returned.',
          }),
        customFields: z
          .object({})
          .meta({
            description:
              'Any custom fields the user should have on their account. You must define the custom fields in the workspace settings.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        user: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            services: z
              .object({
                password: z.object({ bcrypt: z.string().exactOptional() }).exactOptional(),
                email2fa: z
                  .object({
                    enabled: z.boolean().exactOptional(),
                    changedAt: z.string().exactOptional(),
                  })
                  .exactOptional(),
                resume: z
                  .object({
                    loginTokens: z
                      .array(
                        z.object({
                          when: z.string().exactOptional(),
                          hashedToken: z.string().exactOptional(),
                          twoFactorAuthorizedHash: z.string().exactOptional(),
                          twoFactorAuthorizedUntil: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                email: z
                  .object({
                    verificationTokens: z
                      .array(
                        z.object({
                          token: z.string().exactOptional(),
                          address: z.string().exactOptional(),
                          when: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                totp: z.object({ enabled: z.boolean().exactOptional() }).exactOptional(),
                passwordHistory: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
            username: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            type: z.string().exactOptional(),
            status: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            __rooms: z.array(z.string()).exactOptional(),
            roles: z.array(z.string()).exactOptional(),
            name: z.string().exactOptional(),
            settings: z
              .object({
                preferences: z
                  .object({ themeAppearence: z.string().exactOptional() })
                  .exactOptional(),
                profile: z.object({}).exactOptional(),
              })
              .exactOptional(),
            lastLogin: z.string().exactOptional(),
            statusConnection: z.string().exactOptional(),
            utcOffset: z.int().exactOptional(),
            banners: z
              .object({
                'versionUpdate-6_0_0': z
                  .object({
                    id: z.string().exactOptional(),
                    priority: z.int().exactOptional(),
                    title: z.string().exactOptional(),
                    text: z.string().exactOptional(),
                    textArguments: z.array(z.string()).exactOptional(),
                    link: z.string().exactOptional(),
                    modifiers: z.array(z.object({})).exactOptional(),
                    read: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
                'versionUpdate-6_2_8': z
                  .object({
                    id: z.string().exactOptional(),
                    priority: z.int().exactOptional(),
                    title: z.string().exactOptional(),
                    text: z.string().exactOptional(),
                    textArguments: z.array(z.string()).exactOptional(),
                    link: z.string().exactOptional(),
                    modifiers: z.array(z.object({})).exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            statusDefault: z.string().exactOptional(),
            statusText: z.string().exactOptional(),
            operator: z.boolean().exactOptional(),
            livechatStatusSystemModified: z.boolean().exactOptional(),
            statusLivechat: z.string().exactOptional(),
            livechatCount: z.int().exactOptional(),
            livechat: z
              .object({ maxNumberSimultaneousChat: z.string().exactOptional() })
              .exactOptional(),
            bio: z.string().exactOptional(),
            nickname: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1UsersInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.info',
      tags: ['Users'],
      summary: "Get User's Info",
      description:
        "Retrieves information about a user, limited to the details the caller is allowed to view. Look up the user by `userId`, `username`, `importId`, `email`, or `sipExtension`. Provide exactly one of these parameters per request.\n\nThis endpoint doesn't support the `fields` parameter. Use `includeUserRooms` instead.\n\nWhen the Premium **User status hiding** feature is enabled and the requested user has hidden their status from the caller, the response shows the user as `offline` and omits `statusText`, `statusSource`, `statusExpiresAt`, `statusDefault`, and `statusConnection`. This restriction also applies to administrators. Users always see their own status.\n\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Renamed `freeSwitchExtension` to `sipExtension`. Added the `phones` field.       |\n|8.8.0             | Added status visibility filtering |\n|8.5.0             | Added `freeSwitchExtension` query parameter for user lookup |\n|8.4.0             | Added `email` query parameter for user lookup |\n|7.0.0             | Removed the `fields` query parameter       |\n|3.4.0             | Added `unread` property inside `rooms` object       |\n|0.70.0            | Added `rooms` property to response if the user request it and has the `view-other-user-channels` permission       |\n|0.49.0            | Updated to support `userId` or `username`       |\n|0.48.0            | Renamed to `users.info`       |\n|0.35.0            | Added       |",
    })
    .input(
      z.object({
        userId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        importId: z.string().exactOptional(),
        includeUserRooms: z.string().exactOptional(),
        email: z.string().exactOptional(),
        sipExtension: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        user: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            username: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            type: z.string().exactOptional(),
            status: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            roles: z.array(z.string()).exactOptional(),
            name: z.string().exactOptional(),
            requirePasswordChange: z.boolean().exactOptional(),
            lastLogin: z.string().exactOptional(),
            statusConnection: z.string().exactOptional(),
            utcOffset: z.int().exactOptional(),
            sipExtension: z
              .string()
              .meta({ description: "The user's SIP extension (formerly `freeSwitchExtension`)." })
              .exactOptional(),
            phones: z
              .array(
                z.object({
                  number: z.string().meta({ description: 'The phone number. Spaces are removed.' }),
                  label: z
                    .string()
                    .max(50)
                    .meta({ description: 'A label for the number, for example `Work`.' })
                    .exactOptional(),
                }),
              )
              .max(10)
              .meta({
                description:
                  "The user's phone numbers. Up to 10 numbers, each with an optional label. Phones are returned only when the caller can see the user's full profile, for example their own user.",
              })
              .exactOptional(),
            canViewAllInfo: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1UsersList: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.list',
      tags: ['Users'],
      summary: 'Get Users List',
      description:
        "Retrieves workspace users and the information the caller is allowed to view.\nFilter by `username`, `email`, or custom field values to locate a user and obtain their `userId` for the `users.info` endpoint.\n\nThe response only contains the default user fields. To read `customFields`, set `includeCustomFields` to `true`. Other fields, such as `utcOffset`, `nickname`, `bio`, and `statusText`, are not returned by this endpoint. Use the `users.info` endpoint instead.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller appear as `offline`, and their detailed status fields are omitted.\n\n**Permissions required**:\n- `view-d-room`: View direct messages.\n- `view-full-other-user-info`: View complete user details, such as account creation and last login. Also required to use the `customFields` and `includeCustomFields` parameters.\n- `view-outside-room`: View users outside the caller's rooms when `Apply_permission_view-outside-room` is enabled under **Settings** > **General** > **REST API**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `query` and `fields` parameters. Requests that include them return a `400` error. Added the `username`, `customFields`, and `includeCustomFields` query parameters.       |\n|8.8.0             | Added status visibility filtering |\n|8.4.0             | Added `email` query parameter for filtering |\n|0.49.0            | `Count` and `offset` query parameters supported.       |\n|0.35.0            | Added       |",
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        email: z.string().min(1).nullable().exactOptional(),
        username: z.string().min(1).nullable().exactOptional(),
        customFields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
        includeCustomFields: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              type: z.string().exactOptional(),
              status: z.string().exactOptional(),
              active: z.boolean().exactOptional(),
              roles: z.array(z.string()).exactOptional(),
              name: z.string().exactOptional(),
              lastLogin: z
                .string()
                .meta({ description: 'Returned only for users who have logged in.' })
                .exactOptional(),
              nameInsensitive: z.string().exactOptional(),
              avatarETag: z.string().exactOptional(),
              customFields: z
                .object({})
                .meta({
                  description:
                    'Returned only when `includeCustomFields` is `true` and the user has custom fields.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersSetAvatar: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.setAvatar',
      tags: ['Users'],
      summary: 'Set User Avatar',
      description:
        "Use this endpoint to change your or another user's avatar. You can change avatars only if the `AllowUserAvatarChange` setting under **Accounts** is enabled. To change another user's avatar, you need the permission: `edit-other-user-avatar`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0             | Added optional `service` multipart field (stored as `avatarOrigin`)       |\n|0.56.0            | Add support for `username` argument.       |\n|0.48.0            | Set other users avatars if the callee has permission.       |\n|0.46.0            | Added       |",
    })
    .input(
      z.object({
        avatarUrl: z
          .string()
          .meta({
            description: 'Enter the image URL you want to set as the user avatar.',
            examples: ['http://domain.tld/to/my/own/avatar.jpg'],
          }),
        userId: z
          .string()
          .meta({
            description:
              'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1UsersGetAvatar: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getAvatar',
      tags: ['Users'],
      summary: 'Get User Avatar',
      description:
        "View a user's avatar.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|0.50.0        | Added       |",
    })
    .input(z.object({ userId: z.string() })),
  postApiV1UsersResetAvatar: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.resetAvatar',
      tags: ['Users'],
      summary: 'Reset Avatar',
      description:
        "Reset a user's avatar to the default icon. By default, icons contain the user's initials.\nPermissions required, if the setting `AllowUserAvatarChange` is enabled: \n  * `edit-other-user-avatar`: Permission to change other user's avatar\n  * `manage-moderation-actions`: Permission to manage moderation actions, perform actions on reported users\n  \n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n  |0.55.0            | Added       |",
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The user ID. Alternatively, you can enter the `username` parameter.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1UsersSetStatus: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.setStatus',
      tags: ['Users'],
      summary: 'Set User Status',
      description:
        "* You can set the status for yourself or another user. The `AllowUserStatusMessageChange` setting must be enabled in the `Accounts` workspace settings.\n* To change another user's status, you must have the `edit-other-user-info` permission.\n* According to your workspace settings (under **Accounts**), you will only be able to set the invisible or `offline` status if the `Allow Invisible status option` setting is enabled.\n  \n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.1.0            | Unknown top-level body fields return `400`. Validation error messages changed. |\n  |8.6.0            | Added `expiresAt` request parameter for timed status expiration. |\n  |1.2.0            | Added       |",
    })
    .input(
      z.object({
        message: z
          .string()
          .meta({
            description:
              "The user's status message. At least one of the `message` or `status` parameters is required.",
            examples: ['My status update'],
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              "The user's status like `online`, `away`, `busy`, or `offline`. At least one of the `message` or `status` parameters is required.",
            examples: ['online'],
          })
          .exactOptional(),
        expiresAt: z
          .string()
          .meta({
            description:
              "Date as an ISO 8601 string. Sets an expiration time for the status. When this time passes, the presence engine restores the user's previous status. Must be a future date. Omit this parameter to keep the status until it is changed again.",
            examples: ['2026-06-22T18:00:00.000Z'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              "The user ID for which you want to set the status. You don't need to add this if you are setting the status for yourself. Alternatively, you can use the `username` parameter and enter the username for which you want to set the status.",
            examples: ['zXuq7SvPKYbzYmfpo'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1UsersGetStatus: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getStatus',
      tags: ['Users'],
      summary: 'Get Status',
      description:
        "Gets a user's status in your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.6.0            | Added `statusSource` and `statusExpiresAt` response fields. |\n|1.2.0            | Added       |",
    })
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(
      z.object({
        _id: z.string().meta({ description: 'The user ID.' }).exactOptional(),
        connectionStatus: z
          .string()
          .meta({
            description:
              "The connection status. Returned when requesting the authenticated user's own status.",
          })
          .exactOptional(),
        status: z.string().exactOptional(),
        statusSource: z
          .string()
          .meta({
            description:
              'The claim that set the current status. One of `internal`, `manual`, or `external`. Omitted when the user has no recorded status source.',
          })
          .exactOptional(),
        statusExpiresAt: z
          .string()
          .meta({
            description:
              'Date as an ISO 8601 string indicating when the current status expires. Omitted when the status has no expiration.',
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersSetActiveStatus: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.setActiveStatus',
      tags: ['Users'],
      summary: "Set User's Status Active",
      description:
        "Activate or deactivate a user in the workspace.\n\nAny one of the following permissions is required:\n* `edit-other-user-active-status`: Change another user's active status.\n* `manage-moderation-actions`: Manage moderation actions on reported users.\n\nWhen a user is deactivated (`activeStatus=false`), Rocket.Chat revokes all of the user's login tokens and OAuth access tokens, refresh tokens, and authorization codes. The user can no longer call the REST API with previously issued OAuth credentials.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.5.0            | Added OAuth access token, refresh token, and authorization code revocation on deactivation. |\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.75.0            | Added       |",
    })
    .input(
      z.object({
        activeStatus: z
          .boolean()
          .default(true)
          .meta({ description: 'The value of the active status.' }),
        userId: z
          .string()
          .meta({
            description: 'The user ID whose status value is to be changed.',
            examples: ['5HmCfpoB7jp2uibTC'],
          }),
        confirmRelinquish: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        user: z
          .object({ _id: z.string().exactOptional(), active: z.boolean().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersDeactivateIdle: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.deactivateIdle',
      tags: ['Users'],
      summary: 'Deactivate Idle Users',
      description:
        "Automatically deactivate idle users in your workspace based on the number of days and roles.\n\nFor every user that this endpoint deactivates, Rocket.Chat clears the user's login tokens and revokes their OAuth access tokens, refresh tokens, and authorization codes. Deactivated users can no longer call the REST API with previously issued OAuth credentials.\n\nPermission required: `edit-other-user-active-status`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.5.0            | Added login and OAuth token revocation for users deactivated by this endpoint. |\n|3.1.0            | Added       |",
    })
    .input(
      z.object({
        daysIdle: z
          .int()
          .meta({ description: 'The number of days that the user is idle.', examples: [2] }),
        role: z
          .string()
          .default('user')
          .meta({ description: 'The user role.', examples: ['admin'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ count: z.int().exactOptional(), success: z.boolean().exactOptional() })),
  getApiV1UsersGetPresence: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getPresence',
      tags: ['Users'],
      summary: "Get Specific User's Presence",
      description:
        "Get a user's presence in the workspace (offline, busy, active, or away).\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.49.0            | Updated to support `userId` or `username`       |\n|0.48.0            | Renamed to `users.getPresence`       |\n|0.35.0            | Added       |",
    })
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(
      z.object({ presence: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  getApiV1UsersPresence: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.presence',
      tags: ['Users'],
      summary: 'Get Users Presence',
      description:
        'Get presence of multiple workspace users. You can filter by date and user IDs.\n\nIf the `Presence_broadcast_disabled` setting is true, the endpoint returns an empty array. You can find this setting under **Manage** > **Workspace** > **Settings** > **Troubleshoot**.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller are omitted from the response. This applies to full results and requests filtered by `from` or `ids`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added status visibility filtering. |\n|8.6.0            | Added `statusSource` and `statusExpiresAt` to returned user objects. |\n|8.5.0            | Restored comma-separated `ids` query parameter support.       |\n|1.1.0            | Added       |',
    })
    .input(z.object({ from: z.string().exactOptional(), ids: z.string().exactOptional() }))
    .output(
      z.object({
        users: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              utcOffset: z.int().exactOptional(),
              statusText: z
                .string()
                .meta({ description: "The user's status message." })
                .exactOptional(),
              statusSource: z
                .string()
                .meta({
                  description:
                    "The claim that set the user's current status. One of `internal`, `manual`, or `external` (priority order: `internal` > `manual` > `external`). Omitted when the user has no recorded status source.",
                })
                .exactOptional(),
              statusExpiresAt: z
                .string()
                .meta({
                  description:
                    "Date as an ISO 8601 string indicating when the user's current status expires. Omitted when the status has no expiration.",
                })
                .exactOptional(),
              avatarETag: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        full: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.delete',
      tags: ['Users'],
      summary: 'Delete User',
      description:
        'Permanently deletes an existing user from your workspace. Permission required: `delete-user`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.35.0            | Added       |',
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The `userId` of the user. Alternatively, you can use the `username` property and value.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
        confirmRelinquish: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        deletedRooms: z
          .array(z.object({}))
          .meta({ description: 'The rooms deleted as part of the user deletion process.' })
          .exactOptional(),
      }),
    ),
  postApiV1UsersDeleteOwnAccount: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.deleteOwnAccount',
      tags: ['Users'],
      summary: 'Delete Own Account',
      description:
        'Deletes your own user account. Requires the `Allow Users to Delete Own Account` setting enabled. Access this setting from **Manage** > **Workspace** > **Settings** > **Accounts**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.7.0            | Added `confirmRelinquish` to the payload.       |\n|0.67.0            | Added       |',
    })
    .input(
      z.object({
        password: z
          .string()
          .meta({
            description: 'The password of user (encrypted in SHA256).',
            examples: ['8f0e2f76e22b43e2855189877e7dc1e1e7d98c226c95db247cd1d547928334a9'],
          }),
        confirmRelinquish: z
          .boolean()
          .default(false)
          .meta({ description: 'Deletes own account even if user is the last owner of a room.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1UsersCreateToken: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.createToken',
      tags: ['Users'],
      summary: 'Create Users Token',
      description:
        'As a workspace admin, you can create temporary authentication tokens for users. This is the same type of session authentication token a user gets via <a href="https://developer.rocket.chat/apidocs/login-with-username-and-password" target="_blank">login</a> and expires the same way.\n* To use this endpoint, you must set a secret with the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a> in your deployment configuration. This secret will be used to authorize all requests made to this endpoint.\n* For SaaS workspaces, <a href="https://desk.rocket.chat/portal/en/signin" target="_blank">contact</a> support to set this variable.\n* Permission required: `user-generate-access-token`. This permission is required only when you generate a token for another user; it is not required when you generate a token for your own account.\n* The maximum number of login tokens per user is 50. See this <a href=\'https://github.com/RocketChat/Rocket.Chat/pull/32216\' target=\'_blank\'>GitHub PR</a> for details.\n  \n### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n  |8.7.0             | Enforced the `user-generate-access-token` permission when generating a token for another user.|\n  |8.0.0             | Added `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a> to define a shared secret that will be used to authorize this endpoint.|\n  |2.1.0            | Added ENV VAR to be able to use this endpoint (process.env.CREATE_TOKENS_FOR_USERS).       |\n  |0.56.0            | Added       |',
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The ID of the user you want to generate a token for.',
            examples: ['BsNr28znDkG8aeo7W'],
          }),
        secret: z
          .string()
          .meta({
            description:
              'The secret defined in the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a>. Without the valid secret, you can\'t access this endpoint.',
            examples: ['pass123'],
          }),
      }),
    )
    .output(
      z.object({
        data: z
          .object({ userId: z.string().exactOptional(), authToken: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1UsersGetPreferences: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getPreferences',
      tags: ['Users'],
      summary: "Get User's Preferences",
      description: 'Gets all the preferences of the authenticated user in the workspace.',
    })
    .output(
      z.object({
        preferences: z
          .object({
            newRoomNotification: z.string().exactOptional(),
            newMessageNotification: z.string().exactOptional(),
            muteFocusedConversations: z.boolean().exactOptional(),
            useEmojis: z.boolean().exactOptional(),
            convertAsciiEmoji: z.boolean().exactOptional(),
            saveMobileBandwidth: z.boolean().exactOptional(),
            collapseMediaByDefault: z.boolean().exactOptional(),
            autoImageLoad: z.boolean().exactOptional(),
            emailNotificationMode: z.string().exactOptional(),
            roomsListExhibitionMode: z.string().exactOptional(),
            unreadAlert: z.boolean().exactOptional(),
            notificationsSoundVolume: z.int().exactOptional(),
            desktopNotifications: z.string().exactOptional(),
            mobileNotifications: z.string().exactOptional(),
            enableAutoAway: z.boolean().exactOptional(),
            highlights: z.array(z.object({})).exactOptional(),
            desktopNotificationDuration: z.int().exactOptional(),
            viewMode: z.int().exactOptional(),
            hideUsernames: z.boolean().exactOptional(),
            hideRoles: z.boolean().exactOptional(),
            hideAvatars: z.boolean().exactOptional(),
            hideFlexTab: z.boolean().exactOptional(),
            sendOnEnter: z.string().exactOptional(),
            roomCounterSidebar: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersSetPreferences: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.setPreferences',
      tags: ['Users'],
      summary: 'Set User Preferences',
      description:
        "Set preferences for your account. If you want to edit another user's preferences, you need the permission `edit-other-user-info`.\n\nUse `statusVisibilityDenied` to specify the usernames of people who cannot see your presence and status message. Send an empty array to clear the list. Status hiding takes effect only when the Premium **User status hiding** setting (`Accounts_StatusVisibility_Enabled`) is enabled. You can change only your own list; if `userId` identifies another user, this preference is ignored.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0            | Added the `sidebarCategories` preference. |\n|8.8.0            | Added the `statusVisibilityDenied` preference. |\n|8.6.0            | Added `utcOffset` property.       |\n|2.3.0            | Added `desktopNotificationRequireInteraction` property.       |",
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The user ID whose preferences you want to change. If an ID is not provided, the preferences will be set for the user who is sending the request.',
          })
          .exactOptional(),
        data: z
          .object({
            language: z
              .string()
              .meta({ description: 'The preferred language for the user.', examples: ['en'] })
              .exactOptional(),
            newRoomNotification: z
              .string()
              .default('door')
              .meta({
                description:
                  'Set the sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
                examples: ['chime'],
              })
              .exactOptional(),
            newMessageNotification: z
              .string()
              .default('chime')
              .meta({
                description:
                  'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
                examples: ['chime'],
              })
              .exactOptional(),
            muteFocusedConversations: z
              .boolean()
              .meta({
                description:
                  'When set to true, open and active rooms will not create notification sounds.',
              })
              .exactOptional(),
            clockMode: z
              .int()
              .meta({
                description:
                  'The valid display formats for the clock. You can enter the values 0, 1, or 2.\n* `0`: System default\n* `1`: 12-hour clock\n* `2`: 24-hour clock',
              })
              .exactOptional(),
            useEmojis: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to use emojis.',
              })
              .exactOptional(),
            convertAsciiEmoji: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to convert ASCII emojis.',
              })
              .exactOptional(),
            saveMobileBandwidth: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to save mobile bandwidth.',
              })
              .exactOptional(),
            collapseMediaByDefault: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to collapse media by default.',
              })
              .exactOptional(),
            autoImageLoad: z
              .boolean()
              .meta({
                description:
                  'A boolean value indicates whether the user has enabled the option to load images automatically.',
              })
              .exactOptional(),
            emailNotificationMode: z
              .string()
              .meta({
                description:
                  'The preferred mode for email notifications. The options are:\n  * `all`: Get desktop notifications for all messages.\n  * `mentions`: Get the notifications only for mentions.\n  * `nothing`: Get no desktop notifications.',
                examples: ['mentions'],
              })
              .exactOptional(),
            unreadAlert: z
              .boolean()
              .meta({
                description: 'A boolean value indicates whether the user has enabled the option.',
              })
              .exactOptional(),
            notificationsSoundVolume: z
              .int()
              .meta({ description: 'The sound volume for notifications.' })
              .exactOptional(),
            desktopNotifications: z
              .string()
              .meta({
                description:
                  'The type of desktop notifications.\n* `all`: Get desktop notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no desktop notifications.',
                examples: ['mentions'],
              })
              .exactOptional(),
            pushNotifications: z
              .string()
              .meta({
                description:
                  'The type of push notifications.\n* `all`: Get push notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no push notifications.',
                examples: ['mentions'],
              })
              .exactOptional(),
            enableAutoAway: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to update the status as away after a certain amount of idle time.',
              })
              .exactOptional(),
            highlights: z
              .array(z.string().meta({ examples: ['["deploy", "docker"]'] }))
              .meta({
                description:
                  'The message highlights section. You will be notified when someone mentions a word or phrase that you add here. Highlight words are not case-sensitive.',
              })
              .exactOptional(),
            messageViewMode: z
              .int()
              .meta({
                description:
                  'The preferred view mode for the messages i. The available options are:\n  * `0` - Normal\n  * `1` - Cozy\n  * `2` - Compact',
              })
              .exactOptional(),
            hideUsernames: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to hide usernames.',
              })
              .exactOptional(),
            hideRoles: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to hide roles.',
              })
              .exactOptional(),
            displayAvatars: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to display user avatars.',
              })
              .exactOptional(),
            hideFlexTab: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to automatically close the right sidebar in rooms when you click outside them.',
              })
              .exactOptional(),
            sendOnEnter: z
              .string()
              .meta({
                description:
                  'Set how you want the **Enter** key to behave when sending messages.\n\n* `normal` - Send messages with the **Enter** key.\n* `alternative` - Send messages with **Enter** + **Ctrl/Alt/Shift/Cmd**.\n* `desktop` - Send messages with **Enter** only on the desktop.',
              })
              .exactOptional(),
            idleTimeLimit: z
              .int()
              .meta({
                description:
                  'The time limit that is to be considered as idle time. After this time, the user status changes to `away`.',
                examples: [300],
              })
              .exactOptional(),
            sidebarShowFavorites: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show favorites on the sidebar.',
              })
              .exactOptional(),
            sidebarShowUnread: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show unread messages in the sidebar.',
              })
              .exactOptional(),
            statusVisibilityDenied: z
              .array(z.string())
              .meta({
                description:
                  'The usernames of users who cannot see your presence and status message. Send an empty array to clear the list.',
              })
              .exactOptional(),
            sidebarSortby: z
              .string()
              .meta({
                description:
                  'To sort the messages in the sidebar alphabetically or by activity. The values can be:\n  * `activity`\n  * `alphabetical`',
              })
              .exactOptional(),
            sidebarViewMode: z
              .string()
              .meta({
                description:
                  'The view mode of the sidebar. The values can be:\n  * `extended`\n  * `medium`\n  * `condensed`',
              })
              .exactOptional(),
            sidebarDisplayAvatar: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to display avatars in the sidebar.',
              })
              .exactOptional(),
            sidebarGroupByType: z
              .boolean()
              .meta({
                description:
                  'A boolean value that indicates whether the user has enabled the option to show the grouped values in the sidebar.',
              })
              .exactOptional(),
            sidebarCategories: z
              .array(
                z.strictObject({
                  _id: z
                    .string()
                    .meta({
                      description:
                        'The category ID. For system groups, this is the group key, for example `Favorites`, `Channels`, `Direct_Messages`, `Discussions`, or `Teams`.',
                    }),
                  name: z.string().min(1).max(30).meta({ description: 'The category name.' }),
                  default: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the entry is a system group rather than a custom category.',
                    })
                    .exactOptional(),
                  showUnreads: z
                    .boolean()
                    .meta({ description: 'Whether to show unread rooms in the category.' })
                    .exactOptional(),
                  keepUnreadsOnTop: z
                    .boolean()
                    .meta({
                      description: 'Whether to keep unread rooms at the top of the category.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'The full, ordered list of sidebar categories for the user. The array replaces the stored list, so include every category you want to keep. Each entry is either a system group (such as `Favorites` or `Channels`) marked with `default: true`, or a custom category created by the user.\n\nCustom category names are trimmed and must contain 1 to 30 characters, and `_id` values must be unique in the array. Otherwise, the request fails with `error-invalid-param`. Custom categories are available in Commercial, Government, and Defense plans.',
                examples: [
                  [
                    { _id: 'Favorites', name: 'Favorites', default: true },
                    {
                      _id: 'qT7bXk2mZ9wLpR4sD',
                      name: 'Project Apollo',
                      showUnreads: true,
                      keepUnreadsOnTop: false,
                    },
                    { _id: 'Channels', name: 'Channels', default: true },
                  ],
                ],
              })
              .exactOptional(),
            dontAskAgainList: z
              .array(
                z.object({ action: z.string().exactOptional(), label: z.string().exactOptional() }),
              )
              .meta({
                description:
                  'This field stores all the "warnings" a user opted not to be displayed again. An example where this works is when hiding a room.\n"dontAskAgainList\\":[{\\"action\\":\\"hideRoom\\",\\"label\\":\\"Hide\\"}]"',
              })
              .exactOptional(),
            notifyCalendarEvents: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this parameter.',
              })
              .exactOptional(),
            themeAppearence: z
              .string()
              .default('auto')
              .meta({
                description:
                  'Set your preferrred workspace theme. The options are:\r\n* `light`\r\n* `dark`\r\n* `auto`\r\n* `high-contrast`',
                examples: ['light'],
              })
              .exactOptional(),
            masterVolume: z
              .number()
              .meta({
                description: 'Control the volume for all sounds coming from your workspace.',
              })
              .exactOptional(),
            alsoSendThreadToChannel: z
              .string()
              .meta({
                description:
                  'When replying to a thread, select how your replies should be sent to the room:\r\n* `never`: Thread replies are not sent to the channel.\r\n* `always`: Thread replies are sent to the channel.\r\n* `default`: Defaults to the workspace settings set by the admin.',
              })
              .exactOptional(),
            desktopNotificationRequireInteraction: z
              .boolean()
              .meta({
                description:
                  'When set to true, notifications will remain in the notification panel until they are visited or closed.',
              })
              .exactOptional(),
            showThreadsInMainChannel: z
              .boolean()
              .meta({
                description:
                  "When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
              })
              .exactOptional(),
            fontSize: z
              .string()
              .meta({
                description:
                  'Set the font size. The options are:\r\n* `small`\r\n* `medium`\r\n* `large`',
              })
              .exactOptional(),
            receiveLoginDetectionEmail: z
              .boolean()
              .meta({
                description:
                  'Set this option to true to get an email notification whenever a login is made to your account.',
              })
              .exactOptional(),
            omnichannelTranscriptPDF: z
              .boolean()
              .meta({
                description:
                  'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
              })
              .exactOptional(),
            omnichannelTranscriptEmail: z
              .boolean()
              .meta({
                description:
                  'Set to true to always send the transcript to contacts at the end of conversations.',
              })
              .exactOptional(),
            omnichannelHideConversationAfterClosing: z
              .boolean()
              .meta({
                description:
                  'Set to true to redirect agents to the home page after closing a conversation.',
              })
              .exactOptional(),
            enableMobileRinging: z
              .boolean()
              .meta({
                description:
                  'If you are using the Rocket.Chat Voice feature, you can set this parameter to true for mobile call notifications.',
              })
              .exactOptional(),
            utcOffset: z
              .number()
              .meta({
                description:
                  "The user's UTC offset in hours. Used to localize times such as notification schedules.",
                examples: [-3],
              })
              .exactOptional(),
          })
          .meta({ description: 'The object with the following preference details.' }),
      }),
    )
    .output(
      z.object({
        user: z
          .object({
            _id: z.string().exactOptional(),
            settings: z
              .object({
                preferences: z
                  .object({
                    enableAutoAway: z.boolean().exactOptional(),
                    idleTimeLimit: z.int().exactOptional(),
                    desktopNotificationRequireInteraction: z.boolean().exactOptional(),
                    desktopNotifications: z.string().exactOptional(),
                    pushNotifications: z.string().exactOptional(),
                    unreadAlert: z.boolean().exactOptional(),
                    useEmojis: z.boolean().exactOptional(),
                    convertAsciiEmoji: z.boolean().exactOptional(),
                    autoImageLoad: z.boolean().exactOptional(),
                    saveMobileBandwidth: z.boolean().exactOptional(),
                    collapseMediaByDefault: z.boolean().exactOptional(),
                    hideUsernames: z.boolean().exactOptional(),
                    hideRoles: z.boolean().exactOptional(),
                    hideFlexTab: z.boolean().exactOptional(),
                    displayAvatars: z.boolean().exactOptional(),
                    sidebarGroupByType: z.boolean().exactOptional(),
                    sidebarCategories: z
                      .array(
                        z.object({
                          _id: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                          default: z.boolean().exactOptional(),
                          showUnreads: z.boolean().exactOptional(),
                          keepUnreadsOnTop: z.boolean().exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'The sidebar categories saved for the user, including system groups and custom categories, in display order.',
                      })
                      .exactOptional(),
                    sidebarViewMode: z.string().exactOptional(),
                    sidebarDisplayAvatar: z.boolean().exactOptional(),
                    sidebarShowUnread: z.boolean().exactOptional(),
                    sidebarSortby: z.string().exactOptional(),
                    statusVisibilityDenied: z
                      .array(z.string())
                      .meta({
                        description:
                          "The usernames of users who cannot see the authenticated user's presence and status message. Returned only to the authenticated user when the feature is enabled and the list is not empty.",
                      })
                      .exactOptional(),
                    showMessageInMainThread: z.boolean().exactOptional(),
                    sidebarShowFavorites: z.boolean().exactOptional(),
                    sendOnEnter: z.string().exactOptional(),
                    messageViewMode: z.int().exactOptional(),
                    emailNotificationMode: z.string().exactOptional(),
                    newRoomNotification: z.string().exactOptional(),
                    newMessageNotification: z.string().exactOptional(),
                    muteFocusedConversations: z.boolean().exactOptional(),
                    notificationsSoundVolume: z.int().exactOptional(),
                    enableMessageParserEarlyAdoption: z.boolean().exactOptional(),
                    mobileNotifications: z.string().exactOptional(),
                    desktopNotificationDuration: z.int().exactOptional(),
                    dontAskAgainList: z.array(z.object({})).exactOptional(),
                    highlights: z.array(z.object({})).exactOptional(),
                    language: z.string().exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersForgotPassword: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.forgotPassword',
      tags: ['Users'],
      summary: 'Forgot Password',
      description:
        'Send an email to reset your password. Ensure that you have completed the configuration of the email; otherwise, your users will not receive the mail normally. Access this from **Manage** > **Workspace** > **Settings** > **Email**.\n\nTo use this endpoint, the `PasswordReset` setting must be enabled in **Settings** > **Accounts** > **Registration** > **Password Reset**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.64.0            | Added       |',
    })
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description: 'The email to send password reset link.',
            examples: ['email@rocket.cat'],
          }),
      }),
    )
    .output(z.object({ status: z.string().exactOptional() })),
  getApiV1UsersGetUsernameSuggestion: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getUsernameSuggestion',
      tags: ['Users'],
      summary: 'Get Username Suggestion',
      description:
        'Get a username suggestion for the authenticated user.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.65.0            | Added       |',
    })
    .output(z.object({ result: z.string().exactOptional(), success: z.boolean().exactOptional() })),
  getApiV1UsersGetAvatarSuggestion: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getAvatarSuggestion',
      tags: ['Users'],
      summary: 'Get Avatar Suggestion',
      description:
        'Use this endpoint to get avatar suggestions for the user from their connected OAuth services. The response is empty if no suggestions are found.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0            | Removed Gravatar suggestions.       |',
    })
    .output(
      z.object({
        suggestions: z
          .object({
            google: z
              .object({
                service: z.string().exactOptional(),
                url: z.string().exactOptional(),
                blob: z.string().exactOptional(),
                contentType: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1UsersCheckUsernameAvailability: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.checkUsernameAvailability',
      tags: ['Users'],
      summary: 'Check Username Availability',
      description: 'Check if the username is available or used by another user',
    })
    .input(z.object({ username: z.string().meta({ examples: ['johnDoe'] }) }))
    .output(
      z.object({ result: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1UsersGeneratePersonalAccessToken: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.generatePersonalAccessToken',
      tags: ['Users'],
      summary: 'Generate Personal Access Token',
      description:
        'Permission required: `create-personal-access-tokens`. \n\n* This endpoint requires <a href="https://developer.rocket.chat/apidocs/introduction-to-two-factor-authentication" target="_blank">two-factor authentication</a>.\n\n* Note that the generated access tokens are irrecoverable, so storing them safely is essential. If a token is lost or forgotten, it can be regenerated or deleted.\n* When making calls to the API that mandate authentication, include the generated token in the `X-Auth-Token` header and your user ID in the `X-User-Id` header to authenticate the requests.\nVisit the <a href="https://docs.rocket.chat/docs/manage-personal-access-tokens" target="_blank"> Personal Access Token user guide</a> for more details.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.1.0            | Added `bypassTwoFactor` param       |\n|0.69.0            | Added       |',
    })
    .input(
      z.object({
        tokenName: z.string().meta({ description: 'The name of the token.' }),
        bypassTwoFactor: z
          .boolean()
          .default(false)
          .meta({ description: 'If 2FA requirement should be ignored when using this token.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ token: z.string().exactOptional(), success: z.boolean().exactOptional() })),
  postApiV1UsersRegeneratePersonalAccessToken: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.regeneratePersonalAccessToken',
      tags: ['Users'],
      summary: 'Regenerate Personal Access Token',
      description:
        'Permission required: `create-personal-access-tokens`.\nThis endpoint requires 2FA.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|0.69.0            | Added       |',
    })
    .input(z.object({ tokenName: z.string().meta({ description: 'The name of the token.' }) }))
    .output(z.object({ token: z.string().exactOptional(), success: z.boolean().exactOptional() })),
  getApiV1UsersGetPersonalAccessTokens: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getPersonalAccessTokens',
      tags: ['Users'],
      summary: 'Get Personal Access Tokens',
      description:
        'Permission required: `create-personal-access-tokens`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|0.69.0            | Added       |',
    })
    .output(
      z.object({
        tokens: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              lastTokenPart: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersRemovePersonalAccessToken: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.removePersonalAccessToken',
      tags: ['Users'],
      summary: 'Remove Personal Access Token',
      description:
        'This endpoint requires 2FA and the `create-personal-access-tokens` permission.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.69.0            | Added       |',
    })
    .input(z.object({ tokenName: z.string().meta({ description: 'The name of the token.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1UsersRequestDataDownload: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.requestDataDownload',
      tags: ['Users'],
      summary: 'Request Data Download',
      description:
        "Request download of your personal data using this endpoint. The <a href='https://docs.rocket.chat/v1/docs/user-data-download' target='_blank'>User Data Download</a> feature must be configured in the workspace by the admin. The exported file is available in the configured directory.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added as `users.requestDataDownload`       |",
    })
    .input(z.object({ fullExport: z.stringbool().default(false).exactOptional() }))
    .output(
      z.object({
        requested: z.boolean().exactOptional(),
        exportOperation: z
          .object({
            _id: z.string().exactOptional(),
            createdAt: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            roomList: z
              .array(
                z.object({
                  roomId: z.string().exactOptional(),
                  roomName: z.string().exactOptional(),
                  userId: z.string().nullable().exactOptional(),
                  exportedCount: z.int().exactOptional(),
                  status: z.string().exactOptional(),
                  targetFile: z.string().exactOptional(),
                  type: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            status: z.string().exactOptional(),
            exportPath: z.string().exactOptional(),
            assetsPath: z.string().exactOptional(),
            fileList: z.array(z.object({})).exactOptional(),
            generatedFile: z.string().exactOptional(),
            fullExport: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersLogoutOtherClients: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.logoutOtherClients',
      tags: ['Users'],
      summary: 'Logout Other Clients',
      description:
        'Logs out of user sessions in other clients while keeping the current session active. The response the current token and its expiration date. Requires the `LoginExpiration` settings enabled in **Accounts** > **Login Expiration in Days** which defines how long a login token remains valid before expiration.\n',
    })
    .output(
      z.object({
        token: z.string().exactOptional(),
        tokenExpires: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1UsersAutocomplete: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.autocomplete',
      tags: ['Users'],
      summary: 'Autocomplete User',
      description: 'List the users whose names match a given pattern.',
    })
    .input(z.object({ selector: z.object({}) }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              name: z.string().exactOptional(),
              nickname: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UsersRemoveOtherTokens: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.removeOtherTokens',
      tags: ['Users'],
      summary: 'Remove Other Tokens',
      description:
        "Remove user's login tokens. This endpoint is primarily used when a user changes their password and they need to log in to the workspace again on other devices.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.1.0            | Added       |",
    })
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1UsersResetE2EKey: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.resetE2EKey',
      tags: ['Users'],
      summary: 'Reset Users E2E Key',
      description:
        '<a href="https://docs.rocket.chat/docs/manage-your-account-settings#endtoend-encryption" target="_blank">Reset the E2E key</a> for your account or another user in the workspace.\n* To reset other users\' E2EE key, you need the `edit-other-user-e2ee` permission.\n* This endpoint requires 2FA, if 2FA is enabled and configured on your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.6.0            | Added       |',
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1UsersResetTOTP: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.resetTOTP',
      tags: ['Users'],
      summary: 'Reset Users TOTP',
      description:
        'Reset 2FA via TOTP for a user in the workspace. Make sure that the `Enable Two Factor Authentication` setting is enabled under **Manage** > **Workspace** > **Settings** > **Accounts** > **Two Factor Authentication**.\n* Permission required: `edit-other-user-totp`.\n* It requires two-factor authentication, if 2FA is enabled and configured in your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.6.0            | Added       |',
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1UsersListTeams: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.listTeams',
      tags: ['Users'],
      summary: "List User's Teams",
      description:
        'Get the list of teams that a specific user is a member of. The teams returned by the endpoint depend on your permissions. To view all teams, you need the `view-all-teams` permission.',
    })
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({
        teams: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              type: z.int().exactOptional(),
              createdAt: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              roomId: z.string().exactOptional(),
              isOwner: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ModerationReportUser: oc
    .route({
      method: 'POST',
      path: '/api/v1/moderation.reportUser',
      tags: ['Users'],
      summary: 'Report User',
      description:
        'Report a user for offensive messages in the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.4.0            | Added       |',
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description: 'The ID of the user to be reported.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        description: z
          .string()
          .meta({ description: 'The reason for reporting the user.', examples: ['test'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1UsersLogout: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.logout',
      tags: ['Users'],
      summary: 'Logout User',
      description:
        "Log out of your account. You can also log out of another user's session. You will need the `logout-other-user` permission.",
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description: 'Enter the user ID to be logged out.',
            examples: ['BsNr28znDkG8aeo7W'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1LdapSyncNow: oc
    .route({
      method: 'POST',
      path: '/api/v1/ldap.syncNow',
      tags: ['LDAP'],
      summary: 'LDAP Sync',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSyncs your <a href="https://docs.rocket.chat/use-rocket.chat/authentication/ldap" target="_blank">LDAP data</a> based on the <a href="https://docs.rocket.chat/use-rocket.chat/authentication/ldap/ldap-data-sync-settings" target="_blank">data sync configurations</a>. This endpoint requires 2FA.\n\nMake sure LDAP is enabled before using this endpoint.\n\nPermission required: `sync-auth-services-users`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Moved to premium plans. Added the `LDAP_Background_Sync_disabled` and `LDAP_Sync_failed` errors. |\n|5.2.0            | Include `syncAvatars`       |\n|4.0.0            | Added       |',
    })
    .output(
      z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1LdapTestConnection: oc
    .route({
      method: 'POST',
      path: '/api/v1/ldap.testConnection',
      tags: ['LDAP'],
      summary: 'Test LDAP Connection',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest if Rocket.Chat can connect to the specified LDAP server using the port and host provided in the Rocket.Chat settings.\nMake sure LDAP is enabled before using this endpoint.\n\nPermission required: `test-admin-options`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moved to premium plans. |\n| 9.0.0   | Added the `LDAP_Bind_failed` and `LDAP_Connection_failed_reason` errors. Removed the `Connection_failed` error. |',
    })
    .output(
      z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1LdapTestSearch: oc
    .route({
      method: 'POST',
      path: '/api/v1/ldap.testSearch',
      tags: ['LDAP'],
      summary: 'Test LDAP User Search',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest if a given username can be found in the LDAP server using the authentication and filter <a href=\'https://docs.rocket.chat/docs/configure-ldap-connection\' target=\'_blank\'>settings</a> provided to Rocket.Chat.\nMake sure LDAP is enabled in **Settings** > **LDAP** > **Enable** before using this endpoint.\n\nPermission required: `test-admin-options`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moved to premium plans. Requires a license with the `ldap-enterprise` module. |\n| 9.0.0   | Added the `LDAP_Bind_failed`, `LDAP_User_not_found`, and `LDAP_Multiple_users_found` errors. |',
    })
    .input(
      z.object({
        username: z
          .string()
          .meta({ description: 'The username that you want to search.', examples: ['bob'] }),
      }),
    )
    .output(
      z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  getApiV1AvatarSubject: oc
    .route({
      method: 'GET',
      path: '/api/v1/avatar/{subject}',
      tags: ['Users'],
      summary: 'Get Avatars',
      description:
        "Note:\n  * This is a RESTful endpoint that sits separately from the REST API in the server codebase and behaves slightly differently.\n  * The `rc_uid` and `rc_token` can alternately be provided as cookies (already present in the web interface), but not as auth headers.\n  * When requesting the avatar of a user, if they have a custom avatar set, this will override the user's choices of format or size.\n  * If no uploaded avatar exists for a user, a default one will be generated for them based on the initial of their username in a randomly colored square.\n  * If `UI_Use_Name_Avatar` is set and the user has a real name set, the generated avatar will be based on their actual name instead of the username.\n  * If no format is requested, or the format requested isn't supported, the format returned will be SVG.",
    })
    .input(
      z.object({
        subject: z.string(),
        format: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rc_uid: z.string().exactOptional(),
        rc_token: z.string().exactOptional(),
      }),
    ),
  postApiV1UsersSendWelcomeEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.sendWelcomeEmail',
      tags: ['Users'],
      summary: 'Send Welcome Email to User',
      description:
        "Ensure that you have configured the <a href='https://docs.rocket.chat/docs/email' target='_blank'>email settings</a> in your workspace to send emails. \n\nPermission required: `send-mail`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|6.8.0         | Added       |",
    })
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description: "The user's email address to which you want to send the welcome email.",
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1SendInvitationEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/sendInvitationEmail',
      tags: ['Users'],
      summary: 'Send Invitation Email',
      description: 'Send workspace invitation emails using this endpoint.',
    })
    .input(
      z.object({
        emails: z
          .array(z.string().meta({ examples: ['example@example.com'] }))
          .meta({
            description: 'Enter the list of emails to which you want to send the invitation.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1UsersSendConfirmationEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.sendConfirmationEmail',
      tags: ['Users'],
      summary: 'Send Email Verification',
      description:
        "Send an email to verify a user's email address. The user receives the email and they must click the confirmation button to confirm their email address. Rate limit applies: One request can be sent every 60000ms. This endpoint does not require authentication. An unverified user can call it from the login screen to resend their own verification email.\n\n### Changelog\n | Version    | Description                            |\n | ---------- | -------------------------------------- |\n | 8.6.0 | Authentication is no longer required.  |",
    })
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description: 'Enter the email address that needs to be verified.',
            examples: ['example@example.com'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1UsersVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.verifyEmail',
      tags: ['Users'],
      summary: 'Verify User Email',
      description:
        "Verifies a user's email address using the token embedded in the verification sent to their email.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `anonymous` role swap on verification.       |\n|8.7.0            | Added       |",
    })
    .input(
      z.object({
        token: z
          .string()
          .meta({
            description: 'The email verification token the user received by email.',
            examples: ['hf5Wf4Kj9R3mR7cQ2xkPd'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1UsersListByStatus: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.listByStatus',
      tags: ['Users'],
      summary: 'List Users by Status',
      description:
        "Returns users filtered by activation status, whether they have logged in, user type, role, search term, or inactive reason.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller remain in the response but appear as `offline`, and their detailed status fields are omitted.\n\n**Permissions required**:\n- `view-d-room`: View direct messages.\n- `view-outside-room`: View users outside the caller's rooms when `Apply_permission_view-outside-room` is enabled under **Settings** > **General** > **REST API**.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added status visibility filtering. |\n|6.8.0            | Added       |",
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['active'] })
          .exactOptional(),
        hasLoggedIn: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        'roles[]': z
          .string()
          .meta({ examples: ['bot'] })
          .exactOptional(),
        searchTerm: z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'inactiveReason[]': z
          .string()
          .meta({ examples: ['deactivated'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              type: z.string().exactOptional(),
              roles: z.array(z.string()).exactOptional(),
              status: z.string().exactOptional(),
              active: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              lastLogin: z.string().exactOptional(),
              avatarETag: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1SamlParseMetadata: oc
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
      z.strictObject({
        url: z
          .string()
          .min(1)
          .meta({
            description: 'The URL of the SAML IdP metadata document.',
            examples: ['https://idp.example.com/metadata'],
          }),
      }),
    )
    .output(
      z.strictObject({
        entryPoint: z
          .string()
          .meta({ description: 'The IdP URL where Rocket.Chat sends SAML sign-in requests.' })
          .exactOptional(),
        idpSLORedirectURL: z
          .string()
          .meta({ description: 'The IdP URL where Rocket.Chat sends SAML sign-out requests.' })
          .exactOptional(),
        cert: z
          .string()
          .meta({ description: 'The IdP signing certificate in PEM format.' })
          .exactOptional(),
        identifierFormat: z
          .string()
          .meta({
            description:
              'The first SAML NameID format found in the metadata. The SAML settings page applies this value when the Enterprise-only Identifier Format setting is available.',
          })
          .exactOptional(),
        warnings: z
          .array(z.string())
          .meta({
            description: 'Warnings about missing or multiple usable values in the metadata.',
          }),
        success: z.literal(true),
      }),
    ),
}
