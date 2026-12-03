import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTagOptionInputSchema, DeleteTagOptionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteTagOption: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTagOptionInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteTagOptionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
