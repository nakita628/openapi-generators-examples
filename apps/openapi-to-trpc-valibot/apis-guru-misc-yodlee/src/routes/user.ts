import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  UpdateUserRequestSchema,
  UserAccessTokensResponseSchema,
  UserDetailResponseSchema,
  UserRequestSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserDetailResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure.input(UpdateUserRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserAccessTokens: t.procedure
    .input(v.object({ appIds: v.string() }))
    .output(UserAccessTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserRegister: t.procedure
    .input(UserRequestSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSamlLogin: t.procedure
    .input(
      v.object({ issuer: v.string(), samlResponse: v.string(), source: v.optional(v.string()) }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUnregister: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
