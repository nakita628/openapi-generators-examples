import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUploadSigningCertificateRouter = t.router({
  getActionUploadSigningCertificate: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        CertificateBody: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(16384),
        Action: z.literal('UploadSigningCertificate'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUploadSigningCertificate: t.procedure
    .input(
      z.object({ Action: z.literal('UploadSigningCertificate'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
