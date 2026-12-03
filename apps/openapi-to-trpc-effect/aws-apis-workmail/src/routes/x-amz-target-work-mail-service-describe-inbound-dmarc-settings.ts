import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeInboundDmarcSettingsRequestSchema,
  DescribeInboundDmarcSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeInboundDmarcSettingsRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeInboundDmarcSettings: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeInboundDmarcSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeInboundDmarcSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
