import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      z.object({
        status: z
          .literal('ok')
          .meta({ examples: ['ok'] })
          .exactOptional(),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-12-08T10:30:00.000Z'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
