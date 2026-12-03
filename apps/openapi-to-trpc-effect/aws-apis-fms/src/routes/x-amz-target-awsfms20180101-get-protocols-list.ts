import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetProtocolsListRequestSchema, GetProtocolsListResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetProtocolsListRouter = t.router({
  postXAmzTargetAWSFMS20180101GetProtocolsList: t.procedure
    .input(Schema.toStandardSchemaV1(GetProtocolsListRequestSchema))
    .output(Schema.toStandardSchemaV1(GetProtocolsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
