import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelRetrievalInputSchema, CancelRetrievalOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CancelRetrievalRouter = t.router({
  postXAmzTargetStorageGateway20130630CancelRetrieval: t.procedure
    .input(Schema.toStandardSchemaV1(CancelRetrievalInputSchema))
    .output(Schema.toStandardSchemaV1(CancelRetrievalOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
