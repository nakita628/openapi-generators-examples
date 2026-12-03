import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConnectionSchema,
  ConnectorCategorySchema,
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

export const getBanks = os
  .route({
    method: 'GET',
    path: '/banks',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get list of connectors',
    successDescription: 'banks',
  })
  .input(type({ 'expand?': type('string') }))
  .output(
    type({
      banks: type(ConnectorSchema).array(),
      'total?': type('number').describe('total number of results'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBanksCategories = os
  .route({
    method: 'POST',
    path: '/banks/categories',
    tags: ['Banks'],
    summary: 'Create bank categories',
    description: 'It requires the name of the category to be created<br><br>',
    successDescription: 'Successful POST on ConnectorCategory resource',
  })
  .input(type({ 'expand?': type('string') }))
  .output(ConnectorCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBanksCategoriesIdCategory = os
  .route({
    method: 'POST',
    path: '/banks/categories/{id_category}',
    tags: ['Banks'],
    summary: 'Edit a bank categories',
    description: 'Edit the name for the supplied category.<br><br>',
    successDescription: 'Successful POST on ConnectorCategory resource',
  })
  .input(
    type({
      id_category: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(ConnectorCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBanksCategoriesIdCategory = os
  .route({
    method: 'DELETE',
    path: '/banks/categories/{id_category}',
    tags: ['Banks'],
    summary: 'Delete the supplied category',
    successDescription: 'Successful DELETE on ConnectorCategory resource',
  })
  .input(
    type({
      id_category: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(ConnectorCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBanksIdBank = os
  .route({
    method: 'GET',
    path: '/banks/{id_bank}',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get a connector',
    successDescription: 'Successful GET on Connector resource',
  })
  .input(
    type({
      id_bank: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBanksIdConnectorConnections = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/connections',
    tags: ['Banks', 'Connections'],
    summary:
      'Get a subset of id_connection for a given bank. Different selection methode are possible',
    description:
      "By default, it selects a set of 3 connections with the 'diversity' method<br><br>",
    successDescription: 'connections',
  })
  .input(
    type({
      id_connector: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'method?': type('string'),
      'n?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'occurences?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type('string'),
      'minutes_without_sync?': type('string').pipe((data, ctx) => {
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

export const getBanksIdConnectorLogos = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/logos',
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

export const getBanksIdConnectorLogosMain = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/logos/main',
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

export const getBanksIdConnectorLogosThumbnail = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/logos/thumbnail',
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

export const getBanksIdConnectorSources = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/sources',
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

export const getBanksIdConnectorSourcesIdConnectorSourceFields = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/sources/{id_connector_source}/fields',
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

export const getBanksIdConnectorSourcesIdSource = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/sources/{id_source}',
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
