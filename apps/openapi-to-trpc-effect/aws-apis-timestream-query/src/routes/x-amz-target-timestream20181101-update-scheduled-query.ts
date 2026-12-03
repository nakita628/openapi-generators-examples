import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateScheduledQueryRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101UpdateScheduledQueryRouter = t.router({
  postXAmzTargetTimestream20181101UpdateScheduledQuery: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateScheduledQueryRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
