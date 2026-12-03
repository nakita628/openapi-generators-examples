import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UsersSchema } from '../components'

const t = initTRPC.create()

export const usermanagementRouter = t.router({
  postUsermanagement: t.procedure
    .input(UsersSchema)
    .output(
      z.object({
        action: z.literal('addUser').meta({ description: 'The id of the action' }),
        data: z.object({
          addedUser: z.object({
            password: z
              .string()
              .meta({
                description:
                  'this password will be hashed for you if the `isPreHashed` is set on false',
                examples: ['passwdWillBeStoredHashed'],
              })
              .exactOptional(),
            role: z
              .array(z.string().meta({ examples: ['user'] }))
              .meta({ description: "defined user's permissions" })
              .exactOptional(),
            username: z
              .string()
              .meta({ examples: ['John Doe'] })
              .exactOptional(),
          }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementRoles: t.procedure
    .output(
      z.object({
        action: z.literal('getRole').meta({ description: 'The id of the action' }),
        data: z.array(
          z.object({
            id: z
              .enum(['inventory', 'compliance', 'administrator', 'etc'])
              .meta({ description: 'Name of the role' }),
            rights: z
              .array(z.enum(['node_read', 'userAccount_all']))
              .meta({ description: "Role's rights" }),
          }),
        ),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsermanagementUpdateUsername: t.procedure
    .input(
      z.object({
        username: z.string().meta({ examples: ['JaneDoe'] }),
        isPreHahed: z
          .union([z.literal(false), z.literal(true)])
          .meta({
            description:
              'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'this password will be hashed for you if the `isPreHashed` is set on false',
            examples: ['passwdWillBeStoredHashed'],
          })
          .exactOptional(),
        role: z
          .array(z.string().meta({ examples: ['user'] }))
          .meta({ description: "Defined user's permissions" })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateUser').meta({ description: 'The id of the action' }),
        data: z.object({
          updatedUser: z.object({
            password: z.string().meta({ description: 'New password given', examples: ['Titi'] }),
            role: z
              .array(z.string().meta({ examples: ['user'] }))
              .meta({ description: "defined user's permissions" }),
            username: z.string().meta({ description: 'New Username', examples: ['Titi'] }),
          }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementUsers: t.procedure
    .output(
      z.object({
        action: z.literal('getUserInfo').meta({ description: 'The id of the action' }),
        data: z.object({
          digest: z.enum(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
          users: z.array(UsersSchema),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementUsersReload: t.procedure
    .output(
      z.object({
        action: z.literal('reloadUserConf').meta({ description: 'The id of the action' }),
        data: z.object({ reload: z.object({ status: z.string().meta({ examples: ['Done'] }) }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsermanagementUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }))
    .output(
      z.object({
        action: z.literal('deleteUser').meta({ description: 'The id of the action' }),
        data: z.object({
          deletedUser: z.object({
            username: z
              .string()
              .meta({ description: 'Username of the deleted user', examples: ['Toto'] }),
          }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
