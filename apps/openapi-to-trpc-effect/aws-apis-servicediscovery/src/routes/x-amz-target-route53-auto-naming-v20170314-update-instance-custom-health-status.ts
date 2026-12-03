import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateInstanceCustomHealthStatusRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateInstanceCustomHealthStatusRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
