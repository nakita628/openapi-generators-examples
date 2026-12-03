import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTagOptionInputSchema, UpdateTagOptionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateTagOption: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTagOptionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateTagOptionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
