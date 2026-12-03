import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateProvisionedProductPlanInputSchema,
  CreateProvisionedProductPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlan: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProvisionedProductPlanInputSchema))
    .output(Schema.toStandardSchemaV1(CreateProvisionedProductPlanOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
