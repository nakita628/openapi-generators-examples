import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionAddListenerCertificatesRouter = t.router({
  getActionAddListenerCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ListenerArn: Schema.String,
          Certificates: Schema.Array(CertificateSchema),
          Action: Schema.Literal('AddListenerCertificates'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddListenerCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AddListenerCertificates'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
