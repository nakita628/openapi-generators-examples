import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      z.object({
        authenticators: z
          .object({
            configured: z.array(z.string()).exactOptional(),
            enabled: z.array(z.string()).exactOptional(),
            installed: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        configuration: z.object({}).exactOptional(),
        container: z.string().exactOptional(),
        release: z.string().exactOptional(),
        role: z.string().exactOptional(),
        services: z.object({}).exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
