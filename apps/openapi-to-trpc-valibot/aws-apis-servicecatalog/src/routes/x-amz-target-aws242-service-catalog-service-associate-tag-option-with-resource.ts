import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateTagOptionWithResourceInputSchema,
  AssociateTagOptionWithResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResource: t.procedure
    .input(AssociateTagOptionWithResourceInputSchema)
    .output(AssociateTagOptionWithResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
