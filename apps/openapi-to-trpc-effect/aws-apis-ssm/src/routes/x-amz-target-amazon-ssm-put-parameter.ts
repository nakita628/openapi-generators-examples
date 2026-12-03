import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutParameterRequestSchema, PutParameterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMPutParameterRouter = t.router({
  postXAmzTargetAmazonSSMPutParameter: t.procedure
    .input(Schema.toStandardSchemaV1(PutParameterRequestSchema))
    .output(Schema.toStandardSchemaV1(PutParameterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
