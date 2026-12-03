import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateConstraintInputSchema, CreateConstraintOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateConstraintRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateConstraint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConstraintInputSchema))
    .output(Schema.toStandardSchemaV1(CreateConstraintOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
