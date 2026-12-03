import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCertificatesByCAResponseSchema } from '../components'

const t = initTRPC.create()

export const certificatesByCaRouter = t.router({
  getCertificatesByCaCaCertificateId: t.procedure
    .input(
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        pageSize: z.int().min(1).max(250).exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
      }),
    )
    .output(ListCertificatesByCAResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
