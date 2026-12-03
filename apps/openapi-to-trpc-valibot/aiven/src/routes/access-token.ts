import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        token_prefix: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Name / description of an access token'),
        ),
      }),
    )
    .output(AccessTokenUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessTokenTokenPrefix: t.procedure
    .input(v.object({ token_prefix: v.string() }))
    .output(AccessTokenRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
