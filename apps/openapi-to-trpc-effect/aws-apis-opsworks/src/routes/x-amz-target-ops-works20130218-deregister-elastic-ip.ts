import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterElasticIpRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeregisterElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218DeregisterElasticIp: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterElasticIpRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
