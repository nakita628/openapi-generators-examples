import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateActivationRequestSchema, CreateActivationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateActivationRouter = t.router({
  postXAmzTargetAmazonSSMCreateActivation: t.procedure
    .input(Schema.toStandardSchemaV1(CreateActivationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateActivationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
