import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicyTypeNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerPolicyTypesRouter = t.router({
  getActionDescribeLoadBalancerPolicyTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PolicyTypeNames: Schema.optionalKey(Schema.Array(PolicyTypeNameSchema)),
          Action: Schema.Literal('DescribeLoadBalancerPolicyTypes'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerPolicyTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeLoadBalancerPolicyTypes'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
