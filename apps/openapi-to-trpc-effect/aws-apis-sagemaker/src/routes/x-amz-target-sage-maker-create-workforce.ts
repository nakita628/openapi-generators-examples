import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkforceRequestSchema, CreateWorkforceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateWorkforceRouter = t.router({
  postXAmzTargetSageMakerCreateWorkforce: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkforceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWorkforceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
