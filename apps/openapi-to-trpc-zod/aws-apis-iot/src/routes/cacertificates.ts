import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCACertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const cacertificatesRouter = t.router({
  getCacertificates: t.procedure
    .input(
      z.object({
        pageSize: z.int().min(1).max(250).exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36)
          .exactOptional(),
      }),
    )
    .output(ListCACertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
