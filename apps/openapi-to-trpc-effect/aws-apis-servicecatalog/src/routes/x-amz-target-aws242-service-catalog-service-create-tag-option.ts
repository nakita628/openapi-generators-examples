import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTagOptionInputSchema, CreateTagOptionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateTagOption: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTagOptionInputSchema))
    .output(Schema.toStandardSchemaV1(CreateTagOptionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
