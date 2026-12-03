import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  UserCollectionResponseSchema,
  UserPermissionsSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        username: z.string().exactOptional(),
        homeResource: z.string().exactOptional(),
        nickname: z.string().exactOptional(),
        email: z
          .string()
          .meta({ examples: ['*@example.co'] })
          .exactOptional(),
        role: z
          .string()
          .meta({ examples: ['use'] })
          .exactOptional(),
        status: z.int().exactOptional(),
        search: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['homeDir,-modified'] })
          .exactOptional(),
        limit: z.int32().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(UserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z.object({
        email: z
          .email()
          .meta({ description: 'Email address for the user', examples: ['testuser@example.com'] }),
        expiration: z
          .string()
          .meta({
            description: 'Optional timestamp when the user should expire, formatted in date-time.',
            examples: ['2011-03-21 00:18:56'],
          })
          .exactOptional(),
        homeResource: z
          .string()
          .meta({
            description:
              "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
            examples: ['/'],
          }),
        locked: z
          .boolean()
          .meta({ description: 'If true, the user will not be able to log in', examples: [true] })
          .exactOptional(),
        nickname: z
          .string()
          .meta({
            description: "An optional nickname (e.g. 'David from Sales').",
            examples: ['testnickname'],
          })
          .exactOptional(),
        onboarding: z
          .boolean()
          .meta({
            description:
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            examples: [true],
          })
          .exactOptional(),
        password: z.string().meta({ description: 'Password for the user' }),
        permissions: z
          .object({
            changePassword: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            delete: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            deleteFormData: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            download: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            list: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            modify: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            notification: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            share: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            upload: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            viewFormData: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .meta({
            description:
              'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
          }),
        role: z
          .enum(['user', 'admin'])
          .meta({
            description: 'The type of user to create, either **user** or **admin**.',
            examples: ['user'],
          }),
        timeZone: z
          .string()
          .meta({
            description:
              "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
            examples: ['America/Los_Angeles'],
          }),
        username: z
          .string()
          .meta({
            description:
              'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
            examples: ['testuser'],
          }),
        welcomeEmail: z
          .boolean()
          .meta({
            description:
              'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(
      z.object({
        id: z.int32().meta({ examples: [2224] }),
        include: z
          .string()
          .meta({ examples: ['homeResource,ownerAccount'] })
          .exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(z.object({ id: z.int32().meta({ examples: [2224] }) }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersId: t.procedure
    .input(
      z.object({
        id: z.int32().meta({ examples: [2224] }),
        email: z
          .email()
          .meta({ description: 'Email address for the user', examples: ['testuser@example.com'] })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description: 'Optional timestamp when the user should expire.',
            examples: ['2011-03-21 00:18:56'],
          })
          .exactOptional(),
        homeResource: z
          .string()
          .meta({
            description:
              "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
            examples: ['/'],
          })
          .exactOptional(),
        locked: z
          .boolean()
          .meta({
            description: 'If true, the user will be prevented from logging in',
            examples: [true],
          })
          .exactOptional(),
        nickname: z
          .string()
          .meta({
            description: "An optional nickname (e.g. 'David from Sales').",
            examples: ['testnickname'],
          })
          .exactOptional(),
        onboarding: z
          .boolean()
          .meta({
            description:
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            examples: [true],
          })
          .exactOptional(),
        password: z.string().meta({ description: 'New password for the user' }).exactOptional(),
        permissions: UserPermissionsSchema.exactOptional(),
        role: z
          .enum(['user', 'admin'])
          .meta({
            description:
              'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
            examples: ['user'],
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
            examples: ['America/Los_Angeles'],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
            examples: ['testuser'],
          })
          .exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
