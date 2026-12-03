import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWorkforceRequestSchema, DeleteWorkforceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteWorkforceRouter = t.router({
  postXAmzTargetSageMakerDeleteWorkforce: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWorkforceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteWorkforceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
