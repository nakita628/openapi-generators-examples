import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMLModelInputSchema, DeleteMLModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteMLModelRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteMLModel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMLModelInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteMLModelOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
