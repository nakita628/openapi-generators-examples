import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateWorkteamRequestSchema, UpdateWorkteamResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateWorkteamRouter = t.router({
  postXAmzTargetSageMakerUpdateWorkteam: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWorkteamRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateWorkteamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
