import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterCertificateResponseSchema,
  RegisterCertificateWithoutCAResponseSchema,
} from '../components'

const t = initTRPC.create()

export const certificateRouter = t.router({
  postCertificateRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setAsActive: Schema.optionalKey(Schema.Boolean),
          certificatePem: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'The PEM of a certificate.' }),
          caCertificatePem: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({ description: 'The PEM of a certificate.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE',
              'INACTIVE',
              'REVOKED',
              'PENDING_TRANSFER',
              'REGISTER_INACTIVE',
              'PENDING_ACTIVATION',
            ]).annotate({
              description:
                'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificateRegisterNoCa: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificatePem: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'The PEM of a certificate.' }),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE',
              'INACTIVE',
              'REVOKED',
              'PENDING_TRANSFER',
              'REGISTER_INACTIVE',
              'PENDING_ACTIVATION',
            ]).annotate({ description: 'The status of the register certificate request.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterCertificateWithoutCAResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
