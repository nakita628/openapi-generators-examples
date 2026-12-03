import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateNodeRequestSchema, AssociateNodeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101AssociateNodeRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101AssociateNode: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateNodeRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateNodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
