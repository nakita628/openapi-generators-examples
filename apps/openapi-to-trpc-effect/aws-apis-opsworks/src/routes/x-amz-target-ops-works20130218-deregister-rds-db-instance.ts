import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterRdsDbInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeregisterRdsDbInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218DeregisterRdsDbInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterRdsDbInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
