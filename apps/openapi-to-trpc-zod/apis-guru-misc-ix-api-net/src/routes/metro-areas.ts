import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetroAreaSchema } from '../components'

const t = initTRPC.create()

export const metroAreasRouter = t.router({
  getMetroAreas: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
      }),
    )
    .output(z.array(MetroAreaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetroAreasId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(z.array(MetroAreaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
