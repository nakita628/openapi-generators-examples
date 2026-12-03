import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenCreateResponseSchema,
  AccessTokenListResponseSchema,
  AccessTokenRevokeResponseSchema,
  AccessTokenUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessTokenRouter = t.router({
  getAccessToken: t.procedure.output(AccessTokenListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccessToken: t.procedure
    .input(AccessTokenCreateRequestBodySchema)
    .output(AccessTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccessTokenTokenPrefix: t.procedure
    .input(
      z.object({
        token_prefix: z.string(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Name / description of an access token' }),
      }),
    )
    .output(AccessTokenUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessTokenTokenPrefix: t.procedure
    .input(z.object({ token_prefix: z.string() }))
    .output(AccessTokenRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
