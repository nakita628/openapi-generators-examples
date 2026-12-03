import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[name]': v.string(),
          'filter[active]': v.boolean(),
        }),
      ),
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
    .input(v.object({ tokenId: v.string() }))
    .output(AuthTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthTokensTokenId: t.procedure
    .input(v.object({ tokenId: v.string(), body: AuthTokenUpdateSchema }))
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthTokensTokenId: t.procedure.input(v.object({ tokenId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
