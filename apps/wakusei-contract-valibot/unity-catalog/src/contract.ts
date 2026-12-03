import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AwsIamRoleRequestSchema,
  CatalogInfoSchema,
  CreateCatalogSchema,
  CreateCredentialRequestSchema,
  CreateExternalLocationSchema,
  CreateFunctionRequestSchema,
  CreateModelVersionSchema,
  CreateRegisteredModelSchema,
  CreateSchemaSchema,
  CreateStagingTableSchema,
  CreateTableSchema,
  CreateVolumeRequestContentSchema,
  CredentialInfoSchema,
  CredentialPurposeSchema,
  DeltaCommitResponseSchema,
  DeltaCommitSchema,
  DeltaGetCommitsResponseSchema,
  DeltaGetCommitsSchema,
  ExternalLocationInfoSchema,
  FunctionInfoSchema,
  GenerateTemporaryModelVersionCredentialSchema,
  GenerateTemporaryPathCredentialSchema,
  GenerateTemporaryTableCredentialSchema,
  GenerateTemporaryVolumeCredentialSchema,
  GetMetastoreSummaryResponseSchema,
  ListCatalogsResponseSchema,
  ListCredentialsResponseSchema,
  ListExternalLocationsResponseSchema,
  ListFunctionsResponseSchema,
  ListModelVersionsResponseSchema,
  ListRegisteredModelsResponseSchema,
  ListSchemasResponseSchema,
  ListTablesResponseSchema,
  ListVolumesResponseContentSchema,
  ModelVersionInfoSchema,
  PermissionsChangeSchema,
  PermissionsListSchema,
  RegisteredModelInfoSchema,
  S3CompatibleRequestSchema,
  SchemaInfoSchema,
  SecurablePropertiesMapSchema,
  SecurableTypeSchema,
  StagingTableInfoSchema,
  TableInfoSchema,
  TemporaryCredentialsSchema,
  VolumeInfoSchema,
} from './components'

export const contract = {
  getCatalogs: oc
    .route({
      method: 'GET',
      path: '/catalogs',
      tags: ['Catalogs'],
      summary: 'List catalogs',
      description:
        'Lists the available catalogs. There is no guarantee of a specific ordering of the elements in the list.\n',
      successDescription: 'The catalog list was successfully retrieved.',
    })
    .input(
      v.object({
        page_token: v.optional(v.string()),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListCatalogsResponseSchema),
  postCatalogs: oc
    .route({
      method: 'POST',
      path: '/catalogs',
      tags: ['Catalogs'],
      summary: 'Create a catalog',
      description: 'Creates a new catalog instance.\n',
      successDescription: 'The new catalog was successfully created.',
    })
    .input(CreateCatalogSchema)
    .output(CatalogInfoSchema),
  getCatalogsName: oc
    .route({
      method: 'GET',
      path: '/catalogs/{name}',
      tags: ['Catalogs'],
      summary: 'Get a catalog',
      description: 'Gets the specified catalog.\n',
      successDescription: 'The catalog was successfully retrieved.',
    })
    .input(
      v.object({
        name: v.string(),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(CatalogInfoSchema),
  deleteCatalogsName: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/{name}',
      tags: ['Catalogs'],
      summary: 'Delete a catalog',
      description: 'Deletes the catalog that matches the supplied name.\n',
      successDescription: 'The catalog was successfully deleted.',
    })
    .input(
      v.object({
        name: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  patchCatalogsName: oc
    .route({
      method: 'PATCH',
      path: '/catalogs/{name}',
      tags: ['Catalogs'],
      summary: 'Update a catalog',
      description: 'Updates the catalog that matches the supplied name.\n',
      successDescription: 'The catalog was successfully updated.',
    })
    .input(
      v.object({
        name: v.string(),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
        properties: v.optional(SecurablePropertiesMapSchema),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the catalog.'))),
      }),
    )
    .output(CatalogInfoSchema),
  getSchemas: oc
    .route({
      method: 'GET',
      path: '/schemas',
      tags: ['Schemas'],
      summary: 'List schemas',
      description:
        'Gets an array of schemas for a catalog.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      successDescription: 'The schemas list was successfully retrieved.',
    })
    .input(
      v.object({
        catalog_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListSchemasResponseSchema),
  postSchemas: oc
    .route({
      method: 'POST',
      path: '/schemas',
      tags: ['Schemas'],
      summary: 'Create a schema',
      description: 'Creates a new schema in the specified catalog.\n',
      successDescription: 'The new schema was successfully created.',
    })
    .input(CreateSchemaSchema)
    .output(SchemaInfoSchema),
  getSchemasFullName: oc
    .route({
      method: 'GET',
      path: '/schemas/{full_name}',
      tags: ['Schemas'],
      summary: 'Get a schema',
      description: 'Gets the specified schema for a catalog.\n',
      successDescription: 'The schema was successfully retrieved.',
    })
    .input(
      v.object({
        full_name: v.string(),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(SchemaInfoSchema),
  deleteSchemasFullName: oc
    .route({
      method: 'DELETE',
      path: '/schemas/{full_name}',
      tags: ['Schemas'],
      summary: 'Delete a schema',
      description: 'Deletes the specified schema from the parent catalog.\n',
      successDescription: 'The schema was successfully deleted.',
    })
    .input(
      v.object({
        full_name: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  patchSchemasFullName: oc
    .route({
      method: 'PATCH',
      path: '/schemas/{full_name}',
      tags: ['Schemas'],
      summary: 'Update a schema',
      description: 'Updates the specified schema.\n',
      successDescription: 'The schema was successfully updated.',
    })
    .input(
      v.object({
        full_name: v.string(),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
        properties: v.optional(SecurablePropertiesMapSchema),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the schema.'))),
      }),
    )
    .output(SchemaInfoSchema),
  postStagingTables: oc
    .route({
      method: 'POST',
      path: '/staging-tables',
      tags: ['Tables'],
      summary: 'Create a staging table',
      description:
        'Creates a new staging table instance. Staging tables are used during managed table creation. Creating a managed\ntable requires performing two actions – initializing the table data in cloud storage and creating the named\ntable entry in the catalog – and these should appear as an atomic operation to other operations on catalog\ntables. A staging table is used to allocate storage for the managed table, and the catalog_name.schema_name.name\nparameters provided in this request are used to initialize any required storage properties and determine the\nstorage URL that should be used for the data contained by this table.\n\nTemporary credentials can be obtained as though the staging table were a regular table to get access to the\nstaging table’s storage. After the table’s data is initialized, the staging table is “promoted” to a managed\ntable by creating a managed table with the same location as the staging table. This allows for the atomic\ncreation of a managed table that already has full data written to its storage location. Note: the name provided\nmust match the name used to initialize the staging table originally.\n\nWARNING: This API is experimental and may change in future versions.\n',
      successDescription: 'The new staging table was successfully created.',
    })
    .input(CreateStagingTableSchema)
    .output(StagingTableInfoSchema),
  getTables: oc
    .route({
      method: 'GET',
      path: '/tables',
      tags: ['Tables'],
      summary: 'List tables',
      description:
        'Gets the list of all available tables under the parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      successDescription: 'The tables list was successfully retrieved.',
    })
    .input(
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListTablesResponseSchema),
  postTables: oc
    .route({
      method: 'POST',
      path: '/tables',
      tags: ['Tables'],
      summary:
        'Create a table. Only external table creation is supported.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new external table instance.\nWARNING: This API is experimental and will change in future versions.\n',
      successDescription: 'The new external table was successfully created.',
    })
    .input(CreateTableSchema)
    .output(TableInfoSchema),
  getTablesFullName: oc
    .route({
      method: 'GET',
      path: '/tables/{full_name}',
      tags: ['Tables'],
      summary: 'Get a table',
      description: 'Gets a table for a specific catalog and schema.\n',
      successDescription: 'The table was successfully retrieved.',
    })
    .input(
      v.object({
        full_name: v.string(),
        read_streaming_table_as_managed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        read_materialized_view_as_managed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(TableInfoSchema),
  deleteTablesFullName: oc
    .route({
      method: 'DELETE',
      path: '/tables/{full_name}',
      tags: ['Tables'],
      summary: 'Delete a table',
      description: 'Deletes a table from the specified parent catalog and schema.\n',
      successDescription: 'The table was successfully deleted.',
    })
    .input(v.object({ full_name: v.string() }))
    .output(v.any()),
  patchTablesFullName: oc
    .route({
      method: 'PATCH',
      path: '/tables/{full_name}',
      tags: ['Tables'],
      summary: 'Update a table owner',
      description: 'Transfers ownership of a table or view to an existing user.',
      successDescription: 'The table owner was successfully updated.',
    })
    .input(
      v.object({
        full_name: v.string(),
        owner: v.pipe(
          v.string(),
          v.description(
            'Username of the new owner. Only a metastore admin can transfer a view to another user.',
          ),
        ),
      }),
    )
    .output(TableInfoSchema),
  getVolumes: oc
    .route({
      method: 'GET',
      path: '/volumes',
      tags: ['Volumes'],
      summary: 'List Volumes',
      description:
        'Gets an array of available volumes under the parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      successDescription: 'The volume list was successfully retrieved',
    })
    .input(
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(10000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListVolumesResponseContentSchema),
  postVolumes: oc
    .route({
      method: 'POST',
      path: '/volumes',
      tags: ['Volumes'],
      summary: 'Create a Volume',
      description: 'Creates a new volume.\n',
      successDescription: 'Successfully created the volume',
    })
    .input(CreateVolumeRequestContentSchema)
    .output(VolumeInfoSchema),
  getVolumesName: oc
    .route({
      method: 'GET',
      path: '/volumes/{name}',
      tags: ['Volumes'],
      summary: 'Get a Volume',
      description: 'Gets a volume for a specific catalog and schema.\n',
      successDescription: 'Successfully retrieved the properties of the volume',
    })
    .input(
      v.object({
        name: v.string(),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(VolumeInfoSchema),
  deleteVolumesName: oc
    .route({
      method: 'DELETE',
      path: '/volumes/{name}',
      tags: ['Volumes'],
      summary: 'Delete a Volume',
      description: 'Deletes a volume from the specified parent catalog and schema.\n',
      successDescription: 'Successfully deleted the volume',
    })
    .input(v.object({ name: v.string() }))
    .output(v.any()),
  patchVolumesName: oc
    .route({
      method: 'PATCH',
      path: '/volumes/{name}',
      tags: ['Volumes'],
      summary: 'Update a Volume',
      description:
        "Updates the specified volume under the specified parent catalog and schema.\n\nYou can update the volume's name, comment, or owner.\n",
      successDescription: 'Successfully updated the properties of the volume',
    })
    .input(
      v.object({
        name: v.string(),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)),
            v.description('The comment attached to the volume'),
          ),
        ),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the volume.'))),
      }),
    )
    .output(VolumeInfoSchema),
  postTemporaryModelVersionCredentials: oc
    .route({
      method: 'POST',
      path: '/temporary-model-version-credentials',
      tags: ['TemporaryCredentials'],
      summary:
        'Generate temporary model version credentials. These credentials are used by clients to write and retrieve model artifacts from the model versions external storage location.',
      successDescription: 'Successful response',
    })
    .input(GenerateTemporaryModelVersionCredentialSchema)
    .output(TemporaryCredentialsSchema),
  postTemporaryTableCredentials: oc
    .route({
      method: 'POST',
      path: '/temporary-table-credentials',
      tags: ['TemporaryCredentials'],
      summary: 'Generate temporary table credentials.',
      successDescription: 'Successful response',
    })
    .input(GenerateTemporaryTableCredentialSchema)
    .output(TemporaryCredentialsSchema),
  postTemporaryVolumeCredentials: oc
    .route({
      method: 'POST',
      path: '/temporary-volume-credentials',
      tags: ['TemporaryCredentials'],
      summary: 'Generate temporary volume credentials.',
      successDescription: 'Successful response',
    })
    .input(GenerateTemporaryVolumeCredentialSchema)
    .output(TemporaryCredentialsSchema),
  getFunctions: oc
    .route({
      method: 'GET',
      path: '/functions',
      tags: ['Functions'],
      summary: 'List functions',
      description:
        'List functions within the specified parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      successDescription: 'The function list was successfully retrieved.',
    })
    .input(
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListFunctionsResponseSchema),
  postFunctions: oc
    .route({
      method: 'POST',
      path: '/functions',
      tags: ['Functions'],
      summary:
        'Create a function.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new function instance.\nWARNING: This API is experimental and will change in future versions.\n',
      successDescription: 'The new function was successfully created.',
    })
    .input(CreateFunctionRequestSchema)
    .output(FunctionInfoSchema),
  getFunctionsName: oc
    .route({
      method: 'GET',
      path: '/functions/{name}',
      tags: ['Functions'],
      summary: 'Get a function',
      description: 'Gets a function from within a parent catalog and schema.',
      successDescription: 'The function was successfully retrieved.',
    })
    .input(
      v.object({
        name: v.string(),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(FunctionInfoSchema),
  deleteFunctionsName: oc
    .route({
      method: 'DELETE',
      path: '/functions/{name}',
      tags: ['Functions'],
      summary: 'Delete a function',
      description: 'Deletes the function that matches the supplied name.',
      successDescription: 'The function was successfully deleted.',
    })
    .input(v.object({ name: v.string() }))
    .output(v.any()),
  patchFunctionsName: oc
    .route({
      method: 'PATCH',
      path: '/functions/{name}',
      tags: ['Functions'],
      summary: 'Update a function owner',
      description: 'Transfers ownership of a function to an existing user.',
      successDescription: 'The function owner was successfully updated.',
    })
    .input(
      v.object({
        name: v.string(),
        owner: v.pipe(
          v.string(),
          v.description(
            'Username of the new owner. Only a metastore admin can transfer a function to another user.',
          ),
        ),
      }),
    )
    .output(FunctionInfoSchema),
  getModels: oc
    .route({
      method: 'GET',
      path: '/models',
      tags: ['RegisteredModels'],
      summary: 'List models',
      description:
        'Gets a paginated list of all available models either under the specified parent catalog and schema, or all models stored in UC.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      successDescription: 'The models list was successfully retrieved.',
    })
    .input(
      v.object({
        catalog_name: v.optional(v.string()),
        schema_name: v.optional(v.string()),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListRegisteredModelsResponseSchema),
  postModels: oc
    .route({
      method: 'POST',
      path: '/models',
      tags: ['RegisteredModels'],
      summary:
        'Create a model.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new model instance.\nWARNING: This API is experimental and will change in future versions.\n',
      successDescription: 'The new registered model was successfully created.',
    })
    .input(CreateRegisteredModelSchema)
    .output(RegisteredModelInfoSchema),
  getModelsFullName: oc
    .route({
      method: 'GET',
      path: '/models/{full_name}',
      tags: ['RegisteredModels'],
      summary: 'Get a specified registered model',
      description: 'Gets a fully specified registered model.\n',
      successDescription: 'The registered model was successfully retrieved.',
    })
    .input(
      v.object({
        full_name: v.string(),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(RegisteredModelInfoSchema),
  deleteModelsFullName: oc
    .route({
      method: 'DELETE',
      path: '/models/{full_name}',
      tags: ['RegisteredModels'],
      summary: 'Delete a specified registered model.',
      description:
        'Deletes a fully specified registered model. All versions of the model must have already been deleted.\n',
      successDescription: 'The registered model was successfully deleted.',
    })
    .input(
      v.object({
        full_name: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  patchModelsFullName: oc
    .route({
      method: 'PATCH',
      path: '/models/{full_name}',
      tags: ['RegisteredModels'],
      summary: 'Update a registered model',
      description: 'Updates the specified registered model.\n',
      successDescription: 'The registered model was successfully updated.',
    })
    .input(
      v.object({
        full_name: v.string(),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username of the new owner. Only a metastore admin can transfer a model to another user.',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the model.'))),
      }),
    )
    .output(RegisteredModelInfoSchema),
  postModelsVersions: oc
    .route({
      method: 'POST',
      path: '/models/versions',
      tags: ['ModelVersions'],
      summary: 'Create a model version.\n',
      description: 'Creates a new model version instance.\n',
      successDescription: 'The new model version was successfully created.',
    })
    .input(CreateModelVersionSchema)
    .output(ModelVersionInfoSchema),
  getModelsFullNameVersions: oc
    .route({
      method: 'GET',
      path: '/models/{full_name}/versions',
      tags: ['ModelVersions'],
      summary: 'List model versions of the specified registered model.',
      description:
        'Gets the paginated list of all available model versions under the specified registered model.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      successDescription: 'The model versions list was successfully retrieved.',
    })
    .input(
      v.object({
        full_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(ListModelVersionsResponseSchema),
  getModelsFullNameVersionsVersion: oc
    .route({
      method: 'GET',
      path: '/models/{full_name}/versions/{version}',
      tags: ['ModelVersions'],
      summary: 'Get a model version',
      description: 'Gets a specific model version for a specific model.\n',
      successDescription: 'The model version was successfully retrieved.',
    })
    .input(
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ModelVersionInfoSchema),
  deleteModelsFullNameVersionsVersion: oc
    .route({
      method: 'DELETE',
      path: '/models/{full_name}/versions/{version}',
      tags: ['ModelVersions'],
      summary: 'Delete a model version',
      description: 'Deletes the specified model version.\n',
      successDescription: 'The model version was successfully deleted.',
    })
    .input(
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  patchModelsFullNameVersionsVersion: oc
    .route({
      method: 'PATCH',
      path: '/models/{full_name}/versions/{version}',
      tags: ['ModelVersions'],
      summary: 'Update a model version',
      description: 'Updates the specified model version.\n',
      successDescription: 'The model version was successfully updated.',
    })
    .input(
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
      }),
    )
    .output(ModelVersionInfoSchema),
  patchModelsFullNameVersionsVersionFinalize: oc
    .route({
      method: 'PATCH',
      path: '/models/{full_name}/versions/{version}/finalize',
      tags: ['ModelVersions'],
      summary: 'Finalize a model version',
      description: 'Finalizes the status of the specified model version.\n',
      successDescription: 'The model version was successfully finalized.',
    })
    .input(
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ModelVersionInfoSchema),
  postTemporaryPathCredentials: oc
    .route({
      method: 'POST',
      path: '/temporary-path-credentials',
      tags: ['TemporaryCredentials'],
      summary: 'Generate temporary path credentials.',
      successDescription: 'Successful response',
    })
    .input(GenerateTemporaryPathCredentialSchema)
    .output(TemporaryCredentialsSchema),
  getPermissionsSecurableTypeFullName: oc
    .route({
      method: 'GET',
      path: '/permissions/{securable_type}/{full_name}',
      tags: ['Grants'],
      summary: 'Get permissions',
      description: 'Gets the permissions for a securable.\n',
      successDescription: 'The permissions list for securable was successfully retrieved.',
    })
    .input(
      v.object({
        securable_type: SecurableTypeSchema,
        full_name: v.string(),
        principal: v.optional(v.string()),
      }),
    )
    .output(PermissionsListSchema),
  patchPermissionsSecurableTypeFullName: oc
    .route({
      method: 'PATCH',
      path: '/permissions/{securable_type}/{full_name}',
      tags: ['Grants'],
      summary: 'Update a permission',
      description: 'Updates the permissions for a securable.\n',
      successDescription: 'The permissions list for securable was successfully updated.',
    })
    .input(
      v.object({
        securable_type: SecurableTypeSchema,
        full_name: v.string(),
        changes: v.pipe(
          v.array(PermissionsChangeSchema),
          v.description('Array of permissions change objects.'),
        ),
      }),
    )
    .output(PermissionsListSchema),
  getMetastoreSummary: oc
    .route({
      method: 'GET',
      path: '/metastore_summary',
      tags: ['Metastores'],
      summary: 'Get metastore summary',
      description:
        'Gets information about the metastore hosted by this Unity Catalog service (currently the service hosts only one metastore)\n',
      successDescription: 'The metastore summary was successfully retrieved.',
    })
    .output(GetMetastoreSummaryResponseSchema),
  getCredentials: oc
    .route({
      method: 'GET',
      path: '/credentials',
      tags: ['Credentials'],
      summary: 'List credentials',
      description:
        'Gets an array of credentials (as __CredentialInfo__ objects).\nThe array is limited to only those credentials the caller has permission to access.\nIf the caller is a metastore admin, retrieval of credentials is unrestricted.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      successDescription: 'The credentials list was successfully retrieved.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
        purpose: v.optional(CredentialPurposeSchema),
      }),
    )
    .output(ListCredentialsResponseSchema),
  postCredentials: oc
    .route({
      method: 'POST',
      path: '/credentials',
      tags: ['Credentials'],
      summary: 'Create a credential',
      description:
        "Creates a new credential. The credential type is determined by which credential field is set.\nSet exactly one of `aws_iam_role` and `s3_compatible`; otherwise the request fails with\n`INVALID_ARGUMENT`.\n\nEXPERIMENTAL: `s3_compatible` is available only when the server property\n`server.s3-compatible-storage.enabled` is `true`. Otherwise a create or update request that\nsets `s3_compatible`, and vending for a path under one, fail with `INVALID_ARGUMENT`; other\nupdates, reads, lists and deletes of existing ones still work. An `s3_compatible`\ncredential holds an access key pair of S3-compatible storage and the storage's S3 endpoint.\n`s3_endpoint` and `assume_role.sts_endpoint` are http or https URLs with a host, and\nwithout user info, a query or a fragment; other values fail with `INVALID_ARGUMENT`. With\n`assume_role`, the key pair signs AssumeRole on the storage's STS, and Unity Catalog vends\nshort-lived credentials scoped to the requested path and privilege. Without it, the server\nproperty `server.s3-compatible-storage.static-key-vending` decides what clients receive:\n\n* `endpoint-only` (default): the S3 endpoint and region, but no keys; engines bring their\n  own.\n* `static-key`: the key pair itself. It is not scoped to the requested path or privilege,\n  and changing Unity Catalog permissions does not revoke a key pair already vended.\n\nVends with keys (`assume_role` sessions and `static-key` key pairs) suit only servers whose\nclients all read `s3_endpoint`: a client that does not would send the keys to AWS S3.\nWithout `assume_role`, in both modes the vended `expiration_time` is a refetch time an hour\nahead, not when the keys expire, and the Iceberg REST table config of a `static-key` vend\ncarries no expiration. A running client need not fetch again then; the UC Hadoop connector\npicks up a changed endpoint on its first table load after `expiration_time`. The external\nlocations of an `s3_compatible` credential must be `s3://` paths. Paths stay\n`s3://<bucket>/<path>` everywhere: a path reaches the storage of the credential of the\nexternal location covering it, so one bucket name can be on several storage systems under\ndifferent, non-overlapping locations.",
      successDescription: 'The new credential was successfully created.',
    })
    .input(CreateCredentialRequestSchema)
    .output(CredentialInfoSchema),
  getCredentialsName: oc
    .route({
      method: 'GET',
      path: '/credentials/{name}',
      tags: ['Credentials'],
      summary: 'Get a credential',
      description:
        'Gets a credential from the metastore.\nThe caller must be a metastore admin, the owner of the credential, or have some permission on the credential.\n',
      successDescription: 'The credential was successfully retrieved.',
    })
    .input(v.object({ name: v.string() }))
    .output(CredentialInfoSchema),
  deleteCredentialsName: oc
    .route({
      method: 'DELETE',
      path: '/credentials/{name}',
      tags: ['Credentials'],
      summary: 'Delete a credential',
      description:
        'Deletes a credential from the metastore.\nThe caller must be a metastore admin, the credential owner,\nor have MANAGE on the credential.',
      successDescription: 'The credential was successfully deleted.',
    })
    .input(
      v.object({
        name: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  patchCredentialsName: oc
    .route({
      method: 'PATCH',
      path: '/credentials/{name}',
      tags: ['Credentials'],
      summary: 'Update a credential',
      description:
        'Updates a credential.\nThe caller must be a metastore admin, the credential owner,\nor have MANAGE on the credential.\nSet at most one of `aws_iam_role` and `s3_compatible`; setting both fails with\n`INVALID_ARGUMENT`. Either one replaces the stored credential as a whole, with no field-level\nmerge, and can change its type: an `s3_compatible` update carries `secret_access_key` again,\nand leaving out `assume_role` removes it. Updates without either, such as of the name or\ncomment, keep the stored credential.\n\nEXPERIMENTAL: whoever may update a credential is trusted with where the data under it lives.\nChanging `s3_endpoint` of an `s3_compatible` credential moves data access for every path\nunder its external locations, including tables and volumes other principals own, to the new\nhost; changing `sts_endpoint` moves where their credentials are issued. The server itself\nconnects to both endpoints. An `s3_compatible` credential has only `s3://` external\nlocations: setting `s3_compatible` while a location outside `s3://` uses the credential,\nor creating or updating such a location to use it, fails with `INVALID_ARGUMENT`.',
      successDescription: 'The credential was successfully updated.',
    })
    .input(
      v.object({
        name: v.string(),
        comment: v.optional(
          v.pipe(v.string(), v.description('Comment associated with the credential.')),
        ),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        aws_iam_role: v.optional(AwsIamRoleRequestSchema),
        s3_compatible: v.optional(S3CompatibleRequestSchema),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the credential.'))),
      }),
    )
    .output(CredentialInfoSchema),
  getExternalLocations: oc
    .route({
      method: 'GET',
      path: '/external-locations',
      tags: ['External Locations'],
      summary: 'List external locations',
      description:
        'Gets an array of external locations (ExternalLocationInfo objects) from the metastore. The caller must be a metastore admin, the owner of the external location, or a user with some privilege on the external location.\nLocations visible only through BROWSE are included only with include_browse=true\nand return discovery metadata with browse_only=true.\n',
      successDescription: 'The external location list was successfully retrieved.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListExternalLocationsResponseSchema),
  postExternalLocations: oc
    .route({
      method: 'POST',
      path: '/external-locations',
      tags: ['External Locations'],
      summary: 'Create an external location',
      description:
        'Creates a new external location entry in the metastore. The caller must be a metastore admin to be able to create external locations.\nEXPERIMENTAL: a location whose credential is `s3_compatible` must have an `s3://` URL;\notherwise the request fails with `INVALID_ARGUMENT`.\n',
      successDescription: 'The new external location was successfully created.',
    })
    .input(CreateExternalLocationSchema)
    .output(ExternalLocationInfoSchema),
  getExternalLocationsName: oc
    .route({
      method: 'GET',
      path: '/external-locations/{name}',
      tags: ['External Locations'],
      summary: 'Get an external location',
      description:
        'Gets an external location from the metastore. The caller must be a metastore admin, the owner of the external location, or a user with some privilege on the external location.\nA BROWSE grant alone requires include_browse=true and returns discovery metadata\nwith browse_only=true.\n',
      successDescription: 'The external location was successfully retrieved.',
    })
    .input(
      v.object({
        name: v.string(),
        include_browse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ExternalLocationInfoSchema),
  deleteExternalLocationsName: oc
    .route({
      method: 'DELETE',
      path: '/external-locations/{name}',
      tags: ['External Locations'],
      summary: 'Delete an external location',
      description:
        'Deletes the specified external location from the metastore.\nThe caller must be a metastore admin, the external location owner,\nor have MANAGE on the external location.\nUnless force is true, the deletion fails while the location is in use: a table, volume\nor registered model is stored under it, a catalog or schema keeps its managed storage\nunder it, or a storage cleanup is pending there.',
      successDescription: 'The external location was successfully deleted.',
    })
    .input(
      v.object({
        name: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  patchExternalLocationsName: oc
    .route({
      method: 'PATCH',
      path: '/external-locations/{name}',
      tags: ['External Locations'],
      summary: 'Update an external location',
      description:
        'Updates an external location in the metastore.\nThe caller must be a metastore admin, the external location owner,\nor have MANAGE on the external location.\nUnless force is true, changing the url fails if the location is in use (as described for\ndeleting it), unless the new url is the same as, or a parent of, the old one.\nEXPERIMENTAL: a location whose credential is `s3_compatible` must have an `s3://` URL;\notherwise the request fails with `INVALID_ARGUMENT`.',
      successDescription: 'The external location was successfully updated.',
    })
    .input(
      v.object({
        name: v.string(),
        url: v.optional(v.pipe(v.string(), v.description('Path URL of the external location.'))),
        credential_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('User-provided free-form text description.')),
        ),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        new_name: v.optional(
          v.pipe(v.string(), v.description('New name for the external location.')),
        ),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Force the url change even if the external location is in use.'),
          ),
        ),
      }),
    )
    .output(ExternalLocationInfoSchema),
  getDeltaPreviewCommits: oc
    .route({
      method: 'GET',
      path: '/delta/preview/commits',
      tags: ['DeltaCommits'],
      summary:
        'List unbackfilled Delta table commits.\nWARNING: This API is experimental and may change in future versions.\n',
      description:
        'List all the unbackfilled Delta commits that are currently being tracked by the UC coordinator.\nIf no commits are being tracked in the specific version range (from start_version to an optional end_version),\nit will return an empty list.\nWARNING: This API is experimental and may change in future versions.\n',
      successDescription: 'Successful response',
    })
    .input(DeltaGetCommitsSchema)
    .output(DeltaGetCommitsResponseSchema),
  postDeltaPreviewCommits: oc
    .route({
      method: 'POST',
      path: '/delta/preview/commits',
      tags: ['DeltaCommits'],
      summary:
        'Commit changes to a specified Delta table.\nThe server has a limit defined in config on how many unbackfilled commits it can hold.\nClients are expected to do active backfill of the commit after committing to UC. So in\nmost cases the number of unbackfilled commits should be close to zero or one. But if\nclients misbehave and unbackfilled commits accumulate beyond the limit, server will\nreject further commits until more backfill is done.\nReplaying an already-accepted commit (same version and file-name) is an idempotent no-op\nthat returns 200, so a client that lost the response can safely resend.\nWARNING: This API is experimental and may change in future versions.\n',
      successDescription: 'Successful response',
    })
    .input(DeltaCommitSchema)
    .output(DeltaCommitResponseSchema),
}
