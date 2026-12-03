import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateUserRequestSchema,
  UserAccessTokensResponseSchema,
  UserDetailResponseSchema,
  UserRequestSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(Schema.toStandardSchemaV1(UserDetailResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure.input(Schema.toStandardSchemaV1(UpdateUserRequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserAccessTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appIds: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserAccessTokensResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserRegister: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestSchema))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSamlLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issuer: Schema.String,
          samlResponse: Schema.String,
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUnregister: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
