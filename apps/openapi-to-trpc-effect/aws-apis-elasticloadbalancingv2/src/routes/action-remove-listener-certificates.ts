import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveListenerCertificatesRouter = t.router({
  getActionRemoveListenerCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ListenerArn: Schema.String,
          Certificates: Schema.Array(CertificateSchema),
          Action: Schema.Literal('RemoveListenerCertificates'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveListenerCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RemoveListenerCertificates'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
