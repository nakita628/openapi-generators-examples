import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateModelInputSchema, CreateModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelRouter = t.router({
  postXAmzTargetSageMakerCreateModel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelInputSchema))
    .output(Schema.toStandardSchemaV1(CreateModelOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
