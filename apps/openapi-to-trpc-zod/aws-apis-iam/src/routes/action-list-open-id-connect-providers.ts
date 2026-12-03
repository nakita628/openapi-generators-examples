import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListOpenIDConnectProvidersRouter = t.router({
  getActionListOpenIDConnectProviders: t.procedure
    .input(
      z.object({
        Action: z.literal('ListOpenIDConnectProviders'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListOpenIDConnectProviders: t.procedure
    .input(
      z.object({
        Action: z.literal('ListOpenIDConnectProviders'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
