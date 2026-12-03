import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateElasticIpRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DisassociateElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218DisassociateElasticIp: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateElasticIpRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
