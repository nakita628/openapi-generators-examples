import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeauthorizeConnectionRequestSchema,
  DeauthorizeConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeauthorizeConnectionRouter = t.router({
  postXAmzTargetAWSEventsDeauthorizeConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DeauthorizeConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeauthorizeConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
