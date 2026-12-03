import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateCertificateFromCsrResponseSchema,
  DescribeCertificateResponseSchema,
  ListCertificatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const certificatesRouter = t.router({
  getCertificates: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          marker: v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
          isAscendingOrder: v.boolean(),
        }),
      ),
    )
    .output(ListCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificates: t.procedure
    .input(
      v.object({
        setAsActive: v.optional(v.boolean()),
        certificateSigningRequest: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description('The certificate signing request (CSR).'),
        ),
      }),
    )
    .output(CreateCertificateFromCsrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificatesCertificateId: t.procedure
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      }),
    )
    .output(DescribeCertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCertificatesCertificateId: t.procedure
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        forceDelete: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCertificatesCertificateIdNewStatus: t.procedure
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        newStatus: v.picklist([
          'ACTIVE',
          'INACTIVE',
          'REVOKED',
          'PENDING_TRANSFER',
          'REGISTER_INACTIVE',
          'PENDING_ACTIVATION',
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
