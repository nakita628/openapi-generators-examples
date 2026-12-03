import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateWorkforceRequestSchema, UpdateWorkforceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateWorkforceRouter = t.router({
  postXAmzTargetSageMakerUpdateWorkforce: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWorkforceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateWorkforceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
