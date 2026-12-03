import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteScheduledQueryRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DeleteScheduledQueryRouter = t.router({
  postXAmzTargetTimestream20181101DeleteScheduledQuery: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteScheduledQueryRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
