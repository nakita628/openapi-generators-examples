import { initTRPC, TRPCError } from '@trpc/server'
import { PutProtocolsListRequestSchema, PutProtocolsListResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutProtocolsListRouter = t.router({
  postXAmzTargetAWSFMS20180101PutProtocolsList: t.procedure
    .input(PutProtocolsListRequestSchema)
    .output(PutProtocolsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
