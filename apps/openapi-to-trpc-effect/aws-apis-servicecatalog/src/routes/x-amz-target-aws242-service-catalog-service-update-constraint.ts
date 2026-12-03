import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateConstraintInputSchema, UpdateConstraintOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateConstraintRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateConstraint: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConstraintInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateConstraintOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
