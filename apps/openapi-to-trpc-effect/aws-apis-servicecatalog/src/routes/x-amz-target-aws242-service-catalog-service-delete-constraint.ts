import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConstraintInputSchema, DeleteConstraintOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteConstraintRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteConstraint: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConstraintInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteConstraintOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
