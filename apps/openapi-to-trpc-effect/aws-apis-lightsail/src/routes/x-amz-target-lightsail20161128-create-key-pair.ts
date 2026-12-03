import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateKeyPairRequestSchema, CreateKeyPairResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128CreateKeyPair: t.procedure
    .input(Schema.toStandardSchemaV1(CreateKeyPairRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateKeyPairResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
