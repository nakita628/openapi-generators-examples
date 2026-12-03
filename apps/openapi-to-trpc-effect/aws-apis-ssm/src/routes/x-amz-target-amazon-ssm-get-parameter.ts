import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetParameterRequestSchema, GetParameterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetParameterRouter = t.router({
  postXAmzTargetAmazonSSMGetParameter: t.procedure
    .input(Schema.toStandardSchemaV1(GetParameterRequestSchema))
    .output(Schema.toStandardSchemaV1(GetParameterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
