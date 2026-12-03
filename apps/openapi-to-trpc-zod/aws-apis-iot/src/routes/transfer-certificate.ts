import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TransferCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const transferCertificateRouter = t.router({
  patchTransferCertificateCertificateIdTargetAwsAccount: t.procedure
    .input(
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        targetAwsAccount: z
          .string()
          .regex(/[0-9]+/)
          .length(12),
        transferMessage: z
          .string()
          .regex(/[\s\S]*/)
          .max(128)
          .meta({ description: 'The transfer message.' })
          .exactOptional(),
      }),
    )
    .output(TransferCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
