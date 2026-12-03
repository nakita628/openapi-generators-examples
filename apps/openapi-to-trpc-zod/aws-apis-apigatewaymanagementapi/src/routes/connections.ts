import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnectionsConnectionId: t.procedure
    .input(z.object({ connectionId: z.string() }))
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connectionId: z.string(),
        Data: z
          .string()
          .max(131072)
          .meta({
            description: 'The data to be sent to the client specified by its connection id.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(z.object({ connectionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
