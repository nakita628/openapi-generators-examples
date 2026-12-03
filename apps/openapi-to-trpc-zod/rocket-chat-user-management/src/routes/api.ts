import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1PermissionsListAll: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PermissionsUpdate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PermissionsAddRole: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PermissionsRemoveRole: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesUpdate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesAddUserToRole: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RolesGetUsersInRole: t.procedure
    .input(
      z.object({
        role: z.string().meta({ examples: ['653ec9873c7460e18e6f'] }),
        roomId: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RolesList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RolesSync: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesDelete: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RolesRemoveUserFromRole: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RolesGetUsersInPublicRoles: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegister: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUpdate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUpdateOwnBasicInfo: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersInfo: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersList: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        email: z.string().min(1).nullable().exactOptional(),
        username: z.string().min(1).nullable().exactOptional(),
        customFields: z.record(z.string(), z.string()).exactOptional(),
        includeCustomFields: z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSetAvatar: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetAvatar: t.procedure.input(z.object({ userId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersResetAvatar: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSetStatus: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetStatus: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSetActiveStatus: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDeactivateIdle: t.procedure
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
    .output(z.object({ count: z.int().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetPresence: t.procedure
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(
      z.object({ presence: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersPresence: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDelete: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDeleteOwnAccount: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersCreateToken: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetPreferences: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSetPreferences: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersForgotPassword: t.procedure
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
    .output(z.object({ status: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetUsernameSuggestion: t.procedure
    .output(z.object({ result: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetAvatarSuggestion: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersCheckUsernameAvailability: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['johnDoe'] }) }))
    .output(z.object({ result: z.boolean().exactOptional(), success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersGeneratePersonalAccessToken: t.procedure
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
    .output(z.object({ token: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegeneratePersonalAccessToken: t.procedure
    .input(z.object({ tokenName: z.string().meta({ description: 'The name of the token.' }) }))
    .output(z.object({ token: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersGetPersonalAccessTokens: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRemovePersonalAccessToken: t.procedure
    .input(z.object({ tokenName: z.string().meta({ description: 'The name of the token.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersRequestDataDownload: t.procedure
    .input(z.object({ fullExport: z.boolean().default(false).exactOptional() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersLogoutOtherClients: t.procedure
    .output(
      z.object({
        token: z.string().exactOptional(),
        tokenExpires: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersAutocomplete: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRemoveOtherTokens: t.procedure
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersResetE2EKey: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersResetTOTP: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersListTeams: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ModerationReportUser: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersLogout: t.procedure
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
    .output(z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LdapSyncNow: t.procedure
    .output(z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LdapTestConnection: t.procedure
    .output(z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LdapTestSearch: t.procedure
    .input(
      z.object({
        username: z
          .string()
          .meta({ description: 'The username that you want to search.', examples: ['bob'] }),
      }),
    )
    .output(z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AvatarSubject: t.procedure
    .input(
      z.object({
        subject: z.string(),
        format: z.string().exactOptional(),
        size: z.int().exactOptional(),
        rc_uid: z.string().exactOptional(),
        rc_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSendWelcomeEmail: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description: "The user's email address to which you want to send the welcome email.",
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SendInvitationEmail: t.procedure
    .input(
      z.object({
        emails: z
          .array(z.string().meta({ examples: ['example@example.com'] }))
          .meta({
            description: 'Enter the list of emails to which you want to send the invitation.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersSendConfirmationEmail: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersVerifyEmail: t.procedure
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
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersListByStatus: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        count: z.int().exactOptional(),
        status: z
          .string()
          .meta({ examples: ['active'] })
          .exactOptional(),
        hasLoggedIn: z
          .boolean()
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SamlParseMetadata: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
