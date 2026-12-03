import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEventRequestSchema, GetEventResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEventRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEvent: t.procedure
    .input(Schema.toStandardSchemaV1(GetEventRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEventResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
