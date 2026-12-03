import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectionLogSchema, ConnectionSchema, ConnectionSourceSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsIdConnectionLogs: t.procedure
    .input(
      z.object({
        id_connection: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_user: z.int().exactOptional(),
        id_connector: z.int().exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z.int().exactOptional(),
        id_max: z.int().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connectionlogs: z.array(ConnectionLogSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsIdConnectionSources: t.procedure
    .input(z.object({ id_connection: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        sources: z.array(ConnectionSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      z.object({
        id_connection: z.int(),
        id_source: z.int(),
        background: z.boolean().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      z.object({
        id_connection: z.int(),
        id_source: z.int(),
        background: z.boolean().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      z.object({ id_connection: z.int(), id_source: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
