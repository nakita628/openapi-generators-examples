import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const totalsRouter = t.router({
  getTotals: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
    .output(
      z.array(
        z.object({
          confirmed: z.int().exactOptional(),
          critical: z.int().exactOptional(),
          deaths: z.int().exactOptional(),
          lastChange: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
          recovered: z.int().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
