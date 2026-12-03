import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListSAMLProvidersRouter = t.router({
  getActionListSAMLProviders: t.procedure
    .input(z.object({ Action: z.literal('ListSAMLProviders'), Version: z.literal('2010-05-08') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSAMLProviders: t.procedure
    .input(z.object({ Action: z.literal('ListSAMLProviders'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
