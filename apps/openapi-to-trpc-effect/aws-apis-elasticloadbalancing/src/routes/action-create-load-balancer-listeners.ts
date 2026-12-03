import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListenerSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerListenersRouter = t.router({
  getActionCreateLoadBalancerListeners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          Listeners: Schema.Array(ListenerSchema),
          Action: Schema.Literal('CreateLoadBalancerListeners'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancerListeners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateLoadBalancerListeners'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
