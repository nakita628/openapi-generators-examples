import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAttackRequestSchema, DescribeAttackResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeAttackRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeAttack: t.procedure
    .input(DescribeAttackRequestSchema)
    .output(DescribeAttackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
