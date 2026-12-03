import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutAdminAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutAdminAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101PutAdminAccount: t.procedure
    .input(Schema.toStandardSchemaV1(PutAdminAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
