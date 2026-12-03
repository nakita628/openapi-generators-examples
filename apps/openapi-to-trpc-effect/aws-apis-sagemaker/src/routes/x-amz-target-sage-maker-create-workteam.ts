import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkteamRequestSchema, CreateWorkteamResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateWorkteamRouter = t.router({
  postXAmzTargetSageMakerCreateWorkteam: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkteamRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWorkteamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
