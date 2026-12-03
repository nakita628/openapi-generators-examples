import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LoadBalancerAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyLoadBalancerAttributesRouter = t.router({
  getActionModifyLoadBalancerAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerArn: Schema.String,
          Attributes: Schema.Array(LoadBalancerAttributeSchema).check(Schema.isMaxLength(20)),
          Action: Schema.Literal('ModifyLoadBalancerAttributes'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLoadBalancerAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyLoadBalancerAttributes'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
