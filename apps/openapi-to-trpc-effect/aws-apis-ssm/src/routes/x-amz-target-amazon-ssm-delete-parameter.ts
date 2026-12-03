import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteParameterRequestSchema, DeleteParameterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteParameterRouter = t.router({
  postXAmzTargetAmazonSSMDeleteParameter: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteParameterRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteParameterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
