import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFaqRequestSchema, CreateFaqResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateFaqRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateFaq: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFaqRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFaqResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
