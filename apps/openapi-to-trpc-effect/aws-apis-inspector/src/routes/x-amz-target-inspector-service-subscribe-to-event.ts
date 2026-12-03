import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubscribeToEventRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceSubscribeToEventRouter = t.router({
  postXAmzTargetInspectorServiceSubscribeToEvent: t.procedure
    .input(Schema.toStandardSchemaV1(SubscribeToEventRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
