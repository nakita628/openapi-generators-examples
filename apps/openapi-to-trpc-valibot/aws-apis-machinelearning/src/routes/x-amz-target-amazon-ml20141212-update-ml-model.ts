import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateMLModelInputSchema, UpdateMLModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212UpdateMLModelRouter = t.router({
  postXAmzTargetAmazonML20141212UpdateMLModel: t.procedure
    .input(UpdateMLModelInputSchema)
    .output(UpdateMLModelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
