import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IsVpcPeeredRequestSchema, IsVpcPeeredResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128IsVpcPeeredRouter = t.router({
  postXAmzTargetLightsail20161128IsVpcPeered: t.procedure
    .input(Schema.toStandardSchemaV1(IsVpcPeeredRequestSchema))
    .output(Schema.toStandardSchemaV1(IsVpcPeeredResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
