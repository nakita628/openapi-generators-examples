import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWorkteamRequestSchema, DeleteWorkteamResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteWorkteamRouter = t.router({
  postXAmzTargetSageMakerDeleteWorkteam: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWorkteamRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteWorkteamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
