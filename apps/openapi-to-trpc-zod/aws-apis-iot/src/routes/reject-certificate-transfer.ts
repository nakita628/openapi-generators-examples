import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rejectCertificateTransferRouter = t.router({
  patchRejectCertificateTransferCertificateId: t.procedure
    .input(
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        rejectReason: z
          .string()
          .regex(/[\s\S]*/)
          .max(128)
          .meta({ description: 'The reason the certificate transfer was rejected.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
