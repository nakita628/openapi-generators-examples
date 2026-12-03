import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UserResponseSchema, UserSchema, UsersSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersUserIDPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, password: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIDPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, password: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserSchema))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String,
          id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          name: Schema.String,
          status: Schema.Literals(['active', 'inactive'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({ description: 'If inactive the user is inactive.' }),
          role: Schema.optionalKey(Schema.Literals(['owner', 'member'])),
          org_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
