import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConnectionSchema,
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        providers: v.array(ConnectorSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorConnections: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        range: v.optional(v.pipe(v.number(), v.integer())),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        connections: v.array(ConnectionSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogos: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogosMain: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogosThumbnail: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        connectorlogos: v.array(ConnectorLogoSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSources: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        sources: v.array(ConnectorSourceSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSourcesIdConnectorSourceFields: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        id_connector_source: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        source_fields: v.array(ConnectorSourceFieldSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSourcesIdSource: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectorSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdProvider: t.procedure
    .input(
      v.object({ id_provider: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
