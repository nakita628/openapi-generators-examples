import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateConnectionRequestSchema, UpdateConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsUpdateConnectionRouter = t.router({
  postXAmzTargetAWSEventsUpdateConnection: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
