import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalytics: t.procedure
    .input(
      z.object({
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        label: z.string().exactOptional(),
        subaccounts: z.string().exactOptional(),
        group_by: z.enum(['date', 'label', 'subaccount', 'country']).exactOptional(),
      }),
    )
    .output(
      z.object({
        date: z.string().exactOptional(),
        direct: z.int().exactOptional(),
        economy: z.int().exactOptional(),
        hlr: z.int().exactOptional(),
        inbound: z.int().exactOptional(),
        mnp: z.int().exactOptional(),
        usage_eur: z.float32().exactOptional(),
        voice: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
