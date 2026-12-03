import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExecuteProvisionedProductPlanInputSchema,
  ExecuteProvisionedProductPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlan: t.procedure
    .input(Schema.toStandardSchemaV1(ExecuteProvisionedProductPlanInputSchema))
    .output(Schema.toStandardSchemaV1(ExecuteProvisionedProductPlanOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
