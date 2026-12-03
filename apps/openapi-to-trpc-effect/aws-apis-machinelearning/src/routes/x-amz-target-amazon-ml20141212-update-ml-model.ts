import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateMLModelInputSchema, UpdateMLModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212UpdateMLModelRouter = t.router({
  postXAmzTargetAmazonML20141212UpdateMLModel: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMLModelInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateMLModelOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
