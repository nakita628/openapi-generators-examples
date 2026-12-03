import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnectionsConnectionId: t.procedure
    .input(v.object({ connectionId: v.string() }))
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionId: t.procedure
    .input(
      v.object({
        connectionId: v.string(),
        Data: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(131072)),
          v.description('The data to be sent to the client specified by its connection id.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(v.object({ connectionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
