import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnsubscribeFromEventRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceUnsubscribeFromEventRouter = t.router({
  postXAmzTargetInspectorServiceUnsubscribeFromEvent: t.procedure
    .input(Schema.toStandardSchemaV1(UnsubscribeFromEventRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
