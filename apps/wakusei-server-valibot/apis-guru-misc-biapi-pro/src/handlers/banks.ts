import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      banks: v.array(ConnectorSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
  .input(v.object({ expand: v.optional(v.string()) }))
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
    v.object({
      id_category: v.pipe(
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
    v.object({
      id_category: v.pipe(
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
    v.object({
      id_bank: v.pipe(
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
    v.object({
      id_connector: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      method: v.optional(v.string()),
      n: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      occurences: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      source: v.optional(v.string()),
      minutes_without_sync: v.optional(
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

export const getBanksIdConnectorSources = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/sources',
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

export const getBanksIdConnectorSourcesIdConnectorSourceFields = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/sources/{id_connector_source}/fields',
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

export const getBanksIdConnectorSourcesIdSource = os
  .route({
    method: 'GET',
    path: '/banks/{id_connector}/sources/{id_source}',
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
