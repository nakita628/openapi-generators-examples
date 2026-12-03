import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateElasticIpRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateElasticIp: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateElasticIpRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
