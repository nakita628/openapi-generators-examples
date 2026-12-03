import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  postTokensCreateUsingTempToken: t.procedure
    .output(
      v.pipe(
        v.object({
          token: v.pipe(TokenSchema, v.description('Resource object representing token\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensCreateForCard: t.procedure
    .output(
      v.pipe(
        v.object({
          token: v.pipe(TokenSchema, v.description('Resource object representing token\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensCbTokenId: t.procedure
    .input(v.object({ 'cb-token-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          token: v.pipe(TokenSchema, v.description('Resource object representing token\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
