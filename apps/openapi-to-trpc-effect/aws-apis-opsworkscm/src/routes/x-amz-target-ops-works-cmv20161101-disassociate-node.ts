import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateNodeRequestSchema, DisassociateNodeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DisassociateNodeRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DisassociateNode: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateNodeRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateNodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
