import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectionSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        state: z.string().exactOptional(),
        state__is_not: z.string().exactOptional(),
        mode: z.string().exactOptional(),
        mode__is_not: z.string().exactOptional(),
        name: z.string().exactOptional(),
        metro_area_network: z.string().exactOptional(),
        pop: z.string().exactOptional(),
        facility: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
      }),
    )
    .output(z.array(ConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
