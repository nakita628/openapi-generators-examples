import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ expand: z.string().exactOptional() }))
  .output(
    z.object({
      banks: z.array(ConnectorSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
  .input(z.object({ expand: z.string().exactOptional() }))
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
    z.object({
      id_category: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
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
    z.object({
      id_category: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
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
    z.object({
      id_bank: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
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
    z.object({
      id_connector: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      method: z.string().exactOptional(),
      n: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      occurences: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      source: z.string().exactOptional(),
      minutes_without_sync: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      connections: z.array(ConnectionSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    z.object({
      id_connector: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      connectorlogos: z.array(ConnectorLogoSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    z.object({
      id_connector: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      connectorlogos: z.array(ConnectorLogoSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    z.object({
      id_connector: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      connectorlogos: z.array(ConnectorLogoSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    z.object({
      id_connector: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      sources: z.array(ConnectorSourceSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    z.object({
      id_connector: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_connector_source: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      source_fields: z.array(ConnectorSourceFieldSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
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
    z.object({
      id_connector: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_source: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(ConnectorSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
