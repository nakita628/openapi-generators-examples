import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(v.object({ updatedSince: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          update: v.array(
            v.partial(
              v.object({ _id: v.string(), _updatedAt: v.string(), roles: v.array(v.string()) }),
            ),
          ),
          remove: v.array(v.object({})),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        permissions: v.pipe(
          v.array(
            v.partial(
              v.object({
                _id: v.pipe(
                  v.string(),
                  v.description('Enter the permission ID.'),
                  v.metadata({ examples: ['access-permissions'] }),
                ),
                roles: v.array(
                  v.pipe(
                    v.string(),
                    v.description(
                      "For default Rocket.Chat roles, you can enter the role names such as `admin`, `user`, `owner`, etc. If you are updating the permissions for a custom role, enter the custom role ID instead of the role name. Use the <a href='https://developer.rocket.chat/apidocs/get-roles' target='_blank'>Get Roles</a> endpoint to get the list of roles with IDs in your workspace.",
                    ),
                    v.metadata({ examples: ['admin'] }),
                  ),
                ),
              }),
            ),
          ),
          v.description('The array of roles to overwrite.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          permissions: v.array(
            v.partial(v.object({ _id: v.string(), roles: v.array(v.string()) })),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        permissionId: v.pipe(
          v.string(),
          v.description('The permission ID.'),
          v.metadata({ examples: ['create-team-channel'] }),
        ),
        role: v.pipe(
          v.string(),
          v.description(
            'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
          ),
          v.metadata({ examples: ['user'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        permissionId: v.pipe(
          v.string(),
          v.description('The permission ID.'),
          v.metadata({ examples: ['create-team-channel'] }),
        ),
        role: v.pipe(
          v.string(),
          v.description(
            'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as `admin` or `user`. For custom roles, enter the role ID.',
          ),
          v.metadata({ examples: ['user'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description("Enter the new role's name."),
          v.metadata({ examples: ['newRole'] }),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The new role's scope. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.",
            ),
            v.metadata({ examples: ['Subscriptions'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Enter a description for the new role.'),
            v.metadata({ examples: ['Role description'] }),
          ),
        ),
        mandatory2fa: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          role: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              scope: v.string(),
              description: v.string(),
              protected: v.boolean(),
              mandatory2fa: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roleId: v.pipe(
          v.string(),
          v.description('The role ID that you want to update.'),
          v.metadata({ examples: ['646c431fa8c3a3ba32d0e1c4'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The updated name of the role.'),
          v.metadata({ examples: ['newRole'] }),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The updated  scope of the role. The scope can either be Users (user level) or Subscriptions (room level). The default value is `Users`.',
            ),
            v.metadata({ examples: ['Subscriptions'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Updated description for the role.'),
            v.metadata({ examples: ['Role description'] }),
          ),
        ),
        mandatory2fa: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the role should have a mandatory 2FA. The default value is `false`. If set to true, users assigned to this role are prompted to enter a 2FA code for certain activities.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          role: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              scope: v.string(),
              description: v.string(),
              protected: v.boolean(),
              mandatory2fa: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.pipe(
        v.looseObject({
          roleId: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of an existing role.'),
              v.metadata({ examples: ['6579adcf2dd9f9d9514f6'] }),
            ),
          ),
          username: v.pipe(
            v.string(),
            v.description('The user name.'),
            v.metadata({ examples: ['test.fun'] }),
          ),
          roomId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The ID of the room where the user should be assigned a role, if it is a room role.',
              ),
              v.metadata({ examples: ['4adb09baa5ad42'] }),
            ),
          ),
        }),
        v.check((input) => ['roleName'].every((key) => key in input)),
      ),
    )
    .output(
      v.partial(
        v.object({
          role: v.partial(
            v.object({
              _id: v.string(),
              scope: v.string(),
              description: v.string(),
              mandatory2fa: v.boolean(),
              name: v.string(),
              protected: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        role: v.pipe(v.string(), v.metadata({ examples: ['653ec9873c7460e18e6f'] })),
        roomId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                type: v.string(),
                status: v.string(),
                active: v.boolean(),
                name: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.partial(
        v.object({
          roles: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                description: v.string(),
                mandatory2fa: v.boolean(),
                protected: v.boolean(),
                scope: v.string(),
                name: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(
      v.object({
        updatedSince: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          roles: v.partial(
            v.object({
              update: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      _id: v.pipe(
                        v.string(),
                        v.description(
                          'The role ID. For default roles, this is the same as the role name. For custom roles, this is a generated ID.',
                        ),
                      ),
                      name: v.pipe(v.string(), v.description('The role name.')),
                      scope: v.pipe(
                        v.picklist(['Users', 'Subscriptions']),
                        v.description(
                          'Whether the role applies to the whole workspace (`Users`) or to rooms (`Subscriptions`).',
                        ),
                      ),
                      description: v.pipe(
                        v.string(),
                        v.description('The role description. Can be an empty string.'),
                      ),
                      mandatory2fa: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether users with this role must use two-factor authentication. This field is optional and can be missing from older roles.',
                        ),
                      ),
                      protected: v.pipe(
                        v.boolean(),
                        v.description(
                          "Whether the role is a protected default role that can't be deleted.",
                        ),
                      ),
                      _updatedAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The date the role was last updated.'),
                      ),
                    }),
                  ),
                ),
                v.description('Roles created or updated at or after the `updatedSince` date.'),
              ),
              remove: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      _id: v.pipe(v.string(), v.description('The role ID.')),
                      name: v.pipe(v.string(), v.description('The role name.')),
                      scope: v.picklist(['Users', 'Subscriptions']),
                      description: v.string(),
                      mandatory2fa: v.boolean(),
                      protected: v.boolean(),
                      __collection__: v.pipe(
                        v.string(),
                        v.description('The collection the role was deleted from. Always `roles`.'),
                      ),
                      _deletedAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The date the role was deleted.'),
                      ),
                      _updatedAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The date the role was last updated before it was deleted.'),
                      ),
                    }),
                  ),
                ),
                v.description('Roles deleted after the `updatedSince` date.'),
              ),
            }),
          ),
          success: v.literal(true),
        }),
      ),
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
      v.object({
        roleId: v.pipe(
          v.string(),
          v.description('The ID of an existing role.'),
          v.metadata({ examples: ['6579adcf2dd9f9d9514f6'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1RolesRemoveUserFromRole: oc
    .route({
      method: 'POST',
      path: '/api/v1/roles.removeUserFromRole',
      tags: ['Roles'],
      summary: 'Remove Role from User',
      description: 'Remove a role from a user. Permission required: `access-permissions`',
    })
    .input(
      v.object({
        roleId: v.pipe(
          v.string(),
          v.description('The ID of an existing role.'),
          v.metadata({ examples: ['6579adcf2dd9f9d9514f6'] }),
        ),
        username: v.pipe(
          v.string(),
          v.description('The username for which you want to remove the role.'),
          v.metadata({ examples: ['user08'] }),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally, you can also provide the role scope. The options are `Users` and `Subscriptions`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({ _id: v.string(), username: v.string(), roles: v.array(v.string()) }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The display name of the user.'),
          v.metadata({ examples: ['Test User'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email address for the user.'),
          v.metadata({ examples: ['email@user.tld1'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('The password for the user.'),
          v.metadata({ examples: ['anypassyouwant'] }),
        ),
        username: v.pipe(
          v.string(),
          v.description('The username for the user.'),
          v.metadata({ examples: ['uniqueusername1'] }),
        ),
        active: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Set the users' active status.  If the user is deactivated, they can not login. By default, the user is active.",
          ),
          v.metadata({ examples: [true] }),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description('The nickname for the user. '),
            v.metadata({ examples: ['testusername'] }),
          ),
        ),
        bio: v.optional(
          v.pipe(
            v.string(),
            v.description('The bio for the user.'),
            v.metadata({ examples: ['All about the user'] }),
          ),
        ),
        joinDefaultChannels: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Select whether users should automatically join default channels once they are created. By default, it is set to `true`.',
          ),
          v.metadata({ examples: [true] }),
        ),
        statusText: v.optional(
          v.pipe(
            v.string(),
            v.description('The status text of the user.'),
            v.metadata({ examples: ['On a vacation'] }),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['bot'] }))),
            v.description(
              'The roles to be assigned to this user. If it is not specified, the `user` role is assigned by default.\n**Note:**\n* For default roles, the role name and ID are the same. For custom roles, the name and ID are different. \n* If you are setting a custom role for a user, make sure to enter the custom role ID, and not the role name.\nRefer to [Roles](https://docs.rocket.chat/use-rocket.chat/workspace-administration/permissions#roles) for more information.',
            ),
          ),
        ),
        requirePasswordChange: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Should the user be required to change their password when they login? It is set to `false` by default',
          ),
          v.metadata({ examples: [false] }),
        ),
        setRandomPassword: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Should the user be assigned a random password once they are created? It is set to `false` by defualt.',
          ),
          v.metadata({ examples: [false] }),
        ),
        sendWelcomeEmail: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Should the user get a welcome email? It is set to `true` by default.'),
          v.metadata({ examples: [false] }),
        ),
        sipExtension: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's SIP extension (formerly `freeSwitchExtension`)."),
          ),
        ),
        phones: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  number: v.pipe(
                    v.string(),
                    v.description('The phone number. Spaces are removed.'),
                  ),
                  label: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(50)),
                      v.description('A label for the number, for example `Work`.'),
                    ),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description(
              "The user's phone numbers. Up to 10 numbers, each with an optional label.",
            ),
          ),
        ),
        verified: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Should the user's email address be verified when created? It is set to `false` by default.",
          ),
          v.metadata({ examples: [false] }),
        ),
        customFields: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'A valid JSON object of key-value pairs consisting of additional fields to be\nadded during user registration. By default, the value is `undefined`.\nTo save custom fields, you must first define them in the [workspace admin settings](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
            ),
            v.metadata({ examples: [{ clearance: 'High', team: 'Queen' }] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(
            v.object({
              _id: v.string(),
              createdAt: v.string(),
              username: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
              type: v.string(),
              roles: v.array(v.string()),
              status: v.string(),
              active: v.boolean(),
              _updatedAt: v.string(),
              bio: v.string(),
              name: v.string(),
              nickname: v.string(),
              requirePasswordChange: v.boolean(),
              settings: v.object({}),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        username: v.pipe(
          v.string(),
          v.description('The username for the user.'),
          v.metadata({ examples: ['rogersmith'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email for the user.'),
          v.metadata({ examples: ['roger@example.com'] }),
        ),
        pass: v.pipe(
          v.string(),
          v.description('The password for the user.'),
          v.metadata({ examples: ['passw0rd'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the user. \nThe value can be an empty string if `Require Name For Signup` is disabled in [account registration](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts#registration).',
          ),
          v.metadata({ examples: ['Roger Smith'] }),
        ),
        secretURL: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'You may have been provided with a secret URL. It includes a string appended to the registration URL. For example, `https://workspacedomain.com/register/my-secret-code`. For this parameter, enter the additional string at the end of the URL.',
            ),
            v.metadata({ examples: ['Jjwjg6gouWLXhMGKW'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(
            v.object({
              _id: v.string(),
              type: v.string(),
              status: v.string(),
              active: v.boolean(),
              name: v.string(),
              utcOffset: v.pipe(v.number(), v.integer()),
              username: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The user ID to update. This value must not be empty.'),
          v.metadata({ examples: ['PMGoujw82oETsaw9828rQh2oXM'] }),
        ),
        data: v.pipe(
          v.object({
            name: v.optional(
              v.pipe(
                v.string(),
                v.description('The name of the user.'),
                v.metadata({ examples: ['Agent 2 Updated'] }),
              ),
            ),
            email: v.optional(
              v.pipe(
                v.string(),
                v.description('The email ID of the user.'),
                v.metadata({ examples: ['agent2@agent.com'] }),
              ),
            ),
            password: v.optional(
              v.pipe(
                v.string(),
                v.description('The password for the user.'),
                v.metadata({ examples: ['passw0rd'] }),
              ),
            ),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description('The username for the user.'),
                v.metadata({ examples: ['example'] }),
              ),
            ),
            active: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'Whether the user is active, which determines if they can log in. Setting this to `false` deactivates the user. If the user is the last owner of any room, or the only member of a private room, the request fails with `user-last-owner` unless `confirmRelinquish` is also `true`. See `confirmRelinquish`.',
              ),
            ),
            roles: v.optional(
              v.pipe(v.array(v.string()), v.description('The roles the user has been assigned.')),
            ),
            requirePasswordChange: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Whether the user should be required to change their password when they login.',
              ),
            ),
            sendWelcomeEmail: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Whether the user should get a welcome email.'),
            ),
            sipExtension: v.optional(
              v.pipe(
                v.string(),
                v.description("The user's SIP extension (formerly `freeSwitchExtension`)."),
              ),
            ),
            phones: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      number: v.pipe(
                        v.string(),
                        v.description('The phone number. Spaces are removed.'),
                      ),
                      label: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.description('A label for the number, for example `Work`.'),
                        ),
                      ),
                    }),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  "The user's phone numbers. Up to 10 numbers, each with an optional label.",
                ),
              ),
            ),
            verified: v.pipe(
              v.optional(v.boolean(), true),
              v.description("Whether the user's email address should be verified."),
            ),
            customFields: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  'Any custom fields the user should have on their account.\nTo save custom fields, you must first define the custom fields in the admin panel (Manage > Workspace > Settings > Accounts > Registration > Custom Fields). For details on how to configure this field, see [Custom Fields](https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/accounts/custom-fields).\nFor information on how to view the custom fields, see the [Get Users List](https://developer.rocket.chat/reference/api/rest-api/endpoints/user-management/users-endpoints/get-users-list) endpoint.',
                ),
                v.metadata({ examples: [{ clearance: 'High', team: 'Queen' }] }),
              ),
            ),
          }),
          v.description(
            'The object that includes the user information to update with the following parameters. Note: If you provide an empty object, the user details are returned.',
          ),
        ),
        confirmRelinquish: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Top-level body parameter (not inside `data`). Only used when `data.active` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room.\nIf the room has other active members, the member who joined earliest becomes the new owner. If the user is the only member of a private room, or no other active member can take ownership, that room is deleted, together with every discussion that belongs to it. Public channels are not deleted.\nIf omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner` and the user's active status is not changed.",
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(
            v.object({
              _id: v.string(),
              createdAt: v.string(),
              username: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
              type: v.string(),
              roles: v.array(v.string()),
              status: v.string(),
              active: v.boolean(),
              inactiveReason: v.string(),
              name: v.string(),
              _updatedAt: v.string(),
              __rooms: v.array(v.string()),
              requirePasswordChange: v.boolean(),
              settings: v.partial(v.object({})),
              statusText: v.string(),
              livechatStatusSystemModified: v.boolean(),
              statusLivechat: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        data: v.pipe(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('Email ID of the user.'),
                v.metadata({ examples: ['example@example.com'] }),
              ),
              newPassword: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(256)),
                v.description('The new password of the user. Up to 256 characters.'),
                v.metadata({ examples: ['passw0rd'] }),
              ),
              currentPassword: v.pipe(
                v.string(),
                v.description('The password for the user encrypted in SHA256.'),
                v.metadata({
                  examples: ['5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5'],
                }),
              ),
              nickname: v.pipe(
                v.string(),
                v.description('The nickname of the user.'),
                v.metadata({ examples: ['cake'] }),
              ),
              bio: v.pipe(
                v.string(),
                v.description('The bio of the user.'),
                v.metadata({ examples: ['Engineer'] }),
              ),
              username: v.pipe(
                v.string(),
                v.description('The username of the user.'),
                v.metadata({ examples: ['example'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the user.'),
                v.metadata({ examples: ['Example User'] }),
              ),
              statusType: v.pipe(
                v.string(),
                v.description(
                  'The status type of the user. It can be `online`, `busy`, `away`, or `offline`.',
                ),
                v.metadata({ examples: ['offline'] }),
              ),
              statusText: v.pipe(
                v.string(),
                v.description('The status text of the user.'),
                v.metadata({ examples: ['On a vacation'] }),
              ),
              phones: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      number: v.pipe(
                        v.string(),
                        v.description('The phone number. Spaces are removed.'),
                      ),
                      label: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.description('A label for the number, for example `Work`.'),
                        ),
                      ),
                    }),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  "The user's phone numbers. Up to 10 numbers, each with an optional label.",
                ),
              ),
            }),
          ),
          v.description(
            'An object of user data to be updated with the following parameters. If you enter an empty string, the user details are returned.',
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Any custom fields the user should have on their account. You must define the custom fields in the workspace settings.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(
            v.object({
              _id: v.string(),
              createdAt: v.string(),
              services: v.partial(
                v.object({
                  password: v.partial(v.object({ bcrypt: v.string() })),
                  email2fa: v.partial(v.object({ enabled: v.boolean(), changedAt: v.string() })),
                  resume: v.partial(
                    v.object({
                      loginTokens: v.array(
                        v.partial(
                          v.object({
                            when: v.string(),
                            hashedToken: v.string(),
                            twoFactorAuthorizedHash: v.string(),
                            twoFactorAuthorizedUntil: v.string(),
                          }),
                        ),
                      ),
                    }),
                  ),
                  email: v.partial(
                    v.object({
                      verificationTokens: v.array(
                        v.partial(
                          v.object({ token: v.string(), address: v.string(), when: v.string() }),
                        ),
                      ),
                    }),
                  ),
                  totp: v.partial(v.object({ enabled: v.boolean() })),
                  passwordHistory: v.array(v.string()),
                }),
              ),
              username: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
              type: v.string(),
              status: v.string(),
              active: v.boolean(),
              _updatedAt: v.string(),
              __rooms: v.array(v.string()),
              roles: v.array(v.string()),
              name: v.string(),
              settings: v.partial(
                v.object({
                  preferences: v.partial(v.object({ themeAppearence: v.string() })),
                  profile: v.partial(v.object({})),
                }),
              ),
              lastLogin: v.string(),
              statusConnection: v.string(),
              utcOffset: v.pipe(v.number(), v.integer()),
              banners: v.partial(
                v.object({
                  'versionUpdate-6_0_0': v.partial(
                    v.object({
                      id: v.string(),
                      priority: v.pipe(v.number(), v.integer()),
                      title: v.string(),
                      text: v.string(),
                      textArguments: v.array(v.string()),
                      link: v.string(),
                      modifiers: v.array(v.partial(v.object({}))),
                      read: v.boolean(),
                    }),
                  ),
                  'versionUpdate-6_2_8': v.partial(
                    v.object({
                      id: v.string(),
                      priority: v.pipe(v.number(), v.integer()),
                      title: v.string(),
                      text: v.string(),
                      textArguments: v.array(v.string()),
                      link: v.string(),
                      modifiers: v.array(v.partial(v.object({}))),
                    }),
                  ),
                }),
              ),
              statusDefault: v.string(),
              statusText: v.string(),
              operator: v.boolean(),
              livechatStatusSystemModified: v.boolean(),
              statusLivechat: v.string(),
              livechatCount: v.pipe(v.number(), v.integer()),
              livechat: v.partial(v.object({ maxNumberSimultaneousChat: v.string() })),
              bio: v.string(),
              nickname: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        userId: v.optional(v.string()),
        username: v.optional(v.string()),
        importId: v.optional(v.string()),
        includeUserRooms: v.optional(v.string()),
        email: v.optional(v.string()),
        sipExtension: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(
            v.object({
              _id: v.string(),
              createdAt: v.string(),
              username: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
              type: v.string(),
              status: v.string(),
              active: v.boolean(),
              roles: v.array(v.string()),
              name: v.string(),
              requirePasswordChange: v.boolean(),
              lastLogin: v.string(),
              statusConnection: v.string(),
              utcOffset: v.pipe(v.number(), v.integer()),
              sipExtension: v.pipe(
                v.string(),
                v.description("The user's SIP extension (formerly `freeSwitchExtension`)."),
              ),
              phones: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      number: v.pipe(
                        v.string(),
                        v.description('The phone number. Spaces are removed.'),
                      ),
                      label: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.description('A label for the number, for example `Work`.'),
                        ),
                      ),
                    }),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  "The user's phone numbers. Up to 10 numbers, each with an optional label. Phones are returned only when the caller can see the user's full profile, for example their own user.",
                ),
              ),
              canViewAllInfo: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.string()),
        email: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        username: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        customFields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
        includeCustomFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                emails: v.array(
                  v.partial(v.object({ address: v.string(), verified: v.boolean() })),
                ),
                type: v.string(),
                status: v.string(),
                active: v.boolean(),
                roles: v.array(v.string()),
                name: v.string(),
                lastLogin: v.pipe(
                  v.string(),
                  v.description('Returned only for users who have logged in.'),
                ),
                nameInsensitive: v.string(),
                avatarETag: v.string(),
                customFields: v.pipe(
                  v.object({}),
                  v.description(
                    'Returned only when `includeCustomFields` is `true` and the user has custom fields.',
                  ),
                ),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        avatarUrl: v.pipe(
          v.string(),
          v.description('Enter the image URL you want to set as the user avatar.'),
          v.metadata({ examples: ['http://domain.tld/to/my/own/avatar.jpg'] }),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID or username of the user. If not provided, the avatar of the user who is sending the request is updated. Alternatively, you can enter the `username` parameter.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1UsersGetAvatar: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getAvatar',
      tags: ['Users'],
      summary: 'Get User Avatar',
      description:
        "View a user's avatar.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|0.50.0        | Added       |",
    })
    .input(v.object({ userId: v.string() })),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The user ID. Alternatively, you can enter the `username` parameter.'),
          v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.description(
              "The user's status message. At least one of the `message` or `status` parameters is required.",
            ),
            v.metadata({ examples: ['My status update'] }),
          ),
          status: v.pipe(
            v.string(),
            v.description(
              "The user's status like `online`, `away`, `busy`, or `offline`. At least one of the `message` or `status` parameters is required.",
            ),
            v.metadata({ examples: ['online'] }),
          ),
          expiresAt: v.pipe(
            v.string(),
            v.description(
              "Date as an ISO 8601 string. Sets an expiration time for the status. When this time passes, the presence engine restores the user's previous status. Must be a future date. Omit this parameter to keep the status until it is changed again.",
            ),
            v.metadata({ examples: ['2026-06-22T18:00:00.000Z'] }),
          ),
          userId: v.pipe(
            v.string(),
            v.description(
              "The user ID for which you want to set the status. You don't need to add this if you are setting the status for yourself. Alternatively, you can use the `username` parameter and enter the username for which you want to set the status.",
            ),
            v.metadata({ examples: ['zXuq7SvPKYbzYmfpo'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1UsersGetStatus: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getStatus',
      tags: ['Users'],
      summary: 'Get Status',
      description:
        "Gets a user's status in your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.6.0            | Added `statusSource` and `statusExpiresAt` response fields. |\n|1.2.0            | Added       |",
    })
    .input(v.object({ userId: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          _id: v.pipe(v.string(), v.description('The user ID.')),
          connectionStatus: v.pipe(
            v.string(),
            v.description(
              "The connection status. Returned when requesting the authenticated user's own status.",
            ),
          ),
          status: v.string(),
          statusSource: v.pipe(
            v.string(),
            v.description(
              'The claim that set the current status. One of `internal`, `manual`, or `external`. Omitted when the user has no recorded status source.',
            ),
          ),
          statusExpiresAt: v.pipe(
            v.string(),
            v.description(
              'Date as an ISO 8601 string indicating when the current status expires. Omitted when the status has no expiration.',
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        activeStatus: v.pipe(
          v.optional(v.boolean(), true),
          v.description('The value of the active status.'),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The user ID whose status value is to be changed.'),
          v.metadata({ examples: ['5HmCfpoB7jp2uibTC'] }),
        ),
        confirmRelinquish: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Only used when `activeStatus` is `false`. Set to `true` to deactivate the user even if they are the last owner of a room, or the only member of a private room. If omitted or `false` and the user is the last owner of any room, the request fails with `user-last-owner`.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(v.object({ _id: v.string(), active: v.boolean() })),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        daysIdle: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of days that the user is idle.'),
          v.metadata({ examples: [2] }),
        ),
        role: v.pipe(
          v.optional(v.string(), 'user'),
          v.description('The user role.'),
          v.metadata({ examples: ['admin'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ count: v.pipe(v.number(), v.integer()), success: v.boolean() }))),
  getApiV1UsersGetPresence: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getPresence',
      tags: ['Users'],
      summary: "Get Specific User's Presence",
      description:
        "Get a user's presence in the workspace (offline, busy, active, or away).\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.49.0            | Updated to support `userId` or `username`       |\n|0.48.0            | Renamed to `users.getPresence`       |\n|0.35.0            | Added       |",
    })
    .input(v.object({ userId: v.optional(v.string()) }))
    .output(v.partial(v.object({ presence: v.string(), success: v.boolean() }))),
  getApiV1UsersPresence: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.presence',
      tags: ['Users'],
      summary: 'Get Users Presence',
      description:
        'Get presence of multiple workspace users. You can filter by date and user IDs.\n\nIf the `Presence_broadcast_disabled` setting is true, the endpoint returns an empty array. You can find this setting under **Manage** > **Workspace** > **Settings** > **Troubleshoot**.\n\nWhen the Premium **User status hiding** feature is enabled, users who have hidden their status from the caller are omitted from the response. This applies to full results and requests filtered by `from` or `ids`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added status visibility filtering. |\n|8.6.0            | Added `statusSource` and `statusExpiresAt` to returned user objects. |\n|8.5.0            | Restored comma-separated `ids` query parameter support.       |\n|1.1.0            | Added       |',
    })
    .input(v.object({ from: v.optional(v.string()), ids: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                username: v.string(),
                status: v.string(),
                utcOffset: v.pipe(v.number(), v.integer()),
                statusText: v.pipe(v.string(), v.description("The user's status message.")),
                statusSource: v.pipe(
                  v.string(),
                  v.description(
                    "The claim that set the user's current status. One of `internal`, `manual`, or `external` (priority order: `internal` > `manual` > `external`). Omitted when the user has no recorded status source.",
                  ),
                ),
                statusExpiresAt: v.pipe(
                  v.string(),
                  v.description(
                    "Date as an ISO 8601 string indicating when the user's current status expires. Omitted when the status has no expiration.",
                  ),
                ),
                avatarETag: v.string(),
              }),
            ),
          ),
          full: v.boolean(),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            'The `userId` of the user. Alternatively, you can use the `username` property and value.',
          ),
          v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
        ),
        confirmRelinquish: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Deletes the user, even if they are the last owner of a room. By default, it is set to `false`.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          deletedRooms: v.pipe(
            v.array(v.object({})),
            v.description('The rooms deleted as part of the user deletion process.'),
          ),
        }),
      ),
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
      v.object({
        password: v.pipe(
          v.string(),
          v.description('The password of user (encrypted in SHA256).'),
          v.metadata({
            examples: ['8f0e2f76e22b43e2855189877e7dc1e1e7d98c226c95db247cd1d547928334a9'],
          }),
        ),
        confirmRelinquish: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Deletes own account even if user is the last owner of a room.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user you want to generate a token for.'),
          v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
        ),
        secret: v.pipe(
          v.string(),
          v.description(
            'The secret defined in the `CREATE_TOKENS_FOR_USERS_SECRET` <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">environment variable</a>. Without the valid secret, you can\'t access this endpoint.',
          ),
          v.metadata({ examples: ['pass123'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(v.object({ userId: v.string(), authToken: v.string() })),
          success: v.boolean(),
        }),
      ),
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
      v.partial(
        v.object({
          preferences: v.partial(
            v.object({
              newRoomNotification: v.string(),
              newMessageNotification: v.string(),
              muteFocusedConversations: v.boolean(),
              useEmojis: v.boolean(),
              convertAsciiEmoji: v.boolean(),
              saveMobileBandwidth: v.boolean(),
              collapseMediaByDefault: v.boolean(),
              autoImageLoad: v.boolean(),
              emailNotificationMode: v.string(),
              roomsListExhibitionMode: v.string(),
              unreadAlert: v.boolean(),
              notificationsSoundVolume: v.pipe(v.number(), v.integer()),
              desktopNotifications: v.string(),
              mobileNotifications: v.string(),
              enableAutoAway: v.boolean(),
              highlights: v.array(v.object({})),
              desktopNotificationDuration: v.pipe(v.number(), v.integer()),
              viewMode: v.pipe(v.number(), v.integer()),
              hideUsernames: v.boolean(),
              hideRoles: v.boolean(),
              hideAvatars: v.boolean(),
              hideFlexTab: v.boolean(),
              sendOnEnter: v.string(),
              roomCounterSidebar: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user ID whose preferences you want to change. If an ID is not provided, the preferences will be set for the user who is sending the request.',
            ),
          ),
        ),
        data: v.pipe(
          v.object({
            language: v.optional(
              v.pipe(
                v.string(),
                v.description('The preferred language for the user.'),
                v.metadata({ examples: ['en'] }),
              ),
            ),
            newRoomNotification: v.pipe(
              v.optional(v.string(), 'door'),
              v.description(
                'Set the sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
              ),
              v.metadata({ examples: ['chime'] }),
            ),
            newMessageNotification: v.pipe(
              v.optional(v.string(), 'chime'),
              v.description(
                'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
              ),
              v.metadata({ examples: ['chime'] }),
            ),
            muteFocusedConversations: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'When set to true, open and active rooms will not create notification sounds.',
                ),
              ),
            ),
            clockMode: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The valid display formats for the clock. You can enter the values 0, 1, or 2.\n* `0`: System default\n* `1`: 12-hour clock\n* `2`: 24-hour clock',
                ),
              ),
            ),
            useEmojis: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to use emojis.',
                ),
              ),
            ),
            convertAsciiEmoji: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to convert ASCII emojis.',
                ),
              ),
            ),
            saveMobileBandwidth: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to save mobile bandwidth.',
                ),
              ),
            ),
            collapseMediaByDefault: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to collapse media by default.',
                ),
              ),
            ),
            autoImageLoad: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value indicates whether the user has enabled the option to load images automatically.',
                ),
              ),
            ),
            emailNotificationMode: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The preferred mode for email notifications. The options are:\n  * `all`: Get desktop notifications for all messages.\n  * `mentions`: Get the notifications only for mentions.\n  * `nothing`: Get no desktop notifications.',
                ),
                v.metadata({ examples: ['mentions'] }),
              ),
            ),
            unreadAlert: v.optional(
              v.pipe(
                v.boolean(),
                v.description('A boolean value indicates whether the user has enabled the option.'),
              ),
            ),
            notificationsSoundVolume: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The sound volume for notifications.'),
              ),
            ),
            desktopNotifications: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The type of desktop notifications.\n* `all`: Get desktop notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no desktop notifications.',
                ),
                v.metadata({ examples: ['mentions'] }),
              ),
            ),
            pushNotifications: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The type of push notifications.\n* `all`: Get push notifications for all messages.\n* `mentions`: Get the notifications only for mentions.\n* `nothing`: Get no push notifications.',
                ),
                v.metadata({ examples: ['mentions'] }),
              ),
            ),
            enableAutoAway: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to update the status as away after a certain amount of idle time.',
                ),
              ),
            ),
            highlights: v.optional(
              v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['["deploy", "docker"]'] }))),
                v.description(
                  'The message highlights section. You will be notified when someone mentions a word or phrase that you add here. Highlight words are not case-sensitive.',
                ),
              ),
            ),
            messageViewMode: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The preferred view mode for the messages i. The available options are:\n  * `0` - Normal\n  * `1` - Cozy\n  * `2` - Compact',
                ),
              ),
            ),
            hideUsernames: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to hide usernames.',
                ),
              ),
            ),
            hideRoles: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to hide roles.',
                ),
              ),
            ),
            displayAvatars: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to display user avatars.',
                ),
              ),
            ),
            hideFlexTab: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to automatically close the right sidebar in rooms when you click outside them.',
                ),
              ),
            ),
            sendOnEnter: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Set how you want the **Enter** key to behave when sending messages.\n\n* `normal` - Send messages with the **Enter** key.\n* `alternative` - Send messages with **Enter** + **Ctrl/Alt/Shift/Cmd**.\n* `desktop` - Send messages with **Enter** only on the desktop.',
                ),
              ),
            ),
            idleTimeLimit: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The time limit that is to be considered as idle time. After this time, the user status changes to `away`.',
                ),
                v.metadata({ examples: [300] }),
              ),
            ),
            sidebarShowFavorites: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to show favorites on the sidebar.',
                ),
              ),
            ),
            sidebarShowUnread: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to show unread messages in the sidebar.',
                ),
              ),
            ),
            statusVisibilityDenied: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'The usernames of users who cannot see your presence and status message. Send an empty array to clear the list.',
                ),
              ),
            ),
            sidebarSortby: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'To sort the messages in the sidebar alphabetically or by activity. The values can be:\n  * `activity`\n  * `alphabetical`',
                ),
              ),
            ),
            sidebarViewMode: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The view mode of the sidebar. The values can be:\n  * `extended`\n  * `medium`\n  * `condensed`',
                ),
              ),
            ),
            sidebarDisplayAvatar: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to display avatars in the sidebar.',
                ),
              ),
            ),
            sidebarGroupByType: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'A boolean value that indicates whether the user has enabled the option to show the grouped values in the sidebar.',
                ),
              ),
            ),
            sidebarCategories: v.optional(
              v.pipe(
                v.array(
                  v.strictObject({
                    _id: v.pipe(
                      v.string(),
                      v.description(
                        'The category ID. For system groups, this is the group key, for example `Favorites`, `Channels`, `Direct_Messages`, `Discussions`, or `Teams`.',
                      ),
                    ),
                    name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
                      v.description('The category name.'),
                    ),
                    default: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the entry is a system group rather than a custom category.',
                        ),
                      ),
                    ),
                    showUnreads: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('Whether to show unread rooms in the category.'),
                      ),
                    ),
                    keepUnreadsOnTop: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('Whether to keep unread rooms at the top of the category.'),
                      ),
                    ),
                  }),
                ),
                v.description(
                  'The full, ordered list of sidebar categories for the user. The array replaces the stored list, so include every category you want to keep. Each entry is either a system group (such as `Favorites` or `Channels`) marked with `default: true`, or a custom category created by the user.\n\nCustom category names are trimmed and must contain 1 to 30 characters, and `_id` values must be unique in the array. Otherwise, the request fails with `error-invalid-param`. Custom categories are available in Commercial, Government, and Defense plans.',
                ),
                v.metadata({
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
                }),
              ),
            ),
            dontAskAgainList: v.optional(
              v.pipe(
                v.array(v.partial(v.object({ action: v.string(), label: v.string() }))),
                v.description(
                  'This field stores all the "warnings" a user opted not to be displayed again. An example where this works is when hiding a room.\n"dontAskAgainList\\":[{\\"action\\":\\"hideRoom\\",\\"label\\":\\"Hide\\"}]"',
                ),
              ),
            ),
            notifyCalendarEvents: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this parameter.',
              ),
            ),
            themeAppearence: v.pipe(
              v.optional(v.string(), 'auto'),
              v.description(
                'Set your preferrred workspace theme. The options are:\r\n* `light`\r\n* `dark`\r\n* `auto`\r\n* `high-contrast`',
              ),
              v.metadata({ examples: ['light'] }),
            ),
            masterVolume: v.optional(
              v.pipe(
                v.number(),
                v.description('Control the volume for all sounds coming from your workspace.'),
              ),
            ),
            alsoSendThreadToChannel: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'When replying to a thread, select how your replies should be sent to the room:\r\n* `never`: Thread replies are not sent to the channel.\r\n* `always`: Thread replies are sent to the channel.\r\n* `default`: Defaults to the workspace settings set by the admin.',
                ),
              ),
            ),
            desktopNotificationRequireInteraction: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'When set to true, notifications will remain in the notification panel until they are visited or closed.',
                ),
              ),
            ),
            showThreadsInMainChannel: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  "When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
                ),
              ),
            ),
            fontSize: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Set the font size. The options are:\r\n* `small`\r\n* `medium`\r\n* `large`',
                ),
              ),
            ),
            receiveLoginDetectionEmail: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Set this option to true to get an email notification whenever a login is made to your account.',
                ),
              ),
            ),
            omnichannelTranscriptPDF: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
                ),
              ),
            ),
            omnichannelTranscriptEmail: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Set to true to always send the transcript to contacts at the end of conversations.',
                ),
              ),
            ),
            omnichannelHideConversationAfterClosing: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Set to true to redirect agents to the home page after closing a conversation.',
                ),
              ),
            ),
            enableMobileRinging: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If you are using the Rocket.Chat Voice feature, you can set this parameter to true for mobile call notifications.',
                ),
              ),
            ),
            utcOffset: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  "The user's UTC offset in hours. Used to localize times such as notification schedules.",
                ),
                v.metadata({ examples: [-3] }),
              ),
            ),
          }),
          v.description('The object with the following preference details.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          user: v.partial(
            v.object({
              _id: v.string(),
              settings: v.partial(
                v.object({
                  preferences: v.partial(
                    v.object({
                      enableAutoAway: v.boolean(),
                      idleTimeLimit: v.pipe(v.number(), v.integer()),
                      desktopNotificationRequireInteraction: v.boolean(),
                      desktopNotifications: v.string(),
                      pushNotifications: v.string(),
                      unreadAlert: v.boolean(),
                      useEmojis: v.boolean(),
                      convertAsciiEmoji: v.boolean(),
                      autoImageLoad: v.boolean(),
                      saveMobileBandwidth: v.boolean(),
                      collapseMediaByDefault: v.boolean(),
                      hideUsernames: v.boolean(),
                      hideRoles: v.boolean(),
                      hideFlexTab: v.boolean(),
                      displayAvatars: v.boolean(),
                      sidebarGroupByType: v.boolean(),
                      sidebarCategories: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              _id: v.string(),
                              name: v.string(),
                              default: v.boolean(),
                              showUnreads: v.boolean(),
                              keepUnreadsOnTop: v.boolean(),
                            }),
                          ),
                        ),
                        v.description(
                          'The sidebar categories saved for the user, including system groups and custom categories, in display order.',
                        ),
                      ),
                      sidebarViewMode: v.string(),
                      sidebarDisplayAvatar: v.boolean(),
                      sidebarShowUnread: v.boolean(),
                      sidebarSortby: v.string(),
                      statusVisibilityDenied: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "The usernames of users who cannot see the authenticated user's presence and status message. Returned only to the authenticated user when the feature is enabled and the list is not empty.",
                        ),
                      ),
                      showMessageInMainThread: v.boolean(),
                      sidebarShowFavorites: v.boolean(),
                      sendOnEnter: v.string(),
                      messageViewMode: v.pipe(v.number(), v.integer()),
                      emailNotificationMode: v.string(),
                      newRoomNotification: v.string(),
                      newMessageNotification: v.string(),
                      muteFocusedConversations: v.boolean(),
                      notificationsSoundVolume: v.pipe(v.number(), v.integer()),
                      enableMessageParserEarlyAdoption: v.boolean(),
                      mobileNotifications: v.string(),
                      desktopNotificationDuration: v.pipe(v.number(), v.integer()),
                      dontAskAgainList: v.array(v.partial(v.object({}))),
                      highlights: v.array(v.partial(v.object({}))),
                      language: v.string(),
                    }),
                  ),
                }),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The email to send password reset link.'),
          v.metadata({ examples: ['email@rocket.cat'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ status: v.string() }))),
  getApiV1UsersGetUsernameSuggestion: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.getUsernameSuggestion',
      tags: ['Users'],
      summary: 'Get Username Suggestion',
      description:
        'Get a username suggestion for the authenticated user.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.65.0            | Added       |',
    })
    .output(v.partial(v.object({ result: v.string(), success: v.boolean() }))),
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
      v.partial(
        v.object({
          suggestions: v.partial(
            v.object({
              google: v.partial(
                v.object({
                  service: v.string(),
                  url: v.string(),
                  blob: v.string(),
                  contentType: v.string(),
                }),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    ),
  getApiV1UsersCheckUsernameAvailability: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.checkUsernameAvailability',
      tags: ['Users'],
      summary: 'Check Username Availability',
      description: 'Check if the username is available or used by another user',
    })
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['johnDoe'] })) }))
    .output(v.partial(v.object({ result: v.boolean(), success: v.boolean() }))),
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
      v.object({
        tokenName: v.pipe(v.string(), v.description('The name of the token.')),
        bypassTwoFactor: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If 2FA requirement should be ignored when using this token.'),
        ),
      }),
    )
    .output(v.partial(v.object({ token: v.string(), success: v.boolean() }))),
  postApiV1UsersRegeneratePersonalAccessToken: oc
    .route({
      method: 'POST',
      path: '/api/v1/users.regeneratePersonalAccessToken',
      tags: ['Users'],
      summary: 'Regenerate Personal Access Token',
      description:
        'Permission required: `create-personal-access-tokens`.\nThis endpoint requires 2FA.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|0.69.0            | Added       |',
    })
    .input(v.object({ tokenName: v.pipe(v.string(), v.description('The name of the token.')) }))
    .output(v.partial(v.object({ token: v.string(), success: v.boolean() }))),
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
      v.partial(
        v.object({
          tokens: v.array(
            v.partial(
              v.object({ name: v.string(), createdAt: v.string(), lastTokenPart: v.string() }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ tokenName: v.pipe(v.string(), v.description('The name of the token.')) }))
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1UsersRequestDataDownload: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.requestDataDownload',
      tags: ['Users'],
      summary: 'Request Data Download',
      description:
        "Request download of your personal data using this endpoint. The <a href='https://docs.rocket.chat/v1/docs/user-data-download' target='_blank'>User Data Download</a> feature must be configured in the workspace by the admin. The exported file is available in the configured directory.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.2.0            | Added as `users.requestDataDownload`       |",
    })
    .input(
      v.object({
        fullExport: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          requested: v.boolean(),
          exportOperation: v.partial(
            v.object({
              _id: v.string(),
              createdAt: v.string(),
              userId: v.string(),
              roomList: v.array(
                v.partial(
                  v.object({
                    roomId: v.string(),
                    roomName: v.string(),
                    userId: v.nullable(v.string()),
                    exportedCount: v.pipe(v.number(), v.integer()),
                    status: v.string(),
                    targetFile: v.string(),
                    type: v.string(),
                  }),
                ),
              ),
              status: v.string(),
              exportPath: v.string(),
              assetsPath: v.string(),
              fileList: v.array(v.object({})),
              generatedFile: v.string(),
              fullExport: v.boolean(),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.partial(v.object({ token: v.string(), tokenExpires: v.string(), success: v.boolean() })),
    ),
  getApiV1UsersAutocomplete: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.autocomplete',
      tags: ['Users'],
      summary: 'Autocomplete User',
      description: 'List the users whose names match a given pattern.',
    })
    .input(v.object({ selector: v.object({}) }))
    .output(
      v.partial(
        v.object({
          items: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                status: v.string(),
                name: v.string(),
                nickname: v.string(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.description(
              "The `userId` of the user whose e2e key you want to reset. You can also use the `username` parameter. If you don't enter a value, the sender's E2E value is reset.",
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.description(
              "The `userId` of the user whose TOTP you want to reset. You can also use the username. If you do not enter a value, the sender's TOTP is reset.",
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1UsersListTeams: oc
    .route({
      method: 'GET',
      path: '/api/v1/users.listTeams',
      tags: ['Users'],
      summary: "List User's Teams",
      description:
        'Get the list of teams that a specific user is a member of. The teams returned by the endpoint depend on your permissions. To view all teams, you need the `view-all-teams` permission.',
    })
    .input(v.object({ userId: v.string() }))
    .output(
      v.partial(
        v.object({
          teams: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                type: v.pipe(v.number(), v.integer()),
                createdAt: v.string(),
                createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                _updatedAt: v.string(),
                roomId: v.string(),
                isOwner: v.boolean(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user to be reported.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The reason for reporting the user.'),
          v.metadata({ examples: ['test'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.description('Enter the user ID to be logged out.'),
            v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() }))),
  postApiV1LdapSyncNow: oc
    .route({
      method: 'POST',
      path: '/api/v1/ldap.syncNow',
      tags: ['LDAP'],
      summary: 'LDAP Sync',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSyncs your <a href="https://docs.rocket.chat/use-rocket.chat/authentication/ldap" target="_blank">LDAP data</a> based on the <a href="https://docs.rocket.chat/use-rocket.chat/authentication/ldap/ldap-data-sync-settings" target="_blank">data sync configurations</a>. This endpoint requires 2FA.\n\nMake sure LDAP is enabled before using this endpoint.\n\nPermission required: `sync-auth-services-users`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Moved to premium plans. Added the `LDAP_Background_Sync_disabled` and `LDAP_Sync_failed` errors. |\n|5.2.0            | Include `syncAvatars`       |\n|4.0.0            | Added       |',
    })
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() }))),
  postApiV1LdapTestConnection: oc
    .route({
      method: 'POST',
      path: '/api/v1/ldap.testConnection',
      tags: ['LDAP'],
      summary: 'Test LDAP Connection',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest if Rocket.Chat can connect to the specified LDAP server using the port and host provided in the Rocket.Chat settings.\nMake sure LDAP is enabled before using this endpoint.\n\nPermission required: `test-admin-options`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moved to premium plans. |\n| 9.0.0   | Added the `LDAP_Bind_failed` and `LDAP_Connection_failed_reason` errors. Removed the `Connection_failed` error. |',
    })
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() }))),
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
      v.object({
        username: v.pipe(
          v.string(),
          v.description('The username that you want to search.'),
          v.metadata({ examples: ['bob'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() }))),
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
      v.object({
        subject: v.string(),
        format: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        rc_uid: v.optional(v.string()),
        rc_token: v.optional(v.string()),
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
      v.object({
        email: v.pipe(
          v.string(),
          v.description("The user's email address to which you want to send the welcome email."),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1SendInvitationEmail: oc
    .route({
      method: 'POST',
      path: '/api/v1/sendInvitationEmail',
      tags: ['Users'],
      summary: 'Send Invitation Email',
      description: 'Send workspace invitation emails using this endpoint.',
    })
    .input(
      v.object({
        emails: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['example@example.com'] }))),
          v.description('Enter the list of emails to which you want to send the invitation.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        email: v.pipe(
          v.string(),
          v.description('Enter the email address that needs to be verified.'),
          v.metadata({ examples: ['example@example.com'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        token: v.pipe(
          v.string(),
          v.description('The email verification token the user received by email.'),
          v.metadata({ examples: ['hf5Wf4Kj9R3mR7cQ2xkPd'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['active'] }))),
        hasLoggedIn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        'roles[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['bot'] }))),
        searchTerm: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test'] }))),
        'inactiveReason[]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['deactivated'] })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                emails: v.array(
                  v.partial(v.object({ address: v.string(), verified: v.boolean() })),
                ),
                type: v.string(),
                roles: v.array(v.string()),
                status: v.string(),
                active: v.boolean(),
                name: v.string(),
                lastLogin: v.string(),
                avatarETag: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.strictObject({
        url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The URL of the SAML IdP metadata document.'),
          v.metadata({ examples: ['https://idp.example.com/metadata'] }),
        ),
      }),
    )
    .output(
      v.strictObject({
        entryPoint: v.optional(
          v.pipe(
            v.string(),
            v.description('The IdP URL where Rocket.Chat sends SAML sign-in requests.'),
          ),
        ),
        idpSLORedirectURL: v.optional(
          v.pipe(
            v.string(),
            v.description('The IdP URL where Rocket.Chat sends SAML sign-out requests.'),
          ),
        ),
        cert: v.optional(
          v.pipe(v.string(), v.description('The IdP signing certificate in PEM format.')),
        ),
        identifierFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The first SAML NameID format found in the metadata. The SAML settings page applies this value when the Enterprise-only Identifier Format setting is available.',
            ),
          ),
        ),
        warnings: v.pipe(
          v.array(v.string()),
          v.description('Warnings about missing or multiple usable values in the metadata.'),
        ),
        success: v.literal(true),
      }),
    ),
}
