import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthInit: t.procedure
    .output(
      z.object({
        auth_token: z
          .string()
          .meta({ description: 'new token created for the new anonymous user' }),
        expires_in: z
          .int()
          .meta({ description: 'duration in seconds of the token validity' })
          .exactOptional(),
        type: z.string().meta({ description: 'type of the token' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthJwt: t.procedure
    .output(
      z.object({
        jwt_token: z.string().meta({ description: 'the jwt token' }),
        payload: z.object({}).meta({ description: 'the payload contained in the jwt token' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRenew: t.procedure
    .output(
      z.object({
        access_token: z
          .string()
          .meta({ description: 'the access token transformed from the temporary one' }),
        token_type: z.string().meta({ description: 'the access token type' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthToken: t.procedure
    .output(
      z.object({
        expires_in: z
          .int()
          .meta({ description: 'duration in seconds of the token validity' })
          .exactOptional(),
        scope: z.string().meta({ description: 'the token scope' }),
        token: z.string().meta({ description: 'the requested token' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthTokenAccess: t.procedure
    .output(
      z.object({
        access_token: z
          .string()
          .meta({ description: 'the access token transformed from the temporary one' }),
        token_type: z.string().meta({ description: 'the access token type' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthTokenCode: t.procedure
    .output(
      z.object({
        access: z
          .string()
          .meta({ description: 'the reusability of a token (standard or single use)' }),
        code: z.string().meta({ description: 'the temporary token' }),
        expires_in: z.int().meta({ description: 'duration in seconds of the token validity' }),
        type: z.object({}).meta({ description: 'the token type' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
