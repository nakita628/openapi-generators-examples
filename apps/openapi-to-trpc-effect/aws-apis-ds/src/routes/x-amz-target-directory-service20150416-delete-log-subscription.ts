import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteLogSubscriptionRequestSchema,
  DeleteLogSubscriptionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteLogSubscriptionRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteLogSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLogSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLogSubscriptionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
