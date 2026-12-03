import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteActivationRequestSchema, DeleteActivationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteActivationRouter = t.router({
  postXAmzTargetAmazonSSMDeleteActivation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteActivationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteActivationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
