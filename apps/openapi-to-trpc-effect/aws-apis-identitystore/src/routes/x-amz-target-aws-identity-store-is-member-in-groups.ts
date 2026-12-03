import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IsMemberInGroupsRequestSchema, IsMemberInGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreIsMemberInGroupsRouter = t.router({
  postXAmzTargetAWSIdentityStoreIsMemberInGroups: t.procedure
    .input(Schema.toStandardSchemaV1(IsMemberInGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(IsMemberInGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
