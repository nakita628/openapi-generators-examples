import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectionCollectionSchema, ConnectionSchema, ConnectionTestSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
      }),
    )
    .output(ConnectionCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(ConnectionSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsTest: t.procedure
    .input(ConnectionSchema)
    .output(ConnectionTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(v.object({ connection_id: v.string() }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(v.object({ connection_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      v.object({
        connection_id: v.string(),
        update_mask: v.optional(v.array(v.string())),
        body: ConnectionSchema,
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
