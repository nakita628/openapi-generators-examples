import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionVerifyDomainIdentityRouter = t.router({
  getActionVerifyDomainIdentity: t.procedure
    .input(
      z.object({
        Domain: z.string(),
        Action: z.literal('VerifyDomainIdentity'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyDomainIdentity: t.procedure
    .input(
      z.object({ Action: z.literal('VerifyDomainIdentity'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
