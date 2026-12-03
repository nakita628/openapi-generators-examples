import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionVerifyDomainIdentityRouter = t.router({
  getActionVerifyDomainIdentity: t.procedure
    .input(
      v.object({
        Domain: v.string(),
        Action: v.literal('VerifyDomainIdentity'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyDomainIdentity: t.procedure
    .input(
      v.object({ Action: v.literal('VerifyDomainIdentity'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
