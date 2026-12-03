import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteScheduledActionRequestSchema,
  DeleteScheduledActionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServiceDeleteScheduledActionRouter = t.router({
  postXAmzTargetAnyScaleFrontendServiceDeleteScheduledAction: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteScheduledActionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteScheduledActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
