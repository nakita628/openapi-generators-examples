import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEventBusRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteEventBusRouter = t.router({
  postXAmzTargetAWSEventsDeleteEventBus: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEventBusRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
