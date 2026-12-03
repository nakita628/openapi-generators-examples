import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateBudgetFromResourceInputSchema,
  DisassociateBudgetFromResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateBudgetFromResourceInputSchema))
    .output(Schema.toStandardSchemaV1(DisassociateBudgetFromResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
