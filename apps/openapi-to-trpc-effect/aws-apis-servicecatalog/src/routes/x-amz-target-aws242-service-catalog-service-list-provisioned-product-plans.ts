import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListProvisionedProductPlansInputSchema,
  ListProvisionedProductPlansOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlans: t.procedure
    .input(Schema.toStandardSchemaV1(ListProvisionedProductPlansInputSchema))
    .output(Schema.toStandardSchemaV1(ListProvisionedProductPlansOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
