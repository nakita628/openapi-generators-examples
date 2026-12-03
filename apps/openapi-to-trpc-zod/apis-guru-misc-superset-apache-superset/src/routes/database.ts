import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DatabaseFunctionNamesResponseSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiGetSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  SchemasResponseSchemaSchema,
  SelectStarResponseSchemaSchema,
  TableMetadataResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const databaseRouter = t.router({
  getDatabase: t.procedure
    .output(
      z.object({
        count: z
          .number()
          .meta({ description: 'The total record count on the backend' })
          .exactOptional(),
        description_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The description for the column name. Will be translated by babel',
                examples: ['A Nice description for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        ids: z
          .array(z.string())
          .meta({ description: "A list of item ids, useful when you don't know the column id" })
          .exactOptional(),
        label_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The label for the column name. Will be translated by babel',
                examples: ['A Nice label for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        list_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['List Items'],
          })
          .exactOptional(),
        order_columns: z
          .array(z.string())
          .meta({ description: 'A list of allowed columns to sort' })
          .exactOptional(),
        result: z
          .array(DatabaseRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabase: t.procedure
    .input(DatabaseRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DatabaseRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseInfo: t.procedure
    .output(
      z.object({
        add_columns: z.object({}).exactOptional(),
        edit_columns: z.object({}).exactOptional(),
        filters: z
          .object({
            column_name: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'The filter name. Will be translated by babel' })
                    .exactOptional(),
                  operator: z
                    .string()
                    .meta({ description: 'The filter operation key to use on list filters' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .meta({ description: 'The user permissions for this API resource' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseAvailable: t.procedure
    .output(
      z.array(
        z.object({
          available_drivers: z
            .array(z.string())
            .meta({ description: 'Installed drivers for the engine' })
            .exactOptional(),
          default_driver: z
            .string()
            .meta({ description: 'Default driver for the engine' })
            .exactOptional(),
          engine: z.string().meta({ description: 'Name of the SQLAlchemy engine' }).exactOptional(),
          name: z.string().meta({ description: 'Name of the database' }).exactOptional(),
          parameters: z
            .object({})
            .meta({ description: 'JSON schema defining the needed parameters' })
            .exactOptional(),
          preferred: z
            .boolean()
            .meta({ description: 'Is the database preferred?' })
            .exactOptional(),
          sqlalchemy_uri_placeholder: z
            .string()
            .meta({ description: 'Example placeholder for the SQLAlchemy URI' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDatabaseImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabaseTestConnection: t.procedure
    .input(DatabaseTestConnectionSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabaseValidateParameters: t.procedure
    .input(DatabaseValidateParametersSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        description_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The description for the column name. Will be translated by babel',
                examples: ['A Nice description for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The item id' }).exactOptional(),
        label_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The label for the column name. Will be translated by babel',
                examples: ['A Nice label for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        result: DatabaseRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasePk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        allow_csv_upload: z
          .boolean()
          .meta({
            description:
              'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
          })
          .exactOptional(),
        allow_ctas: z
          .boolean()
          .meta({ description: 'Allow CREATE TABLE AS option in SQL Lab' })
          .exactOptional(),
        allow_cvas: z
          .boolean()
          .meta({ description: 'Allow CREATE VIEW AS option in SQL Lab' })
          .exactOptional(),
        allow_dml: z
          .boolean()
          .meta({
            description:
              'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
          })
          .exactOptional(),
        allow_multi_schema_metadata_fetch: z
          .boolean()
          .meta({
            description:
              'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
          })
          .exactOptional(),
        allow_run_async: z
          .boolean()
          .meta({
            description:
              'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
          })
          .exactOptional(),
        cache_timeout: z
          .int32()
          .nullable()
          .meta({
            description:
              'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
          })
          .exactOptional(),
        configuration_method: z
          .any()
          .default('sqlalchemy_form')
          .meta({
            description:
              'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
          })
          .exactOptional(),
        database_name: z
          .string()
          .min(1)
          .max(250)
          .nullable()
          .meta({ description: 'A database name to identify this connection.' })
          .exactOptional(),
        encrypted_extra: z
          .string()
          .nullable()
          .meta({
            description:
              '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
          })
          .exactOptional(),
        engine: z
          .string()
          .nullable()
          .meta({ description: 'SQLAlchemy engine to use' })
          .exactOptional(),
        expose_in_sqllab: z
          .boolean()
          .meta({ description: 'Expose this database to SQLLab' })
          .exactOptional(),
        extra: z
          .string()
          .meta({
            description:
              '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
          })
          .exactOptional(),
        force_ctas_schema: z
          .string()
          .min(0)
          .max(250)
          .nullable()
          .meta({
            description:
              'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
          })
          .exactOptional(),
        impersonate_user: z
          .boolean()
          .meta({
            description:
              'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.any())
          .meta({ description: 'DB-specific parameters for configuration' })
          .exactOptional(),
        server_cert: z
          .string()
          .nullable()
          .meta({
            description:
              '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
          })
          .exactOptional(),
        sqlalchemy_uri: z
          .string()
          .min(0)
          .max(1024)
          .meta({
            description:
              '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: DatabaseRestApiPutSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasePk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkFunctionNames: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(DatabaseFunctionNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkRelatedObjects: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(DatabaseRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSchemas: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(SchemasResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSelectStarTableName: t.procedure
    .input(z.object({ pk: z.int(), table_name: z.string(), schema_name: z.string() }))
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSelectStarTableNameSchemaName: t.procedure
    .input(z.object({ pk: z.int(), table_name: z.string(), schema_name: z.string() }))
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkTableTableNameSchemaName: t.procedure
    .input(z.object({ pk: z.int(), table_name: z.string(), schema_name: z.string() }))
    .output(TableMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
