import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSampledRequestsRequestSchema, GetSampledRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetSampledRequestsRouter = t.router({
  postXAmzTargetAWSWAF20190729GetSampledRequests: t.procedure
    .input(Schema.toStandardSchemaV1(GetSampledRequestsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSampledRequestsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
