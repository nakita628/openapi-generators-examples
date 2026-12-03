import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicyAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerPolicyRouter = t.router({
  getActionCreateLoadBalancerPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          PolicyName: Schema.String,
          PolicyTypeName: Schema.String,
          PolicyAttributes: Schema.optionalKey(Schema.Array(PolicyAttributeSchema)),
          Action: Schema.Literal('CreateLoadBalancerPolicy'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancerPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateLoadBalancerPolicy'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
