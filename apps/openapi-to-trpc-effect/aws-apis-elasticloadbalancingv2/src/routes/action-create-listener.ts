import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateListenerRouter = t.router({
  getActionCreateListener: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerArn: Schema.String,
          Protocol: Schema.optionalKey(
            Schema.Literals(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
          ),
          Port: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
          ),
          SslPolicy: Schema.optionalKey(Schema.String),
          Certificates: Schema.optionalKey(Schema.Array(CertificateSchema)),
          DefaultActions: Schema.Array(ActionSchema),
          AlpnPolicy: Schema.optionalKey(Schema.Array(AlpnPolicyValueSchema)),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
          Action: Schema.Literal('CreateListener'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateListener: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateListener'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
