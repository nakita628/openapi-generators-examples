import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRdsDbInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateRdsDbInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateRdsDbInstance: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRdsDbInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
