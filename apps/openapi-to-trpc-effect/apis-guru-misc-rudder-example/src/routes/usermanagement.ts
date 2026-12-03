import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UsersSchema } from '../components'

const t = initTRPC.create()

export const usermanagementRouter = t.router({
  postUsermanagement: t.procedure
    .input(Schema.toStandardSchemaV1(UsersSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('addUser').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            addedUser: Schema.Struct({
              password: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'this password will be hashed for you if the `isPreHashed` is set on false',
                  jsonSchemaExamples: ['passwdWillBeStoredHashed'],
                }),
              ),
              role: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['user'] })).annotate({
                  description: "defined user's permissions",
                }),
              ),
              username: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
              ),
            }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementRoles: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getRole').annotate({ description: 'The id of the action' }),
          data: Schema.Array(
            Schema.Struct({
              id: Schema.Literals(['inventory', 'compliance', 'administrator', 'etc']).annotate({
                description: 'Name of the role',
              }),
              rights: Schema.Array(Schema.Literals(['node_read', 'userAccount_all'])).annotate({
                description: "Role's rights",
              }),
            }),
          ),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsermanagementUpdateUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }),
          isPreHahed: Schema.optionalKey(
            Schema.Literals([false, true]).annotate({
              description:
                'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'this password will be hashed for you if the `isPreHashed` is set on false',
              jsonSchemaExamples: ['passwdWillBeStoredHashed'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['user'] })).annotate({
              description: "Defined user's permissions",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateUser').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            updatedUser: Schema.Struct({
              password: Schema.String.annotate({
                description: 'New password given',
                jsonSchemaExamples: ['Titi'],
              }),
              role: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['user'] })).annotate(
                { description: "defined user's permissions" },
              ),
              username: Schema.String.annotate({
                description: 'New Username',
                jsonSchemaExamples: ['Titi'],
              }),
            }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getUserInfo').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            digest: Schema.Literals(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
            users: Schema.Array(UsersSchema),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsermanagementUsersReload: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('reloadUserConf').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            reload: Schema.Struct({
              status: Schema.String.annotate({ jsonSchemaExamples: ['Done'] }),
            }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsermanagementUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('deleteUser').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            deletedUser: Schema.Struct({
              username: Schema.String.annotate({
                description: 'Username of the deleted user',
                jsonSchemaExamples: ['Toto'],
              }),
            }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
