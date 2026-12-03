import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteParametersRequestSchema, DeleteParametersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteParametersRouter = t.router({
  postXAmzTargetAmazonSSMDeleteParameters: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteParametersRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteParametersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
