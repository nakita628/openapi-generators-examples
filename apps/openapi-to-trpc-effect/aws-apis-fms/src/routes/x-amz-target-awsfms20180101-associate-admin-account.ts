import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateAdminAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101AssociateAdminAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101AssociateAdminAccount: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateAdminAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
