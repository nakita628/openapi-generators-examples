import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1PermissionsListAll: t.procedure
    .input(v.partial(v.object({ updatedSince: v.string() })))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PermissionsUpdate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PermissionsAddRole: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PermissionsRemoveRole: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesUpdate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesAddUserToRole: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RolesGetUsersInRole: t.procedure
    .input(
      v.object({
        role: v.pipe(v.string(), v.metadata({ examples: ['653ec9873c7460e18e6f'] })),
        roomId: v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        count: v.optional(v.pipe(v.number(), v.integer())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RolesList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RolesSync: t.procedure
    .input(
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesDelete: t.procedure
    .input(
      v.object({
        roleId: v.pipe(
          v.string(),
          v.description('The ID of an existing role.'),
          v.metadata({ examples: ['6579adcf2dd9f9d9514f6'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesRemoveUserFromRole: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RolesGetUsersInPublicRoles: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegister: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUpdate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUpdateOwnBasicInfo: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersInfo: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.string(),
          username: v.string(),
          importId: v.string(),
          includeUserRooms: v.string(),
          email: v.string(),
          sipExtension: v.string(),
        }),
      ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersList: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.string(),
          email: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          username: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          customFields: v.record(v.string(), v.string()),
          includeCustomFields: v.boolean(),
        }),
      ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSetAvatar: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetAvatar: t.procedure.input(v.object({ userId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersResetAvatar: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The user ID. Alternatively, you can enter the `username` parameter.'),
          v.metadata({ examples: ['BsNr28znDkG8aeo7W'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSetStatus: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetStatus: t.procedure
    .input(v.partial(v.object({ userId: v.string() })))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSetActiveStatus: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDeactivateIdle: t.procedure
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
    .output(v.partial(v.object({ count: v.pipe(v.number(), v.integer()), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetPresence: t.procedure
    .input(v.partial(v.object({ userId: v.string() })))
    .output(v.partial(v.object({ presence: v.string(), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersPresence: t.procedure
    .input(v.partial(v.object({ from: v.string(), ids: v.string() })))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDelete: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDeleteOwnAccount: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersCreateToken: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetPreferences: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSetPreferences: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersForgotPassword: t.procedure
    .input(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The email to send password reset link.'),
          v.metadata({ examples: ['email@rocket.cat'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ status: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetUsernameSuggestion: t.procedure
    .output(v.partial(v.object({ result: v.string(), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetAvatarSuggestion: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersCheckUsernameAvailability: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['johnDoe'] })) }))
    .output(v.partial(v.object({ result: v.boolean(), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersGeneratePersonalAccessToken: t.procedure
    .input(
      v.object({
        tokenName: v.pipe(v.string(), v.description('The name of the token.')),
        bypassTwoFactor: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If 2FA requirement should be ignored when using this token.'),
        ),
      }),
    )
    .output(v.partial(v.object({ token: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegeneratePersonalAccessToken: t.procedure
    .input(v.object({ tokenName: v.pipe(v.string(), v.description('The name of the token.')) }))
    .output(v.partial(v.object({ token: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetPersonalAccessTokens: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRemovePersonalAccessToken: t.procedure
    .input(v.object({ tokenName: v.pipe(v.string(), v.description('The name of the token.')) }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersRequestDataDownload: t.procedure
    .input(v.object({ fullExport: v.optional(v.boolean(), false) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersLogoutOtherClients: t.procedure
    .output(
      v.partial(v.object({ token: v.string(), tokenExpires: v.string(), success: v.boolean() })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersAutocomplete: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRemoveOtherTokens: t.procedure
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersResetE2EKey: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersResetTOTP: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersListTeams: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ModerationReportUser: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersLogout: t.procedure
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
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LdapSyncNow: t.procedure
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LdapTestConnection: t.procedure
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LdapTestSearch: t.procedure
    .input(
      v.object({
        username: v.pipe(
          v.string(),
          v.description('The username that you want to search.'),
          v.metadata({ examples: ['bob'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AvatarSubject: t.procedure
    .input(
      v.object({
        subject: v.string(),
        format: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer())),
        rc_uid: v.optional(v.string()),
        rc_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSendWelcomeEmail: t.procedure
    .input(
      v.object({
        email: v.pipe(
          v.string(),
          v.description("The user's email address to which you want to send the welcome email."),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SendInvitationEmail: t.procedure
    .input(
      v.object({
        emails: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['example@example.com'] }))),
          v.description('Enter the list of emails to which you want to send the invitation.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSendConfirmationEmail: t.procedure
    .input(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('Enter the email address that needs to be verified.'),
          v.metadata({ examples: ['example@example.com'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersVerifyEmail: t.procedure
    .input(
      v.object({
        token: v.pipe(
          v.string(),
          v.description('The email verification token the user received by email.'),
          v.metadata({ examples: ['hf5Wf4Kj9R3mR7cQ2xkPd'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersListByStatus: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          sort: v.any(),
          count: v.pipe(v.number(), v.integer()),
          status: v.pipe(v.string(), v.metadata({ examples: ['active'] })),
          hasLoggedIn: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          'roles[]': v.pipe(v.string(), v.metadata({ examples: ['bot'] })),
          searchTerm: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
          'inactiveReason[]': v.pipe(v.string(), v.metadata({ examples: ['deactivated'] })),
        }),
      ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SamlParseMetadata: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
