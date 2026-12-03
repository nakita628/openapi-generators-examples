import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuthTokenCreateResponseSchema,
  AuthTokenCreateSchema,
  AuthTokenListResponseSchema,
  AuthTokenResponseSchema,
  AuthTokenUpdateSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authTokensRouter = t.router({
  getAuthTokens: t.procedure
    .input(
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[active]': z.boolean().exactOptional(),
      }),
    )
    .output(AuthTokenListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthTokens: t.procedure
    .input(AuthTokenCreateSchema)
    .output(AuthTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthTokensTokenId: t.procedure
    .input(z.object({ tokenId: z.string() }))
    .output(AuthTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthTokensTokenId: t.procedure
    .input(z.object({ tokenId: z.string(), body: AuthTokenUpdateSchema }))
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthTokensTokenId: t.procedure.input(z.object({ tokenId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
