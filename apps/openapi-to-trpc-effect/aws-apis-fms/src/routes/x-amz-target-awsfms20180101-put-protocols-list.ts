import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutProtocolsListRequestSchema, PutProtocolsListResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutProtocolsListRouter = t.router({
  postXAmzTargetAWSFMS20180101PutProtocolsList: t.procedure
    .input(Schema.toStandardSchemaV1(PutProtocolsListRequestSchema))
    .output(Schema.toStandardSchemaV1(PutProtocolsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
