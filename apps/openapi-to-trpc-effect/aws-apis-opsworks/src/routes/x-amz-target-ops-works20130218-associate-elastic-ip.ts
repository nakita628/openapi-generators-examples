import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateElasticIpRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218AssociateElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218AssociateElasticIp: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateElasticIpRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
