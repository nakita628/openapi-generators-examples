import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectionLogSchema, ConnectionSchema, ConnectionSourceSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsIdConnectionLogs: t.procedure
    .input(
      v.object({
        id_connection: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        period: v.optional(v.string()),
        id_user: v.optional(v.pipe(v.number(), v.integer())),
        id_connector: v.optional(v.pipe(v.number(), v.integer())),
        connector_uuid: v.optional(v.string()),
        error: v.optional(v.string()),
        id_source: v.optional(v.pipe(v.number(), v.integer())),
        id_max: v.optional(v.pipe(v.number(), v.integer())),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connectionlogs: v.array(ConnectionLogSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsIdConnectionSources: t.procedure
    .input(
      v.object({ id_connection: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        sources: v.array(ConnectionSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      v.object({
        id_connection: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        background: v.optional(v.boolean()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      v.object({
        id_connection: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        background: v.optional(v.boolean()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      v.object({
        id_connection: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
