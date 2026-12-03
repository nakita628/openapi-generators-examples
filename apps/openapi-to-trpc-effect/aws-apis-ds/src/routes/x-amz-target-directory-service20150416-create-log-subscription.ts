import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLogSubscriptionRequestSchema,
  CreateLogSubscriptionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateLogSubscriptionRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateLogSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLogSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLogSubscriptionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
