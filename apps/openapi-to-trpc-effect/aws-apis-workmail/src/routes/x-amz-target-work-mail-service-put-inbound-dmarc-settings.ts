import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutInboundDmarcSettingsRequestSchema,
  PutInboundDmarcSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutInboundDmarcSettingsRouter = t.router({
  postXAmzTargetWorkMailServicePutInboundDmarcSettings: t.procedure
    .input(Schema.toStandardSchemaV1(PutInboundDmarcSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutInboundDmarcSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
