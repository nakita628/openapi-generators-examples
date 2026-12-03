import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTapePoolInputSchema, DeleteTapePoolOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteTapePoolRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteTapePool: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTapePoolInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteTapePoolOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
