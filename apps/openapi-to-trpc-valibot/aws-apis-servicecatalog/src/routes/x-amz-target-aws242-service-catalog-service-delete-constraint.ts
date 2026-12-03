import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConstraintInputSchema, DeleteConstraintOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteConstraintRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteConstraint: t.procedure
    .input(DeleteConstraintInputSchema)
    .output(DeleteConstraintOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
