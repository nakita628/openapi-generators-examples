import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateSigningCertificateRouter = t.router({
  getActionUpdateSigningCertificate: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        CertificateId: z.string().regex(/[\w]+/).min(24).max(128),
        Status: z.enum(['Active', 'Inactive']),
        Action: z.literal('UpdateSigningCertificate'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateSigningCertificate: t.procedure
    .input(
      z.object({ Action: z.literal('UpdateSigningCertificate'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
