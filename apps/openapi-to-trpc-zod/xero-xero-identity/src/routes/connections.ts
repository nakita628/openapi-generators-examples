import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectionSchema } from '../components'

const t = initTRPC.create()

export const ConnectionsRouter = t.router({
  getConnections: t.procedure
    .input(z.object({ authEventId: z.uuid().exactOptional() }))
    .output(z.array(ConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
