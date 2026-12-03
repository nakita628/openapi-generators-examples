import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CopyProductInputSchema, CopyProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCopyProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCopyProduct: t.procedure
    .input(Schema.toStandardSchemaV1(CopyProductInputSchema))
    .output(Schema.toStandardSchemaV1(CopyProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
