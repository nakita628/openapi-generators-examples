import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServiceActionInputSchema, UpdateServiceActionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateServiceAction: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceActionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceActionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
