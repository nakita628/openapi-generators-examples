import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PortSchema } from '../components'

const t = initTRPC.create()

export const portsRouter = t.router({
  getPorts: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          state: v.string(),
          state__is_not: v.string(),
          media_type: v.string(),
          pop: v.string(),
          name: v.string(),
          external_ref: v.string(),
          device: v.string(),
          speed: v.string(),
          connection: v.string(),
        }),
      ),
    )
    .output(v.array(PortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(PortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
