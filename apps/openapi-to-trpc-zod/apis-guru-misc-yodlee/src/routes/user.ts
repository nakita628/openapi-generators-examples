import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ appIds: z.string() }))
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
      z.object({
        issuer: z.string(),
        samlResponse: z.string(),
        source: z.string().exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUnregister: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
