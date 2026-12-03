import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionVerifyDomainDkimRouter = t.router({
  getActionVerifyDomainDkim: t.procedure
    .input(
      v.object({
        Domain: v.string(),
        Action: v.literal('VerifyDomainDkim'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyDomainDkim: t.procedure
    .input(v.object({ Action: v.literal('VerifyDomainDkim'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
