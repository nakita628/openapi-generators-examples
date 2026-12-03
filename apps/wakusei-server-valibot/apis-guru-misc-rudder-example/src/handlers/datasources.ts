import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('getAllDataSources'), v.description('The id of the action')),
      data: v.object({ datasources: v.array(DatasourceSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('createDataSource'), v.description('The id of the action')),
      data: v.pipe(
        v.object({ datasources: v.array(DatasourceSchema) }),
        v.description('Information about the data sources'),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(
        v.literal('ReloadAllDatasourcesAllNodes'),
        v.description('The id of the action'),
      ),
      data: v.pipe(
        v.string(),
        v.metadata({
          examples: ['Data for all nodes, for all configured data sources are going to be updated'],
        }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(
    v.object({ datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })) }),
  )
  .output(
    v.object({
      action: v.pipe(
        v.literal('ReloadOneDatasourceAllNodes'),
        v.description('The id of the action'),
      ),
      data: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            "Data for all nodes, for the 'test-data-source' data source are going to be updated",
          ],
        }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(
    v.object({ datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })) }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('getDataSource'), v.description('The id of the action')),
      data: v.object({ datasources: v.array(DatasourceSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the goal of the data source to create.'),
          v.metadata({ examples: ['Synchronize example data from the CMDB'] }),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Enable or disable data source.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier of the data source to create.'),
          v.metadata({ examples: ['test-data-source'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The human readable name of the data source to create.'),
          v.metadata({ examples: ['Test data source'] }),
        ),
      ),
      runParameters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              onGeneration: v.pipe(
                v.boolean(),
                v.description('Trigger a fetch at the beginning of a policy generation'),
                v.metadata({ examples: [true] }),
              ),
              onNewNode: v.pipe(
                v.boolean(),
                v.description('Trigger a fetch when a new node is accepted, for that node'),
                v.metadata({ examples: [true] }),
              ),
              schedule: v.pipe(
                v.partial(
                  v.object({
                    type: v.pipe(
                      v.picklist(['scheduled', 'notscheduled']),
                      v.description(
                        '`scheduled` enables periodic update, `notscheduled` disables them',
                      ),
                      v.metadata({ examples: ['scheduled'] }),
                    ),
                  }),
                ),
                v.description('Configure if data source should be fetch periodically'),
              ),
            }),
          ),
          v.description(
            'Parameters to configure when the data source is fetched to update node properties.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.literal('HTTP'),
                v.description('Data source type name'),
                v.metadata({ examples: ['HTTP'] }),
              ),
              parameters: v.pipe(
                v.partial(
                  v.object({
                    checkSsl: v.pipe(
                      v.boolean(),
                      v.description(
                        'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    headers: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('Name of the header'),
                              v.metadata({ examples: ['X-API-Key'] }),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description('Value of the header'),
                              v.metadata({ examples: ['05ce8e3d9df6'] }),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Represent HTTP headers for the query. Rudder expansion available.',
                      ),
                    ),
                    path: v.pipe(
                      v.string(),
                      v.description(
                        'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
                      ),
                    ),
                    requestMethod: v.pipe(
                      v.picklist(['GET', 'POST']),
                      v.description('HTTP method to use to contact the URL.'),
                      v.metadata({ examples: ['GET'] }),
                    ),
                    requestMode: v.pipe(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.literal('byNode'),
                            v.description('Node by node strategy'),
                            v.metadata({ examples: ['byNode'] }),
                          ),
                        }),
                      ),
                      v.description('Configure the strategy used to query the HTTP data source.'),
                    ),
                    requestTimeout: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Timeout in seconds for each HTTP request'),
                      v.metadata({ examples: [10] }),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('URL to contact. Rudder expansion available.'),
                      v.metadata({ examples: ['http://jsonplaceholder.typicode.com/users/1'] }),
                    ),
                  }),
                ),
                v.description(
                  'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
                ),
              ),
            }),
          ),
          v.description('Define and configure data source type.'),
        ),
      ),
      updateTimeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
          ),
          v.metadata({ examples: [30] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('updateDataSource'), v.description('The id of the action')),
      data: v.object({ datasources: v.array(DatasourceSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(
    v.object({ datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })) }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('deleteDataSource'), v.description('The id of the action')),
      data: v.object({ datasources: v.array(DatasourceSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
