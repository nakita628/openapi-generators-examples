import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterElasticIpRequestSchema, RegisterElasticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterElasticIp: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterElasticIpRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterElasticIpResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
