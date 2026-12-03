import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RegisterCertificateResponseSchema,
  RegisterCertificateWithoutCAResponseSchema,
} from '../components'

const t = initTRPC.create()

export const certificateRouter = t.router({
  postCertificateRegister: t.procedure
    .input(
      v.object({
        setAsActive: v.optional(v.boolean()),
        certificatePem: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description('The PEM of a certificate.'),
        ),
        caCertificatePem: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
            v.description('The PEM of a certificate.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'ACTIVE',
              'INACTIVE',
              'REVOKED',
              'PENDING_TRANSFER',
              'REGISTER_INACTIVE',
              'PENDING_ACTIVATION',
            ]),
            v.description(
              'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
            ),
          ),
        ),
      }),
    )
    .output(RegisterCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificateRegisterNoCa: t.procedure
    .input(
      v.object({
        certificatePem: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description('The PEM of a certificate.'),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'ACTIVE',
              'INACTIVE',
              'REVOKED',
              'PENDING_TRANSFER',
              'REGISTER_INACTIVE',
              'PENDING_ACTIVATION',
            ]),
            v.description('The status of the register certificate request.'),
          ),
        ),
      }),
    )
    .output(RegisterCertificateWithoutCAResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
