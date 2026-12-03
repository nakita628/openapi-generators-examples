import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutApprovalResultInputSchema, PutApprovalResultOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutApprovalResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutApprovalResult: t.procedure
    .input(Schema.toStandardSchemaV1(PutApprovalResultInputSchema))
    .output(Schema.toStandardSchemaV1(PutApprovalResultOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
