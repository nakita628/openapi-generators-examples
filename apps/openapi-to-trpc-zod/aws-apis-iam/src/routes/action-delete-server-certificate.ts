import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteServerCertificateRouter = t.router({
  getActionDeleteServerCertificate: t.procedure
    .input(
      z.object({
        ServerCertificateName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Action: z.literal('DeleteServerCertificate'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteServerCertificate: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteServerCertificate'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
