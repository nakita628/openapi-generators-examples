import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessPointPortSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerListenersRouter = t.router({
  getActionDeleteLoadBalancerListeners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          LoadBalancerPorts: Schema.Array(AccessPointPortSchema),
          Action: Schema.Literal('DeleteLoadBalancerListeners'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancerListeners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteLoadBalancerListeners'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
