import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

const t = initTRPC.create()

export const connectorsRouter = t.router({
  getConnectors: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        connectors: v.array(ConnectorSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectors: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectors: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnector: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorsIdConnector: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorLogos: t.procedure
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
  putConnectorsIdConnectorLogos: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectorsIdConnectorLogos: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorLogosMain: t.procedure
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
  getConnectorsIdConnectorLogosThumbnail: t.procedure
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
  putConnectorsIdConnectorLogosIdLogo: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        id_logo: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorsIdConnectorLogosIdLogo: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        id_logo: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorSources: t.procedure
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
  putConnectorsIdConnectorSources: t.procedure
    .input(
      v.object({ id_connector: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(ConnectorSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorSourcesIdConnectorSourceFields: t.procedure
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
  getConnectorsIdConnectorSourcesIdSource: t.procedure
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
  putConnectorsIdConnectorSourcesIdSource: t.procedure
    .input(
      v.object({
        id_connector: v.pipe(v.number(), v.integer()),
        id_source: v.pipe(v.number(), v.integer()),
        expand: v.optional(v.string()),
      }),
    )
    .output(ConnectorSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
