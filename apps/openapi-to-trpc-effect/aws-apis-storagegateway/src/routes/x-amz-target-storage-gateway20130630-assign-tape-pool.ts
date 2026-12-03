import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssignTapePoolInputSchema, AssignTapePoolOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AssignTapePoolRouter = t.router({
  postXAmzTargetStorageGateway20130630AssignTapePool: t.procedure
    .input(Schema.toStandardSchemaV1(AssignTapePoolInputSchema))
    .output(Schema.toStandardSchemaV1(AssignTapePoolOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
