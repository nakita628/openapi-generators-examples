import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeFaqRequestSchema, DescribeFaqResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeFaqRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeFaq: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFaqRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFaqResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
