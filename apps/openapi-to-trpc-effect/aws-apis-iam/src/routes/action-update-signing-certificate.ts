import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionUpdateSigningCertificateRouter = t.router({
  getActionUpdateSigningCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+=,.@-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          CertificateId: Schema.String.check(
            Schema.isPattern(/[\w]+/),
            Schema.makeFilter((input) => [...input].length >= 24, {
              expected: 'a string of at least 24 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Status: Schema.Literals(['Active', 'Inactive']),
          Action: Schema.Literal('UpdateSigningCertificate'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateSigningCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateSigningCertificate'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
