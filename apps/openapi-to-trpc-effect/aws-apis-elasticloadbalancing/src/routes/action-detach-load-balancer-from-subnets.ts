import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDetachLoadBalancerFromSubnetsRouter = t.router({
  getActionDetachLoadBalancerFromSubnets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          Subnets: Schema.Array(SubnetIdSchema),
          Action: Schema.Literal('DetachLoadBalancerFromSubnets'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachLoadBalancerFromSubnets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DetachLoadBalancerFromSubnets'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
