import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PositionSchema } from '../components'

const t = initTRPC.create()

export const positionsRouter = t.router({
  getPositions: t.procedure
    .input(
      z.object({
        deviceId: z.int().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        id: z.int().exactOptional(),
      }),
    )
    .output(z.array(PositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
