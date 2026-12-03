import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

export const getConnectors = os
  .route({
    method: 'GET',
    path: '/connectors',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get list of connectors',
    successDescription: 'connectors',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      connectors: v.array(ConnectorSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectors = os
  .route({
    method: 'POST',
    path: '/connectors',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Request a new connector',
    description: 'Send a request to add a new connector<br><br>',
    successDescription: 'Successful POST on Connector resource',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectors = os
  .route({
    method: 'PUT',
    path: '/connectors',
    tags: ['Banks'],
    summary: 'Enable/disable several connectors',
    successDescription: 'Successful PUT on Connector resource',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorsIdConnector = os
  .route({
    method: 'GET',
    path: '/connectors/{id_connector}',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get a connector',
    successDescription: 'Successful GET on Connector resource',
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
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorsIdConnector = os
  .route({
    method: 'PUT',
    path: '/connectors/{id_connector}',
    tags: ['Banks'],
    summary: 'Edit the provided connector',
    description: '<br><br>',
    successDescription: 'Successful PUT on Connector resource',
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
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorsIdConnectorLogos = os
  .route({
    method: 'GET',
    path: '/connectors/{id_connector}/logos',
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

export const postConnectorsIdConnectorLogos = os
  .route({
    method: 'POST',
    path: '/connectors/{id_connector}/logos',
    tags: ['Banks', 'Providers'],
    summary: 'Create a connector Logo',
    description:
      'This endpoint creates a connector logo. You can either pass a file to as a parameter to insert and link it with the connector or pass an id_file to link a connector with an existing file. Will fail if the file is already linked with that connector.<br><br>Form params: - id_file (integer): The id of the file to link with that connector. - img (string): Path to the image to link with that connector.<br><br>',
    successDescription: 'Successful POST on ConnectorLogo resource',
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
  .output(ConnectorLogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorsIdConnectorLogos = os
  .route({
    method: 'PUT',
    path: '/connectors/{id_connector}/logos',
    tags: ['Banks', 'Providers'],
    summary: 'Create or Update a connector Logo',
    description:
      'This endpoint creates or update a connector logo. This logo is a mapping between a file (/file route) and a connector (/connectors route) or a provider (/providers route).<br><br>Form params: - id_file (integer): The id of the file to link with that connector.<br><br>',
    successDescription: 'Successful PUT on ConnectorLogo resource',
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
  .output(ConnectorLogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorsIdConnectorLogosMain = os
  .route({
    method: 'GET',
    path: '/connectors/{id_connector}/logos/main',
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

export const getConnectorsIdConnectorLogosThumbnail = os
  .route({
    method: 'GET',
    path: '/connectors/{id_connector}/logos/thumbnail',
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

export const putConnectorsIdConnectorLogosIdLogo = os
  .route({
    method: 'PUT',
    path: '/connectors/{id_connector}/logos/{id_logo}',
    tags: ['Banks', 'Providers'],
    summary: 'Create or Update a connector Logo.',
    description:
      'This endpoint creates or update a connector logo. This logo is a mapping between a file (/file route) and a connector (/connectors route) or a provider (/providers route).<br><br>Form params: - id_file (integer): The id of the file to link with that connector.<br><br>',
    successDescription: 'Successful PUT on ConnectorLogo resource',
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
      id_logo: v.pipe(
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
  .output(ConnectorLogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectorsIdConnectorLogosIdLogo = os
  .route({
    method: 'DELETE',
    path: '/connectors/{id_connector}/logos/{id_logo}',
    tags: ['Banks', 'Providers'],
    summary: 'Delete a single Logo object.',
    successDescription: 'Successful DELETE on ConnectorLogo resource',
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
      id_logo: v.pipe(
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
  .output(ConnectorLogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorsIdConnectorSources = os
  .route({
    method: 'GET',
    path: '/connectors/{id_connector}/sources',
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

export const putConnectorsIdConnectorSources = os
  .route({
    method: 'PUT',
    path: '/connectors/{id_connector}/sources',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Edit several connector sources',
    successDescription: 'Successful PUT on ConnectorSource resource',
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
  .output(ConnectorSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorsIdConnectorSourcesIdConnectorSourceFields = os
  .route({
    method: 'GET',
    path: '/connectors/{id_connector}/sources/{id_connector_source}/fields',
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

export const getConnectorsIdConnectorSourcesIdSource = os
  .route({
    method: 'GET',
    path: '/connectors/{id_connector}/sources/{id_source}',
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

export const putConnectorsIdConnectorSourcesIdSource = os
  .route({
    method: 'PUT',
    path: '/connectors/{id_connector}/sources/{id_source}',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Edit the provided connector source',
    successDescription: 'Successful PUT on ConnectorSource resource',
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
