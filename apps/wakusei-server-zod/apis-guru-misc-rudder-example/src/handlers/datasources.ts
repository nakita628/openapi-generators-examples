import { os } from '@orpc/server'
import * as z from 'zod'
import { DatasourceSchema } from '../components'

export const getDatasources = os
  .route({
    method: 'GET',
    path: '/datasources',
    tags: ['🧩 Data sources'],
    summary: 'List all data sources',
    description: 'Get the configuration of all present data sources',
    successDescription: 'Data sources information',
  })
  .output(
    z.object({
      action: z.literal('getAllDataSources').meta({ description: 'The id of the action' }),
      data: z.object({ datasources: z.array(DatasourceSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatasources = os
  .route({
    method: 'PUT',
    path: '/datasources',
    tags: ['🧩 Data sources'],
    summary: 'Create a data source',
    description: 'Create a new data source',
  })
  .input(DatasourceSchema)
  .output(
    z.object({
      action: z.literal('createDataSource').meta({ description: 'The id of the action' }),
      data: z
        .object({ datasources: z.array(DatasourceSchema) })
        .meta({ description: 'Information about the data sources' }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasourcesReload = os
  .route({
    method: 'POST',
    path: '/datasources/reload',
    tags: ['🧩 Data sources'],
    summary: 'Update properties from data sources',
    description: 'Update properties from all data source on all nodes. The call is asynchronous.',
    successDescription: 'Data source reloaded',
  })
  .output(
    z.object({
      action: z
        .literal('ReloadAllDatasourcesAllNodes')
        .meta({ description: 'The id of the action' }),
      data: z
        .string()
        .meta({
          examples: ['Data for all nodes, for all configured data sources are going to be updated'],
        }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasourcesReloadDatasourceId = os
  .route({
    method: 'POST',
    path: '/datasources/reload/{datasourceId}',
    tags: ['🧩 Data sources'],
    summary: 'Update properties from data sources',
    description: 'Update properties from all data source on all nodes. The call is asynchronous.',
    successDescription: 'Data source reloaded',
  })
  .input(z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }))
  .output(
    z.object({
      action: z
        .literal('ReloadOneDatasourceAllNodes')
        .meta({ description: 'The id of the action' }),
      data: z
        .string()
        .meta({
          examples: [
            "Data for all nodes, for the 'test-data-source' data source are going to be updated",
          ],
        }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasourcesDatasourceId = os
  .route({
    method: 'GET',
    path: '/datasources/{datasourceId}',
    tags: ['🧩 Data sources'],
    summary: 'Get data source configuration',
    description: 'Get the configuration of a data source',
    successDescription: 'Data source information',
  })
  .input(z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }))
  .output(
    z.object({
      action: z.literal('getDataSource').meta({ description: 'The id of the action' }),
      data: z.object({ datasources: z.array(DatasourceSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasourcesDatasourceId = os
  .route({
    method: 'POST',
    path: '/datasources/{datasourceId}',
    tags: ['🧩 Data sources'],
    summary: 'Update a data source configuration',
    description: 'Update the configuration of a data source',
    successDescription: 'Data source information',
  })
  .input(
    z.object({
      datasourceId: z.string().meta({ examples: ['test-data-source'] }),
      description: z
        .string()
        .meta({
          description: 'Description of the goal of the data source to create.',
          examples: ['Synchronize example data from the CMDB'],
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Enable or disable data source.', examples: [true] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'Unique identifier of the data source to create.',
          examples: ['test-data-source'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'The human readable name of the data source to create.',
          examples: ['Test data source'],
        })
        .exactOptional(),
      runParameters: z
        .object({
          onGeneration: z
            .boolean()
            .meta({
              description: 'Trigger a fetch at the beginning of a policy generation',
              examples: [true],
            })
            .exactOptional(),
          onNewNode: z
            .boolean()
            .meta({
              description: 'Trigger a fetch when a new node is accepted, for that node',
              examples: [true],
            })
            .exactOptional(),
          schedule: z
            .object({
              type: z
                .enum(['scheduled', 'notscheduled'])
                .meta({
                  description: '`scheduled` enables periodic update, `notscheduled` disables them',
                  examples: ['scheduled'],
                })
                .exactOptional(),
            })
            .meta({ description: 'Configure if data source should be fetch periodically' })
            .exactOptional(),
        })
        .meta({
          description:
            'Parameters to configure when the data source is fetched to update node properties.',
        })
        .exactOptional(),
      type: z
        .object({
          name: z
            .literal('HTTP')
            .meta({ description: 'Data source type name', examples: ['HTTP'] })
            .exactOptional(),
          parameters: z
            .object({
              checkSsl: z
                .boolean()
                .meta({
                  description:
                    'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                  examples: [true],
                })
                .exactOptional(),
              headers: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: 'Name of the header', examples: ['X-API-Key'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ description: 'Value of the header', examples: ['05ce8e3d9df6'] })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'Represent HTTP headers for the query. Rudder expansion available.',
                })
                .exactOptional(),
              path: z
                .string()
                .meta({
                  description:
                    'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
                })
                .exactOptional(),
              requestMethod: z
                .enum(['GET', 'POST'])
                .meta({ description: 'HTTP method to use to contact the URL.', examples: ['GET'] })
                .exactOptional(),
              requestMode: z
                .object({
                  name: z
                    .literal('byNode')
                    .meta({ description: 'Node by node strategy', examples: ['byNode'] })
                    .exactOptional(),
                })
                .meta({ description: 'Configure the strategy used to query the HTTP data source.' })
                .exactOptional(),
              requestTimeout: z
                .int()
                .meta({ description: 'Timeout in seconds for each HTTP request', examples: [10] })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description: 'URL to contact. Rudder expansion available.',
                  examples: ['http://jsonplaceholder.typicode.com/users/1'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
            })
            .exactOptional(),
        })
        .meta({ description: 'Define and configure data source type.' })
        .exactOptional(),
      updateTimeout: z
        .int()
        .meta({
          description:
            'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
          examples: [30],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      action: z.literal('updateDataSource').meta({ description: 'The id of the action' }),
      data: z.object({ datasources: z.array(DatasourceSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasourcesDatasourceId = os
  .route({
    method: 'DELETE',
    path: '/datasources/{datasourceId}',
    tags: ['🧩 Data sources'],
    summary: 'Delete a data source',
    description: 'Delete a data source configuration',
    successDescription: 'Data source information',
  })
  .input(z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }))
  .output(
    z.object({
      action: z.literal('deleteDataSource').meta({ description: 'The id of the action' }),
      data: z.object({ datasources: z.array(DatasourceSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
