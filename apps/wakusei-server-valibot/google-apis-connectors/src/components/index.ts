import * as v from 'valibot'

export const InputParameterSchema = v.pipe(
  v.partial(
    v.object({
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'INT',
          'SMALLINT',
          'DOUBLE',
          'DATE',
          'DATETIME',
          'TIME',
          'STRING',
          'LONG',
          'BOOLEAN',
          'DECIMAL',
          'UUID',
          'BLOB',
          'BIT',
          'TINYINT',
          'INTEGER',
          'BIGINT',
          'FLOAT',
          'REAL',
          'NUMERIC',
          'CHAR',
          'VARCHAR',
          'LONGVARCHAR',
          'TIMESTAMP',
          'NCHAR',
          'NVARCHAR',
          'LONGNVARCHAR',
          'NULL',
          'OTHER',
          'JAVA_OBJECT',
          'DISTINCT',
          'STRUCT',
          'ARRAY',
          'CLOB',
          'REF',
          'DATALINK',
          'ROWID',
          'BINARY',
          'VARBINARY',
          'LONGVARBINARY',
          'NCLOB',
          'SQLXML',
          'REF_CURSOR',
          'TIME_WITH_TIMEZONE',
          'TIMESTAMP_WITH_TIMEZONE',
        ]),
        v.description('The data type of the Parameter'),
      ),
      defaultValue: v.pipe(
        v.any(),
        v.description(
          'The following field specifies the default value of the Parameter provided by the external system if a value is not provided.',
        ),
      ),
      description: v.pipe(v.string(), v.description('A brief description of the Parameter.')),
      name: v.pipe(v.string(), v.description('Name of the Parameter.')),
      nullable: v.pipe(v.boolean(), v.description('Specifies whether a null value is allowed.')),
    }),
  ),
  v.description(
    'Input Parameter message contains metadata about the parameters required for executing an Action.',
  ),
)

export type InputParameterSchema = v.InferOutput<typeof InputParameterSchema>

export const ResultMetadataSchema = v.pipe(
  v.partial(
    v.object({
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'INT',
          'SMALLINT',
          'DOUBLE',
          'DATE',
          'DATETIME',
          'TIME',
          'STRING',
          'LONG',
          'BOOLEAN',
          'DECIMAL',
          'UUID',
          'BLOB',
          'BIT',
          'TINYINT',
          'INTEGER',
          'BIGINT',
          'FLOAT',
          'REAL',
          'NUMERIC',
          'CHAR',
          'VARCHAR',
          'LONGVARCHAR',
          'TIMESTAMP',
          'NCHAR',
          'NVARCHAR',
          'LONGNVARCHAR',
          'NULL',
          'OTHER',
          'JAVA_OBJECT',
          'DISTINCT',
          'STRUCT',
          'ARRAY',
          'CLOB',
          'REF',
          'DATALINK',
          'ROWID',
          'BINARY',
          'VARBINARY',
          'LONGVARBINARY',
          'NCLOB',
          'SQLXML',
          'REF_CURSOR',
          'TIME_WITH_TIMEZONE',
          'TIMESTAMP_WITH_TIMEZONE',
        ]),
        v.description('The data type of the metadata field'),
      ),
      description: v.pipe(v.string(), v.description('A brief description of the metadata field.')),
      name: v.pipe(v.string(), v.description('Name of the metadata field.')),
    }),
  ),
  v.description(
    'Result Metadata message contains metadata about the result returned after executing an Action.',
  ),
)

export type ResultMetadataSchema = v.InferOutput<typeof ResultMetadataSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      inputParameters: v.pipe(
        v.array(InputParameterSchema),
        v.description('List containing input parameter metadata.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the action.')),
      resultMetadata: v.pipe(
        v.array(ResultMetadataSchema),
        v.description('List containing the metadata of result fields.'),
      ),
    }),
  ),
  v.description(
    'Action message contains metadata information about a single action present in the external system.',
  ),
)

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type EmptySchema = v.InferOutput<typeof EmptySchema>

export const EntitySchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Fields of the entity. The key is name of the field and the value contains the applicable `google.protobuf.Value` entry for this field.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the Entity. Format: projects/{project}/locations/{location}/connections/{connection}/entityTypes/{type}/entities/{id}',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("'Entity row'/ 'Entity' refers to a single row of an entity type."),
)

export type EntitySchema = v.InferOutput<typeof EntitySchema>

export const ReferenceSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the reference field.')),
    type: v.pipe(v.string(), v.description('Name of reference entity type.')),
  }),
)

export type ReferenceSchema = v.InferOutput<typeof ReferenceSchema>

export const FieldSchema = v.pipe(
  v.partial(
    v.object({
      additionalDetails: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The following map contains fields that are not explicitly mentioned above,this give connectors the flexibility to add new metadata fields.',
        ),
      ),
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'INT',
          'SMALLINT',
          'DOUBLE',
          'DATE',
          'DATETIME',
          'TIME',
          'STRING',
          'LONG',
          'BOOLEAN',
          'DECIMAL',
          'UUID',
          'BLOB',
          'BIT',
          'TINYINT',
          'INTEGER',
          'BIGINT',
          'FLOAT',
          'REAL',
          'NUMERIC',
          'CHAR',
          'VARCHAR',
          'LONGVARCHAR',
          'TIMESTAMP',
          'NCHAR',
          'NVARCHAR',
          'LONGNVARCHAR',
          'NULL',
          'OTHER',
          'JAVA_OBJECT',
          'DISTINCT',
          'STRUCT',
          'ARRAY',
          'CLOB',
          'REF',
          'DATALINK',
          'ROWID',
          'BINARY',
          'VARBINARY',
          'LONGVARBINARY',
          'NCLOB',
          'SQLXML',
          'REF_CURSOR',
          'TIME_WITH_TIMEZONE',
          'TIMESTAMP_WITH_TIMEZONE',
        ]),
        v.description('The data type of the Field.'),
      ),
      defaultValue: v.pipe(
        v.any(),
        v.description(
          'The following field specifies the default value of the Field provided by the external system if a value is not provided.',
        ),
      ),
      description: v.pipe(v.string(), v.description('A brief description of the Field.')),
      key: v.pipe(
        v.boolean(),
        v.description(
          'The following boolean field specifies if the current Field acts as a primary key or id if the parent is of type entity.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the Field.')),
      nullable: v.pipe(v.boolean(), v.description('Specifies whether a null value is allowed.')),
      reference: v.pipe(
        ReferenceSchema,
        v.description(
          'Reference captures the association between two different entity types. Value links to the reference of another entity type.',
        ),
      ),
    }),
  ),
  v.description("Message contains EntityType's Field metadata."),
)

export type FieldSchema = v.InferOutput<typeof FieldSchema>

export const EntityTypeSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(FieldSchema),
        v.description('List containing metadata information about each field of the entity type.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the entity type.')),
    }),
  ),
  v.description(
    'EntityType message contains metadata information about a single entity type present in the external system.',
  ),
)

export type EntityTypeSchema = v.InferOutput<typeof EntityTypeSchema>

export const ExecuteActionRequestSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Parameters for executing the action. The parameters can be key/value pairs or nested structs.',
        ),
      ),
    }),
  ),
  v.description('Request message for ActionService.ExecuteAction'),
)

export type ExecuteActionRequestSchema = v.InferOutput<typeof ExecuteActionRequestSchema>

export const ExecuteActionResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.array(v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.')))),
        v.description(
          "In the case of successful invocation of the specified action, the results Struct contains values based on the response of the action invoked. 1. If the action execution produces any entities as a result, they are returned as an array of Structs with the 'key' being the field name and the 'value' being the value of that field in each result row. { 'results': [{'key': 'value'}, ...] }",
        ),
      ),
    }),
  ),
  v.description('Response message for ActionService.ExecuteAction'),
)

export type ExecuteActionResponseSchema = v.InferOutput<typeof ExecuteActionResponseSchema>

export const QuerySchema = v.pipe(
  v.partial(
    v.object({ query: v.pipe(v.string(), v.description('Required. Sql query to execute.')) }),
  ),
  v.description(
    'A wrapper around the SQL query statement. This is needed so that the JSON representation of ExecuteSqlQueryRequest has the following format: `{"query":"select *"}`.',
  ),
)

export type QuerySchema = v.InferOutput<typeof QuerySchema>

export const ExecuteSqlQueryRequestSchema = v.pipe(
  v.partial(
    v.object({
      query: v.pipe(
        QuerySchema,
        v.description(
          'Required. SQL statement passed by clients like Integration Platform, the query is passed as-is to the driver used for interfacing with external systems.',
        ),
      ),
    }),
  ),
  v.description(
    'An execute sql query request containing the query and the connection to execute it on.',
  ),
)

export type ExecuteSqlQueryRequestSchema = v.InferOutput<typeof ExecuteSqlQueryRequestSchema>

export const ExecuteSqlQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.array(v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.')))),
        v.description(
          'In the case of successful execution of the query the response contains results returned by the external system. For example, the result rows of the query are contained in the \'results\' Struct list - "results": [ { "field1": "val1", "field2": "val2",.. },.. ] Each Struct row can contain fields any type of like nested Structs or lists.',
        ),
      ),
    }),
  ),
  v.description('A response returned by the connection after executing the sql query.'),
)

export type ExecuteSqlQueryResponseSchema = v.InferOutput<typeof ExecuteSqlQueryResponseSchema>

export const ListActionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(v.array(ActionSchema), v.description('List of action metadata.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Next page token if more actions available.'),
      ),
      unsupportedActionNames: v.pipe(
        v.array(v.string()),
        v.description(
          'List of actions which contain unsupported Datatypes. Check datatype.proto for more information.',
        ),
      ),
    }),
  ),
  v.description('Response message for ActionService.ListActions'),
)

export type ListActionsResponseSchema = v.InferOutput<typeof ListActionsResponseSchema>

export const ListEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      entities: v.pipe(v.array(EntitySchema), v.description('List containing entity rows.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Next page token if more records are available.'),
      ),
    }),
  ),
  v.description('Response message for EntityService.ListEntities'),
)

export type ListEntitiesResponseSchema = v.InferOutput<typeof ListEntitiesResponseSchema>

export const ListEntityTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Next page token if more entity types available.'),
      ),
      types: v.pipe(
        v.array(EntityTypeSchema),
        v.description('List of metadata related to all entity types.'),
      ),
      unsupportedTypeNames: v.pipe(
        v.array(v.string()),
        v.description(
          'List of entity type names which contain unsupported Datatypes. Check datatype.proto for more information.',
        ),
      ),
    }),
  ),
  v.description('Response message for EntityService.ListEntityTypes'),
)

export type ListEntityTypesResponseSchema = v.InferOutput<typeof ListEntityTypesResponseSchema>

export const UpdateEntitiesWithConditionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      response: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Response returned by the external system.'),
      ),
    }),
  ),
  v.description('Response message for EntityService.UpdateEntitiesWithConditions'),
)

export type UpdateEntitiesWithConditionsResponseSchema = v.InferOutput<
  typeof UpdateEntitiesWithConditionsResponseSchema
>
