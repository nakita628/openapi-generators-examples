import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateMLModelInputSchema, CreateMLModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateMLModelRouter = t.router({
  postXAmzTargetAmazonML20141212CreateMLModel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMLModelInputSchema))
    .output(Schema.toStandardSchemaV1(CreateMLModelOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
