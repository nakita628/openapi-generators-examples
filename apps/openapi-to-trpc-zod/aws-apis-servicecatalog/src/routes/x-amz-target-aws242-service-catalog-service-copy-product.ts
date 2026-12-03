import { initTRPC, TRPCError } from '@trpc/server'
import { CopyProductInputSchema, CopyProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCopyProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCopyProduct: t.procedure
    .input(CopyProductInputSchema)
    .output(CopyProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
