import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyListenerRouter = t.router({
  getActionModifyListener: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ListenerArn: Schema.String,
          Port: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
          ),
          Protocol: Schema.optionalKey(
            Schema.Literals(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
          ),
          SslPolicy: Schema.optionalKey(Schema.String),
          Certificates: Schema.optionalKey(Schema.Array(CertificateSchema)),
          DefaultActions: Schema.optionalKey(Schema.Array(ActionSchema)),
          AlpnPolicy: Schema.optionalKey(Schema.Array(AlpnPolicyValueSchema)),
          Action: Schema.Literal('ModifyListener'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyListener: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyListener'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
