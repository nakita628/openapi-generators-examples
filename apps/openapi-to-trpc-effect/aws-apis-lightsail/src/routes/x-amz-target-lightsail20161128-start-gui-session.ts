import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartGUISessionRequestSchema, StartGUISessionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StartGUISessionRouter = t.router({
  postXAmzTargetLightsail20161128StartGUISession: t.procedure
    .input(Schema.toStandardSchemaV1(StartGUISessionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartGUISessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
