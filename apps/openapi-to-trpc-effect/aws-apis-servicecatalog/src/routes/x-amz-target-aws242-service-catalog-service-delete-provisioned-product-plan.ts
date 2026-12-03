import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteProvisionedProductPlanInputSchema,
  DeleteProvisionedProductPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlan: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProvisionedProductPlanInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteProvisionedProductPlanOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
