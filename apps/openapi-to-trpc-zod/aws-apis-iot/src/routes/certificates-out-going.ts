import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOutgoingCertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const certificatesOutGoingRouter = t.router({
  getCertificatesOutGoing: t.procedure
    .input(
      z.object({
        pageSize: z.int().min(1).max(250).exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
      }),
    )
    .output(ListOutgoingCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
