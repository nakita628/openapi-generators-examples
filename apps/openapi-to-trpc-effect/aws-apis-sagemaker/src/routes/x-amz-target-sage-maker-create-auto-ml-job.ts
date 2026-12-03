import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAutoMLJobRequestSchema, CreateAutoMLJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAutoMLJobRouter = t.router({
  postXAmzTargetSageMakerCreateAutoMLJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAutoMLJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAutoMLJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
