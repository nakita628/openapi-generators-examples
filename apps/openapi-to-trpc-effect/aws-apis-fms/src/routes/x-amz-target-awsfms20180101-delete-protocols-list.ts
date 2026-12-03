import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProtocolsListRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeleteProtocolsListRouter = t.router({
  postXAmzTargetAWSFMS20180101DeleteProtocolsList: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProtocolsListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
