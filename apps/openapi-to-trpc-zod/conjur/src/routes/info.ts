import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      z.object({
        authenticators: z
          .object({
            installed: z.array(z.string()).exactOptional(),
            configured: z.array(z.string()).exactOptional(),
            enabled: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        configuration: z.object({}).exactOptional(),
        role: z.string().exactOptional(),
        container: z.string().exactOptional(),
        release: z.string().exactOptional(),
        version: z.string().exactOptional(),
        services: z.object({}).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
