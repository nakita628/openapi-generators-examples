import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateServiceActionInputSchema, CreateServiceActionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateServiceActionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateServiceAction: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceActionInputSchema))
    .output(Schema.toStandardSchemaV1(CreateServiceActionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
