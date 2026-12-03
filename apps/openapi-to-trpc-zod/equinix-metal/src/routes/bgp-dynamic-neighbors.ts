import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BgpDynamicNeighborSchema } from '../components'

const t = initTRPC.create()

export const bgpDynamicNeighborsRouter = t.router({
  getBgpDynamicNeighborsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(BgpDynamicNeighborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBgpDynamicNeighborsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(BgpDynamicNeighborSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
