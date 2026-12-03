import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetLoadBalancerListenerSSLCertificateRouter = t.router({
  getActionSetLoadBalancerListenerSSLCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          LoadBalancerPort: Schema.Number.check(Schema.isInt()),
          SSLCertificateId: Schema.String,
          Action: Schema.Literal('SetLoadBalancerListenerSSLCertificate'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerListenerSSLCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetLoadBalancerListenerSSLCertificate'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
