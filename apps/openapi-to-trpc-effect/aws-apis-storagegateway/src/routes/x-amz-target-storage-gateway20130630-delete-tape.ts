import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTapeInputSchema, DeleteTapeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteTapeRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteTape: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTapeInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteTapeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
