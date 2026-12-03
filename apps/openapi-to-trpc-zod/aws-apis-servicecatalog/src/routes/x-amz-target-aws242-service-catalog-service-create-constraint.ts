import { initTRPC, TRPCError } from '@trpc/server'
import { CreateConstraintInputSchema, CreateConstraintOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateConstraintRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateConstraint: t.procedure
    .input(CreateConstraintInputSchema)
    .output(CreateConstraintOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
