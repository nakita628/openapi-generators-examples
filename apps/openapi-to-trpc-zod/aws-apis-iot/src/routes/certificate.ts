import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  RegisterCertificateResponseSchema,
  RegisterCertificateWithoutCAResponseSchema,
} from '../components'

const t = initTRPC.create()

export const certificateRouter = t.router({
  postCertificateRegister: t.procedure
    .input(
      z.object({
        setAsActive: z.boolean().exactOptional(),
        certificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' }),
        caCertificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' })
          .exactOptional(),
        status: z
          .enum([
            'ACTIVE',
            'INACTIVE',
            'REVOKED',
            'PENDING_TRANSFER',
            'REGISTER_INACTIVE',
            'PENDING_ACTIVATION',
          ])
          .meta({
            description:
              'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(RegisterCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificateRegisterNoCa: t.procedure
    .input(
      z.object({
        certificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' }),
        status: z
          .enum([
            'ACTIVE',
            'INACTIVE',
            'REVOKED',
            'PENDING_TRANSFER',
            'REGISTER_INACTIVE',
            'PENDING_ACTIVATION',
          ])
          .meta({ description: 'The status of the register certificate request.' })
          .exactOptional(),
      }),
    )
    .output(RegisterCertificateWithoutCAResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
