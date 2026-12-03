import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionVerifyDomainDkimRouter = t.router({
  getActionVerifyDomainDkim: t.procedure
    .input(
      z.object({
        Domain: z.string(),
        Action: z.literal('VerifyDomainDkim'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyDomainDkim: t.procedure
    .input(z.object({ Action: z.literal('VerifyDomainDkim'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
