import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFaqRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteFaqRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteFaq: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFaqRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
