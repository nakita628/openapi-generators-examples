import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCertificateFromCsrResponseSchema,
  DescribeCertificateResponseSchema,
  ListCertificatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const certificatesRouter = t.router({
  getCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/]+={0,2}/),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          isAscendingOrder: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCertificatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setAsActive: Schema.optionalKey(Schema.Boolean),
          certificateSigningRequest: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({ description: 'The certificate signing request (CSR).' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCertificateFromCsrResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificatesCertificateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String.check(
            Schema.isPattern(/(0x)?[a-fA-F0-9]+/),
            Schema.makeFilter((input) => [...input].length === 64, {
              expected: 'a string of 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeCertificateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCertificatesCertificateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String.check(
            Schema.isPattern(/(0x)?[a-fA-F0-9]+/),
            Schema.makeFilter((input) => [...input].length === 64, {
              expected: 'a string of 64 characters',
            }),
          ),
          forceDelete: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCertificatesCertificateIdNewStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String.check(
            Schema.isPattern(/(0x)?[a-fA-F0-9]+/),
            Schema.makeFilter((input) => [...input].length === 64, {
              expected: 'a string of 64 characters',
            }),
          ),
          newStatus: Schema.Literals([
            'ACTIVE',
            'INACTIVE',
            'REVOKED',
            'PENDING_TRANSFER',
            'REGISTER_INACTIVE',
            'PENDING_ACTIVATION',
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
