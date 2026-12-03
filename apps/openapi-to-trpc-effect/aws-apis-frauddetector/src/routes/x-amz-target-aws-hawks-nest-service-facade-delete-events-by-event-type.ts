import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEventsByEventTypeRequestSchema,
  DeleteEventsByEventTypeResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventType: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEventsByEventTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEventsByEventTypeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
