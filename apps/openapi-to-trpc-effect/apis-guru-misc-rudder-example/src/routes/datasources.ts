import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DatasourceSchema } from '../components'

const t = initTRPC.create()

export const datasourcesRouter = t.router({
  getDatasources: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getAllDataSources').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasources: t.procedure
    .input(Schema.toStandardSchemaV1(DatasourceSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('createDataSource').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }).annotate({
            description: 'Information about the data sources',
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesReload: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('ReloadAllDatasourcesAllNodes').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            jsonSchemaExamples: [
              'Data for all nodes, for all configured data sources are going to be updated',
            ],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesReloadDatasourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('ReloadOneDatasourceAllNodes').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            jsonSchemaExamples: [
              "Data for all nodes, for the 'test-data-source' data source are going to be updated",
            ],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasourcesDatasourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getDataSource').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesDatasourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the goal of the data source to create.',
              jsonSchemaExamples: ['Synchronize example data from the CMDB'],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable or disable data source.',
              jsonSchemaExamples: [true],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier of the data source to create.',
              jsonSchemaExamples: ['test-data-source'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The human readable name of the data source to create.',
              jsonSchemaExamples: ['Test data source'],
            }),
          ),
          runParameters: Schema.optionalKey(
            Schema.Struct({
              onGeneration: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Trigger a fetch at the beginning of a policy generation',
                  jsonSchemaExamples: [true],
                }),
              ),
              onNewNode: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Trigger a fetch when a new node is accepted, for that node',
                  jsonSchemaExamples: [true],
                }),
              ),
              schedule: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(
                    Schema.Literals(['scheduled', 'notscheduled']).annotate({
                      description:
                        '`scheduled` enables periodic update, `notscheduled` disables them',
                      jsonSchemaExamples: ['scheduled'],
                    }),
                  ),
                }).annotate({
                  description: 'Configure if data source should be fetch periodically',
                }),
              ),
            }).annotate({
              description:
                'Parameters to configure when the data source is fetched to update node properties.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.Literal('HTTP').annotate({
                  description: 'Data source type name',
                  jsonSchemaExamples: ['HTTP'],
                }),
              ),
              parameters: Schema.optionalKey(
                Schema.Struct({
                  checkSsl: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  headers: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Name of the header',
                            jsonSchemaExamples: ['X-API-Key'],
                          }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Value of the header',
                            jsonSchemaExamples: ['05ce8e3d9df6'],
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'Represent HTTP headers for the query. Rudder expansion available.',
                    }),
                  ),
                  path: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
                    }),
                  ),
                  requestMethod: Schema.optionalKey(
                    Schema.Literals(['GET', 'POST']).annotate({
                      description: 'HTTP method to use to contact the URL.',
                      jsonSchemaExamples: ['GET'],
                    }),
                  ),
                  requestMode: Schema.optionalKey(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.Literal('byNode').annotate({
                          description: 'Node by node strategy',
                          jsonSchemaExamples: ['byNode'],
                        }),
                      ),
                    }).annotate({
                      description: 'Configure the strategy used to query the HTTP data source.',
                    }),
                  ),
                  requestTimeout: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Timeout in seconds for each HTTP request',
                      jsonSchemaExamples: [10],
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'URL to contact. Rudder expansion available.',
                      jsonSchemaExamples: ['http://jsonplaceholder.typicode.com/users/1'],
                    }),
                  ),
                }).annotate({
                  description:
                    'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
                }),
              ),
            }).annotate({ description: 'Define and configure data source type.' }),
          ),
          updateTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
              jsonSchemaExamples: [30],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateDataSource').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasourcesDatasourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('deleteDataSource').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
