import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConnectionSchema,
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

export const getProviders = os
  .route({
    method: 'GET',
    path: '/providers',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get list of connectors',
    successDescription: 'providers',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      providers: v.array(ConnectorSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersIdConnectorConnections = os
  .route({
    method: 'GET',
    path: '/providers/{id_connector}/connections',
    tags: ['Banks', 'Connections'],
    summary: "Get a random subset of provider's id_connection",
    description: 'By default, it selects a set of 3 connections.<br><br>',
    successDescription: 'connections',
  })
  .input(
    v.object({
      id_connector: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      range: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      connections: v.array(ConnectionSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersIdConnectorLogos = os
  .route({
    method: 'GET',
    path: '/providers/{id_connector}/logos',
    tags: ['Banks', 'Providers'],
    summary: 'Get all links to the files associated with this connector.',
    description: 'This endpoint returns all links to files associated with this connector.<br><br>',
    successDescription: 'connectorlogos',
  })
  .input(
    v.object({
      id_connector: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      connectorlogos: v.array(ConnectorLogoSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersIdConnectorLogosMain = os
  .route({
    method: 'GET',
    path: '/providers/{id_connector}/logos/main',
    tags: ['Banks', 'Providers'],
    summary: 'Get all links to the files associated with this connector.',
    description: 'This endpoint returns all links to files associated with this connector.<br><br>',
    successDescription: 'connectorlogos',
  })
  .input(
    v.object({
      id_connector: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      connectorlogos: v.array(ConnectorLogoSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersIdConnectorLogosThumbnail = os
  .route({
    method: 'GET',
    path: '/providers/{id_connector}/logos/thumbnail',
    tags: ['Banks', 'Providers'],
    summary: 'Get all links to the files associated with this connector.',
    description: 'This endpoint returns all links to files associated with this connector.<br><br>',
    successDescription: 'connectorlogos',
  })
  .input(
    v.object({
      id_connector: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      connectorlogos: v.array(ConnectorLogoSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersIdConnectorSources = os
  .route({
    method: 'GET',
    path: '/providers/{id_connector}/sources',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get list of connector sources',
    successDescription: 'sources',
  })
  .input(
    v.object({
      id_connector: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      sources: v.array(ConnectorSourceSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersIdConnectorSourcesIdConnectorSourceFields = os
  .route({
    method: 'GET',
    path: '/providers/{id_connector}/sources/{id_connector_source}/fields',
    tags: ['Connections', 'Banks'],
    summary: 'Get fields specific to a domain and a source',
    successDescription: 'source_fields',
  })
  .input(
    v.object({
      id_connector: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id_connector_source: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      source_fields: v.array(ConnectorSourceFieldSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersIdConnectorSourcesIdSource = os
  .route({
    method: 'GET',
    path: '/providers/{id_connector}/sources/{id_source}',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get the connector source',
    successDescription: 'Successful GET on ConnectorSource resource',
  })
  .input(
    v.object({
      id_connector: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id_source: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(ConnectorSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersIdProvider = os
  .route({
    method: 'GET',
    path: '/providers/{id_provider}',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get a connector',
    successDescription: 'Successful GET on Connector resource',
  })
  .input(
    v.object({
      id_provider: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
