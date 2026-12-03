import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        providers: z.array(ConnectorSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorConnections: t.procedure
    .input(
      z.object({
        id_connector: z.int(),
        range: z.int().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        connections: z.array(ConnectionSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogos: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogosMain: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogosThumbnail: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        connectorlogos: z.array(ConnectorLogoSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSources: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        sources: z.array(ConnectorSourceSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSourcesIdConnectorSourceFields: t.procedure
    .input(
      z.object({
        id_connector: z.int(),
        id_connector_source: z.int(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        source_fields: z.array(ConnectorSourceFieldSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSourcesIdSource: t.procedure
    .input(
      z.object({ id_connector: z.int(), id_source: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ConnectorSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdProvider: t.procedure
    .input(z.object({ id_provider: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
