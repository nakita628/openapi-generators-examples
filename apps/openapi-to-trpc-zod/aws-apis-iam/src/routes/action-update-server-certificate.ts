import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateServerCertificateRouter = t.router({
  getActionUpdateServerCertificate: t.procedure
    .input(
      z.object({
        ServerCertificateName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        NewPath: z
          .string()
          .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
          .min(1)
          .max(512)
          .exactOptional(),
        NewServerCertificateName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        Action: z.literal('UpdateServerCertificate'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateServerCertificate: t.procedure
    .input(
      z.object({ Action: z.literal('UpdateServerCertificate'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
