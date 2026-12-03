import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateMemberAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceDisassociateMemberAccountRouter = t.router({
  postXAmzTargetMacieServiceDisassociateMemberAccount: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateMemberAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
