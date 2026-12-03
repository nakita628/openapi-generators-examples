import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PortSchema } from '../components'

const t = initTRPC.create()

export const portsRouter = t.router({
  getPorts: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        state: z.string().exactOptional(),
        state__is_not: z.string().exactOptional(),
        media_type: z.string().exactOptional(),
        pop: z.string().exactOptional(),
        name: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        device: z.string().exactOptional(),
        speed: z.string().exactOptional(),
        connection: z.string().exactOptional(),
      }),
    )
    .output(z.array(PortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(PortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
