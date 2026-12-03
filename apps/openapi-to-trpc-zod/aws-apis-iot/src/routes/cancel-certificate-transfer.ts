import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cancelCertificateTransferRouter = t.router({
  patchCancelCertificateTransferCertificateId: t.procedure
    .input(
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
