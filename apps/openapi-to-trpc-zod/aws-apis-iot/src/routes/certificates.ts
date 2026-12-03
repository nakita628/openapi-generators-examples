import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateCertificateFromCsrResponseSchema,
  DescribeCertificateResponseSchema,
  ListCertificatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const certificatesRouter = t.router({
  getCertificates: t.procedure
    .input(
      z.object({
        pageSize: z.int().min(1).max(250).exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
      }),
    )
    .output(ListCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificates: t.procedure
    .input(
      z.object({
        setAsActive: z.boolean().exactOptional(),
        certificateSigningRequest: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(4096)
          .meta({ description: 'The certificate signing request (CSR).' }),
      }),
    )
    .output(CreateCertificateFromCsrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificatesCertificateId: t.procedure
    .input(
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
      }),
    )
    .output(DescribeCertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCertificatesCertificateId: t.procedure
    .input(
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        forceDelete: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCertificatesCertificateIdNewStatus: t.procedure
    .input(
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        newStatus: z.enum([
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
