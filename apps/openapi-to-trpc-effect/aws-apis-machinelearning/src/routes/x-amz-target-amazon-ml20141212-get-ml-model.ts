import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMLModelInputSchema, GetMLModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212GetMLModelRouter = t.router({
  postXAmzTargetAmazonML20141212GetMLModel: t.procedure
    .input(Schema.toStandardSchemaV1(GetMLModelInputSchema))
    .output(Schema.toStandardSchemaV1(GetMLModelOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
