import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectionSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          state: v.string(),
          state__is_not: v.string(),
          mode: v.string(),
          mode__is_not: v.string(),
          name: v.string(),
          metro_area_network: v.string(),
          pop: v.string(),
          facility: v.string(),
          external_ref: v.string(),
        }),
      ),
    )
    .output(v.array(ConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
