import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

const t = initTRPC.create()

export const connectorsRouter = t.router({
  getConnectors: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        connectors: z.array(ConnectorSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectors: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectors: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnector: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorsIdConnector: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorLogos: t.procedure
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
  putConnectorsIdConnectorLogos: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectorsIdConnectorLogos: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorLogosMain: t.procedure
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
  getConnectorsIdConnectorLogosThumbnail: t.procedure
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
  putConnectorsIdConnectorLogosIdLogo: t.procedure
    .input(
      z.object({ id_connector: z.int(), id_logo: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorsIdConnectorLogosIdLogo: t.procedure
    .input(
      z.object({ id_connector: z.int(), id_logo: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorSources: t.procedure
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
  putConnectorsIdConnectorSources: t.procedure
    .input(z.object({ id_connector: z.int(), expand: z.string().exactOptional() }))
    .output(ConnectorSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorSourcesIdConnectorSourceFields: t.procedure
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
  getConnectorsIdConnectorSourcesIdSource: t.procedure
    .input(
      z.object({ id_connector: z.int(), id_source: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ConnectorSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorsIdConnectorSourcesIdSource: t.procedure
    .input(
      z.object({ id_connector: z.int(), id_source: z.int(), expand: z.string().exactOptional() }),
    )
    .output(ConnectorSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
