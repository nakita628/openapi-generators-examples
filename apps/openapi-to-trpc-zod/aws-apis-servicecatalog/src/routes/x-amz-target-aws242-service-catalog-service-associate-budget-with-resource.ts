import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateBudgetWithResourceInputSchema,
  AssociateBudgetWithResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResource: t.procedure
    .input(AssociateBudgetWithResourceInputSchema)
    .output(AssociateBudgetWithResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
