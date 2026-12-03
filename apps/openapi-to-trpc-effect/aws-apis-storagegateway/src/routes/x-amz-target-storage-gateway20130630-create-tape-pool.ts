import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTapePoolInputSchema, CreateTapePoolOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateTapePoolRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateTapePool: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTapePoolInputSchema))
    .output(Schema.toStandardSchemaV1(CreateTapePoolOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
