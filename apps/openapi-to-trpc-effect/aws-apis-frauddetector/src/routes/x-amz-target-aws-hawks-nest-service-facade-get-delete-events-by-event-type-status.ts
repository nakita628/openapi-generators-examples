import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDeleteEventsByEventTypeStatusRequestSchema,
  GetDeleteEventsByEventTypeStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeleteEventsByEventTypeStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDeleteEventsByEventTypeStatusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
