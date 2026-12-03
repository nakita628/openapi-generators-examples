import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          username: v.string(),
          homeResource: v.string(),
          nickname: v.string(),
          email: v.pipe(v.string(), v.metadata({ examples: ['*@example.co'] })),
          role: v.pipe(v.string(), v.metadata({ examples: ['use'] })),
          status: v.pipe(v.number(), v.integer()),
          search: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          sort: v.pipe(v.string(), v.metadata({ examples: ['homeDir,-modified'] })),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          include: v.string(),
        }),
      ),
    )
    .output(UserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address for the user'),
          v.metadata({ examples: ['testuser@example.com'] }),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional timestamp when the user should expire, formatted in date-time.',
            ),
            v.metadata({ examples: ['2011-03-21 00:18:56'] }),
          ),
        ),
        homeResource: v.pipe(
          v.string(),
          v.description(
            "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
          ),
          v.metadata({ examples: ['/'] }),
        ),
        locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the user will not be able to log in'),
            v.metadata({ examples: [true] }),
          ),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description("An optional nickname (e.g. 'David from Sales')."),
            v.metadata({ examples: ['testnickname'] }),
          ),
        ),
        onboarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        password: v.pipe(v.string(), v.description('Password for the user')),
        permissions: v.pipe(
          v.partial(
            v.object({
              changePassword: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              delete: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              deleteFormData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              download: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              list: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              modify: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              notification: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              share: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              upload: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              viewFormData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
          v.description(
            'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
          ),
        ),
        role: v.pipe(
          v.picklist(['user', 'admin']),
          v.description('The type of user to create, either **user** or **admin**.'),
          v.metadata({ examples: ['user'] }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
          ),
          v.metadata({ examples: ['America/Los_Angeles'] }),
        ),
        username: v.pipe(
          v.string(),
          v.description(
            'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
          ),
          v.metadata({ examples: ['testuser'] }),
        ),
        welcomeEmail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [2224] }),
        ),
        include: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['homeResource,ownerAccount'] })),
        ),
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [2224] }),
        ),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [2224] }),
        ),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address for the user'),
            v.metadata({ examples: ['testuser@example.com'] }),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional timestamp when the user should expire.'),
            v.metadata({ examples: ['2011-03-21 00:18:56'] }),
          ),
        ),
        homeResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
            ),
            v.metadata({ examples: ['/'] }),
          ),
        ),
        locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the user will be prevented from logging in'),
            v.metadata({ examples: [true] }),
          ),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description("An optional nickname (e.g. 'David from Sales')."),
            v.metadata({ examples: ['testnickname'] }),
          ),
        ),
        onboarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description('New password for the user'))),
        permissions: v.optional(UserPermissionsSchema),
        role: v.optional(
          v.pipe(
            v.picklist(['user', 'admin']),
            v.description(
              'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
            ),
            v.metadata({ examples: ['user'] }),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
            ),
            v.metadata({ examples: ['America/Los_Angeles'] }),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
            ),
            v.metadata({ examples: ['testuser'] }),
          ),
        ),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
