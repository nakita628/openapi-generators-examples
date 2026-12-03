import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnassignInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UnassignInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218UnassignInstance: t.procedure
    .input(Schema.toStandardSchemaV1(UnassignInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
