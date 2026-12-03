import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetroAreaSchema } from '../components'

const t = initTRPC.create()

export const metroAreasRouter = t.router({
  getMetroAreas: t.procedure
    .input(
      v.partial(
        v.object({ id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })) }),
      ),
    )
    .output(v.array(MetroAreaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetroAreasId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(v.array(MetroAreaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
