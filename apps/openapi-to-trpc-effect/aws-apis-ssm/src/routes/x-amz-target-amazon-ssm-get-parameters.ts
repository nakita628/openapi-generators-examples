import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetParametersRequestSchema, GetParametersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetParametersRouter = t.router({
  postXAmzTargetAmazonSSMGetParameters: t.procedure
    .input(Schema.toStandardSchemaV1(GetParametersRequestSchema))
    .output(Schema.toStandardSchemaV1(GetParametersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
