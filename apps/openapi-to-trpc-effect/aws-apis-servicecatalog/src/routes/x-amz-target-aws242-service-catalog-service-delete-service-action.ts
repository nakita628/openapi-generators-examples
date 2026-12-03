import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteServiceActionInputSchema, DeleteServiceActionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteServiceAction: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServiceActionInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteServiceActionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
