import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelCommandRequestSchema, CancelCommandResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCancelCommandRouter = t.router({
  postXAmzTargetAmazonSSMCancelCommand: t.procedure
    .input(Schema.toStandardSchemaV1(CancelCommandRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelCommandResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
