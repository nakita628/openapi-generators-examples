import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutInboundDmarcSettingsRequestSchema,
  PutInboundDmarcSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutInboundDmarcSettingsRouter = t.router({
  postXAmzTargetWorkMailServicePutInboundDmarcSettings: t.procedure
    .input(PutInboundDmarcSettingsRequestSchema)
    .output(PutInboundDmarcSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
