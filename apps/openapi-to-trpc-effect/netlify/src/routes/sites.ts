import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  AgentRunnerSchema,
  AiGatewayTokenSchema,
  AssetPublicSignatureSchema,
  AssetSchema,
  AssetSignatureSchema,
  BuildHookSchema,
  BuildSchema,
  DatabaseBranchResponseSchema,
  DatabaseBranchesResponseSchema,
  DatabaseComputeSettingsSchema,
  DatabaseMigrationDetailSchema,
  DatabaseResponseSchema,
  DatabaseSnapshotMetadataSchema,
  DatabaseSnapshotSchema,
  DatabaseSnapshotsResponseSchema,
  DeployEnvironmentVariableSchema,
  DeploySchema,
  DeployedBranchSchema,
  DevServerHookSchema,
  DevServerSchema,
  DnsZoneSchema,
  ExcludedFunctionRouteSchema,
  FileSchema,
  FormSchema,
  FunctionConfigSchema,
  FunctionRouteSchema,
  FunctionScheduleSchema,
  IdentityUserSchema,
  ListDatabaseMigrationsResponseSchema,
  MetadataSchema,
  ResetDatabaseBranchResponseSchema,
  ServiceInstanceSchema,
  SiteFunctionSchema,
  SiteSchema,
  SiteSetupSchema,
  SniCertificateSchema,
  SnippetSchema,
  SplitTestSchema,
  SplitTestsSchema,
  SubmissionSchema,
} from '../components'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.Literals(['all', 'owner', 'guest'])),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SiteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ configure_dns: Schema.optionalKey(Schema.Boolean), body: SiteSetupSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSitesSiteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, body: SiteSetupSchema })),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSsl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SniCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdSsl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          certificate: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          ca_certificates: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SniCertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSslCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, domain: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SniCertificateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, filter: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SiteFunctionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdForms: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(FormSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdFormsFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, form_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubmissionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(FileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          name: Schema.String,
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          content_type: Schema.String,
          visibility: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSignatureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, asset_id: Schema.String, state: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssetsAssetIdPublicSignature: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, asset_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AssetPublicSignatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFilesFilePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, file_path: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSnippets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SnippetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdSnippets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          title: Schema.optionalKey(Schema.String),
          general: Schema.optionalKey(Schema.String),
          general_position: Schema.optionalKey(Schema.String),
          goal: Schema.optionalKey(Schema.String),
          goal_position: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSnippetsSnippetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnippetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdSnippetsSnippetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          snippet_id: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          title: Schema.optionalKey(Schema.String),
          general: Schema.optionalKey(Schema.String),
          general_position: Schema.optionalKey(Schema.String),
          goal: Schema.optionalKey(Schema.String),
          goal_position: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdSnippetsSnippetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, body: MetadataSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuildHooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BuildHookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdBuildHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          title: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildHookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuildHooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BuildHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdBuildHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          id: Schema.String,
          title: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdBuildHooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          'deploy-previews': Schema.optionalKey(Schema.Boolean),
          production: Schema.optionalKey(Schema.Boolean),
          state: Schema.optionalKey(
            Schema.Literals([
              'new',
              'pending_review',
              'accepted',
              'rejected',
              'enqueued',
              'building',
              'uploading',
              'uploaded',
              'preparing',
              'prepared',
              'processing',
              'processed',
              'ready',
              'error',
              'retrying',
            ]),
          ),
          branch: Schema.optionalKey(Schema.String),
          'latest-published': Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DeploySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          'deploy-previews': Schema.optionalKey(Schema.Boolean),
          production: Schema.optionalKey(Schema.Boolean),
          state: Schema.optionalKey(
            Schema.Literals([
              'new',
              'pending_review',
              'accepted',
              'rejected',
              'enqueued',
              'building',
              'uploading',
              'uploaded',
              'preparing',
              'prepared',
              'processing',
              'processed',
              'ready',
              'error',
              'retrying',
            ]),
          ),
          branch: Schema.optionalKey(Schema.String),
          'latest-published': Schema.optionalKey(Schema.Boolean),
          title: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A hash mapping file paths to SHA1 digests of the file contents.',
            }),
          ),
          zip: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
            }),
          ),
          draft: Schema.optionalKey(Schema.Boolean),
          async: Schema.optionalKey(Schema.Boolean),
          functions: Schema.optionalKey(Schema.Struct({})),
          edge_functions: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
            }),
          ),
          server: Schema.optionalKey(
            Schema.Struct({
              sha: Schema.String.annotate({
                description: 'The SHA256 digest of the server bundle.',
              }),
              region: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
                }),
              ),
              instance_size: Schema.optionalKey(
                Schema.Literals(['small', 'medium', 'large']).annotate({
                  description:
                    'The size of the instances the server runs on. A default size is used when\nabsent.\n',
                }),
              ),
              routes: Schema.optionalKey(
                Schema.Array(FunctionRouteSchema).annotate({
                  description: 'The paths the server handles.',
                }),
              ),
              excluded_routes: Schema.optionalKey(
                Schema.Array(ExcludedFunctionRouteSchema).annotate({
                  description: 'Paths within `routes` that the server does not handle.',
                }),
              ),
              runtime_version: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
                }),
              ),
              scale: Schema.optionalKey(
                Schema.Struct({
                  min: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                    ).annotate({
                      description:
                        'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                    }),
                  ),
                  max: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(1n),
                        ),
                    ).annotate({
                      description:
                        "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                    }),
                  ),
                }).annotate({ description: 'How many instances of the server run.' }),
              ),
            }).annotate({
              description:
                "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
            }),
          ),
          function_schedules: Schema.optionalKey(Schema.Array(FunctionScheduleSchema)),
          functions_config: Schema.optionalKey(Schema.Record(Schema.String, FunctionConfigSchema)),
          framework: Schema.optionalKey(Schema.String),
          framework_version: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.Array(DeployEnvironmentVariableSchema).annotate({
              description:
                'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploysDeployId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDeploysDeployId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          deploy_id: Schema.String,
          commit_ref: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A hash mapping file paths to SHA1 digests of the file contents.',
            }),
          ),
          zip: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
            }),
          ),
          draft: Schema.optionalKey(Schema.Boolean),
          async: Schema.optionalKey(Schema.Boolean),
          functions: Schema.optionalKey(Schema.Struct({})),
          edge_functions: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
            }),
          ),
          server: Schema.optionalKey(
            Schema.Struct({
              sha: Schema.String.annotate({
                description: 'The SHA256 digest of the server bundle.',
              }),
              region: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
                }),
              ),
              instance_size: Schema.optionalKey(
                Schema.Literals(['small', 'medium', 'large']).annotate({
                  description:
                    'The size of the instances the server runs on. A default size is used when\nabsent.\n',
                }),
              ),
              routes: Schema.optionalKey(
                Schema.Array(FunctionRouteSchema).annotate({
                  description: 'The paths the server handles.',
                }),
              ),
              excluded_routes: Schema.optionalKey(
                Schema.Array(ExcludedFunctionRouteSchema).annotate({
                  description: 'Paths within `routes` that the server does not handle.',
                }),
              ),
              runtime_version: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
                }),
              ),
              scale: Schema.optionalKey(
                Schema.Struct({
                  min: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                    ).annotate({
                      description:
                        'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                    }),
                  ),
                  max: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(1n),
                        ),
                    ).annotate({
                      description:
                        "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                    }),
                  ),
                }).annotate({ description: 'How many instances of the server run.' }),
              ),
            }).annotate({
              description:
                "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
            }),
          ),
          function_schedules: Schema.optionalKey(Schema.Array(FunctionScheduleSchema)),
          functions_config: Schema.optionalKey(Schema.Record(Schema.String, FunctionConfigSchema)),
          branch: Schema.optionalKey(Schema.String),
          framework: Schema.optionalKey(Schema.String),
          framework_version: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.Array(DeployEnvironmentVariableSchema).annotate({
              description:
                'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDeploysDeployId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deploy_id: Schema.String, site_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploysDeployIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BuildSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          branch: Schema.optionalKey(Schema.String),
          clear_cache: Schema.optionalKey(Schema.Boolean),
          commit_sha: Schema.optionalKey(Schema.String),
          draft: Schema.optionalKey(Schema.Boolean),
          image: Schema.optionalKey(Schema.String),
          review_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          template_id: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeployedBranches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DeployedBranchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdUnlinkRepo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, reason: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DnsZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DnsZoneSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdRollback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdAgentRunners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          prompt: Schema.String,
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description: "Branch to start from. Defaults to the site's production branch.",
            }),
          ),
          deploy_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Deploy to start from. Takes precedence over `branch`.',
            }),
          ),
          agent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Agent to run, for example `claude` or `codex`.',
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Model for the agent to use. Omit to let Netlify choose.',
            }),
          ),
          effort: Schema.optionalKey(
            Schema.Literals(['low', 'medium', 'high']).annotate({
              description: 'Reasoning effort. Omit to let the agent decide.',
            }),
          ),
          mode: Schema.optionalKey(
            Schema.Literals(['normal', 'ask']).annotate({
              description:
                '`normal` (the default) changes code; `ask` answers questions without changing code.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRunnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdServiceInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceInstanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdServicesAddonInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, body: Schema.Struct({}) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          addon: Schema.String,
          instance_id: Schema.String,
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdIdentityIdentityIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          identity_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdIdentityIdentityIdUsersLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, identity_id: Schema.String, email: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTrafficSplits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SplitTestsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          branch_tests: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitTestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTrafficSplitsSplitTestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitTestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdTrafficSplitsSplitTestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          split_test_id: Schema.String,
          branch_tests: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitTestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplitsSplitTestIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DevServerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DevServerSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDevServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServersDevServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, dev_server_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevServerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServersDevServerIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          dev_server_id: Schema.String,
          state: Schema.Literals(['starting', 'live', 'error', 'done']),
          task_id: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServerHooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DevServerHookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServerHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          title: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['new_dev_server', 'content_refresh'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevServerHookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServerHooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DevServerHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDevServerHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          id: Schema.String,
          title: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['new_dev_server', 'content_refresh'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDevServerHooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAiGatewayToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AiGatewayTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The region where the database should be created. Defaults to the site's functions region if not specified.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          parent_branch_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
            }),
          ),
          branch_id: Schema.String.annotate({ description: 'The branch identifier' }),
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Arbitrary metadata to associate with the branch',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseBranchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseBranches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatabaseBranchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseBranchBranchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          branch_id: Schema.String,
          role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseBranchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseBranchBranchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseBranchBranchIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          branch_id: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
          role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
          source_branch_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResetDatabaseBranchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDatabaseBranchBranchIdComputeSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          branch_id: Schema.String,
          min_cu: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0.25),
                Schema.isLessThanOrEqualTo(16),
              ),
            ).annotate({
              description:
                'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
            }),
          ),
          max_cu: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0.25),
                Schema.isLessThanOrEqualTo(16),
              ),
            ).annotate({
              description:
                'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
            }),
          ),
          sleep_timeout_seconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(-1n),
                ),
            ).annotate({
              description:
                'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          min_cu: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0.25),
                Schema.isLessThanOrEqualTo(16),
              ),
            ).annotate({
              description:
                'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
            }),
          ),
          max_cu: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0.25),
                Schema.isLessThanOrEqualTo(16),
              ),
            ).annotate({
              description:
                'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
            }),
          ),
          sleep_timeout_seconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(-1n),
                ),
            ).annotate({
              description:
                'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseMigrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, branch: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatabaseMigrationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseMigrationsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          name: Schema.String,
          branch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseMigrationDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseMigrationsDeployId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          deploy_id: Schema.String,
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, validates migrations without applying them.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          branch_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the branch to snapshot. Defaults to "production" if not specified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A name for the snapshot' }),
          ),
          metadata: Schema.optionalKey(DatabaseSnapshotMetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseSnapshotSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatabaseSnapshotsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseSnapshotSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ site_id: Schema.String, snapshot_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseSnapshotSnapshotIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          snapshot_id: Schema.String,
          branch_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
