import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateIndexRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateIndexRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateIndex: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateIndexRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
