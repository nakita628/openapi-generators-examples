import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateBudgetWithResourceInputSchema,
  AssociateBudgetWithResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResource: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateBudgetWithResourceInputSchema))
    .output(Schema.toStandardSchemaV1(AssociateBudgetWithResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
