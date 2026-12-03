import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteKeyPairRequestSchema, DeleteKeyPairResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128DeleteKeyPair: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteKeyPairRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteKeyPairResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
