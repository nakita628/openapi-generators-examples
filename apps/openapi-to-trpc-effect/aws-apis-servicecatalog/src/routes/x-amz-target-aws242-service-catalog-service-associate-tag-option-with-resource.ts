import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateTagOptionWithResourceInputSchema,
  AssociateTagOptionWithResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResource: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateTagOptionWithResourceInputSchema))
    .output(Schema.toStandardSchemaV1(AssociateTagOptionWithResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
