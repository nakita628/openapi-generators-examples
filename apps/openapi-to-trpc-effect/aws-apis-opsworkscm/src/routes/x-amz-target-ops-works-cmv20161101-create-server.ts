import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateServerRequestSchema, CreateServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101CreateServerRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101CreateServer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
