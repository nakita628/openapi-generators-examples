import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServerRequestSchema, UpdateServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101UpdateServerRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101UpdateServer: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServerRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
