import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetKeyPairRequestSchema, GetKeyPairResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128GetKeyPair: t.procedure
    .input(Schema.toStandardSchemaV1(GetKeyPairRequestSchema))
    .output(Schema.toStandardSchemaV1(GetKeyPairResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
