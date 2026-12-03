import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.description('The total record count on the backend')),
          description_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The description for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice description for the column'] }),
              ),
            }),
          ),
          ids: v.pipe(
            v.array(v.string()),
            v.description("A list of item ids, useful when you don't know the column id"),
          ),
          label_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The label for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice label for the column'] }),
              ),
            }),
          ),
          list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          list_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['List Items'] }),
          ),
          order_columns: v.pipe(
            v.array(v.string()),
            v.description('A list of allowed columns to sort'),
          ),
          result: v.pipe(
            v.array(DatabaseRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabase: t.procedure
    .input(DatabaseRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: DatabaseRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseInfo: t.procedure
    .output(
      v.partial(
        v.object({
          add_columns: v.object({}),
          edit_columns: v.object({}),
          filters: v.partial(
            v.object({
              column_name: v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The filter name. Will be translated by babel'),
                    ),
                    operator: v.pipe(
                      v.string(),
                      v.description('The filter operation key to use on list filters'),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: v.pipe(
            v.array(v.string()),
            v.description('The user permissions for this API resource'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseAvailable: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            available_drivers: v.pipe(
              v.array(v.string()),
              v.description('Installed drivers for the engine'),
            ),
            default_driver: v.pipe(v.string(), v.description('Default driver for the engine')),
            engine: v.pipe(v.string(), v.description('Name of the SQLAlchemy engine')),
            name: v.pipe(v.string(), v.description('Name of the database')),
            parameters: v.pipe(
              v.object({}),
              v.description('JSON schema defining the needed parameters'),
            ),
            preferred: v.pipe(v.boolean(), v.description('Is the database preferred?')),
            sqlalchemy_uri_placeholder: v.pipe(
              v.string(),
              v.description('Example placeholder for the SQLAlchemy URI'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDatabaseImport: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabaseTestConnection: t.procedure
    .input(DatabaseTestConnectionSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabaseValidateParameters: t.procedure
    .input(DatabaseValidateParametersSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          description_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The description for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice description for the column'] }),
              ),
            }),
          ),
          id: v.pipe(v.string(), v.description('The item id')),
          label_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The label for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice label for the column'] }),
              ),
            }),
          ),
          result: DatabaseRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasePk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        allow_csv_upload: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
            ),
          ),
        ),
        allow_ctas: v.optional(
          v.pipe(v.boolean(), v.description('Allow CREATE TABLE AS option in SQL Lab')),
        ),
        allow_cvas: v.optional(
          v.pipe(v.boolean(), v.description('Allow CREATE VIEW AS option in SQL Lab')),
        ),
        allow_dml: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
            ),
          ),
        ),
        allow_multi_schema_metadata_fetch: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
            ),
          ),
        ),
        allow_run_async: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
            ),
          ),
        ),
        cache_timeout: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
            ),
          ),
        ),
        configuration_method: v.pipe(
          v.optional(v.any(), 'sqlalchemy_form'),
          v.description(
            'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
          ),
        ),
        database_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
            v.description('A database name to identify this connection.'),
          ),
        ),
        encrypted_extra: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
            ),
          ),
        ),
        engine: v.optional(
          v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use')),
        ),
        expose_in_sqllab: v.optional(
          v.pipe(v.boolean(), v.description('Expose this database to SQLLab')),
        ),
        extra: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
            ),
          ),
        ),
        force_ctas_schema: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
            v.description(
              'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
            ),
          ),
        ),
        impersonate_user: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('DB-specific parameters for configuration'),
          ),
        ),
        server_cert: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
            ),
          ),
        ),
        sqlalchemy_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description(
              '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: DatabaseRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkFunctionNames: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(DatabaseFunctionNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkRelatedObjects: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(DatabaseRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSchemas: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(SchemasResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSelectStarTableName: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        table_name: v.string(),
        schema_name: v.string(),
      }),
    )
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSelectStarTableNameSchemaName: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        table_name: v.string(),
        schema_name: v.string(),
      }),
    )
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkTableTableNameSchemaName: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        table_name: v.string(),
        schema_name: v.string(),
      }),
    )
    .output(TableMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
