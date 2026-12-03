import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopGUISessionRequestSchema, StopGUISessionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StopGUISessionRouter = t.router({
  postXAmzTargetLightsail20161128StopGUISession: t.procedure
    .input(Schema.toStandardSchemaV1(StopGUISessionRequestSchema))
    .output(Schema.toStandardSchemaV1(StopGUISessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
