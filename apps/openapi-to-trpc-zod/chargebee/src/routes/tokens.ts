import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  postTokensCreateUsingTempToken: t.procedure
    .output(
      z
        .object({
          token: TokenSchema.meta({ description: 'Resource object representing token\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensCreateForCard: t.procedure
    .output(
      z
        .object({
          token: TokenSchema.meta({ description: 'Resource object representing token\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensCbTokenId: t.procedure
    .input(z.object({ 'cb-token-id': z.string() }))
    .output(
      z
        .object({
          token: TokenSchema.meta({ description: 'Resource object representing token\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
