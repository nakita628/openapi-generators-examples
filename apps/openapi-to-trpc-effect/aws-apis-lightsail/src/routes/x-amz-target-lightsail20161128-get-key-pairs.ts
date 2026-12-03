import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetKeyPairsRequestSchema, GetKeyPairsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetKeyPairsRouter = t.router({
  postXAmzTargetLightsail20161128GetKeyPairs: t.procedure
    .input(Schema.toStandardSchemaV1(GetKeyPairsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetKeyPairsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
