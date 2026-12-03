import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UsersSchema } from '../components'

const t = initTRPC.create()

export const usermanagementRouter = t.router({
  postUsermanagement: t.procedure
    .input(UsersSchema)
    .output(
      v.object({
        action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
        data: v.object({
          addedUser: v.partial(
            v.object({
              password: v.pipe(
                v.string(),
                v.description(
                  'this password will be hashed for you if the `isPreHashed` is set on false',
                ),
                v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
              ),
              role: v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
                v.description("defined user's permissions"),
              ),
              username: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
            }),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementRoles: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getRole'), v.description('The id of the action')),
        data: v.array(
          v.object({
            id: v.pipe(
              v.picklist(['inventory', 'compliance', 'administrator', 'etc']),
              v.description('Name of the role'),
            ),
            rights: v.pipe(
              v.array(v.picklist(['node_read', 'userAccount_all'])),
              v.description("Role's rights"),
            ),
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsermanagementUpdateUsername: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })),
        isPreHahed: v.optional(
          v.pipe(
            v.union([v.literal(false), v.literal(true)]),
            v.description(
              'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'this password will be hashed for you if the `isPreHashed` is set on false',
            ),
            v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
            v.description("Defined user's permissions"),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateUser'), v.description('The id of the action')),
        data: v.object({
          updatedUser: v.object({
            password: v.pipe(
              v.string(),
              v.description('New password given'),
              v.metadata({ examples: ['Titi'] }),
            ),
            role: v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
              v.description("defined user's permissions"),
            ),
            username: v.pipe(
              v.string(),
              v.description('New Username'),
              v.metadata({ examples: ['Titi'] }),
            ),
          }),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementUsers: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getUserInfo'), v.description('The id of the action')),
        data: v.object({
          digest: v.picklist(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
          users: v.array(UsersSchema),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementUsersReload: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('reloadUserConf'), v.description('The id of the action')),
        data: v.object({
          reload: v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['Done'] })) }),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsermanagementUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }))
    .output(
      v.object({
        action: v.pipe(v.literal('deleteUser'), v.description('The id of the action')),
        data: v.object({
          deletedUser: v.object({
            username: v.pipe(
              v.string(),
              v.description('Username of the deleted user'),
              v.metadata({ examples: ['Toto'] }),
            ),
          }),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
