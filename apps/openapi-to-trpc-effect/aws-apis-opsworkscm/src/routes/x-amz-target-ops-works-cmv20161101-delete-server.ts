import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteServerRequestSchema, DeleteServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DeleteServerRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DeleteServer: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServerRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
