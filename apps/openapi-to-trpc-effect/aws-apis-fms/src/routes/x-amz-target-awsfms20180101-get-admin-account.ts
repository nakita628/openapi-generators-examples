import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAdminAccountRequestSchema, GetAdminAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetAdminAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101GetAdminAccount: t.procedure
    .input(Schema.toStandardSchemaV1(GetAdminAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAdminAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
