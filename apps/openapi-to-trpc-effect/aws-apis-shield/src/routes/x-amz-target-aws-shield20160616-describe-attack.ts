import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAttackRequestSchema, DescribeAttackResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeAttackRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeAttack: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAttackRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAttackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
