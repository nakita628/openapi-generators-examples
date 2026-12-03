import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterRdsDbInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterRdsDbInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterRdsDbInstance: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterRdsDbInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
