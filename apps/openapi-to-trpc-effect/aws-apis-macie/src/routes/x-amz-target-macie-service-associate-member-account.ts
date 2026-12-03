import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateMemberAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceAssociateMemberAccountRouter = t.router({
  postXAmzTargetMacieServiceAssociateMemberAccount: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateMemberAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
