import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'expand?': type('string') }))
  .output(
    type({
      providers: type(ConnectorSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'range?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      connections: type(ConnectionSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      connectorlogos: type(ConnectorLogoSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      sources: type(ConnectorSourceSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_connector_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(
    type({
      source_fields: type(ConnectorSourceFieldSchema).array(),
      'total?': type('number').describe('total number of results'),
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
    type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id_source: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_provider: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
