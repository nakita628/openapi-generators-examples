import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestoreServerRequestSchema, RestoreServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101RestoreServerRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101RestoreServer: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreServerRequestSchema))
    .output(Schema.toStandardSchemaV1(RestoreServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
