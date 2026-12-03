import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          name: v.string(),
          filter: v.picklist(['all', 'owner', 'guest']),
          page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSites: t.procedure
    .input(v.object({ configure_dns: v.optional(v.boolean()), body: SiteSetupSchema }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteId: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteId: t.procedure.input(v.object({ site_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSitesSiteId: t.procedure
    .input(v.object({ site_id: v.string(), body: SiteSetupSchema }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSsl: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(SniCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdSsl: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        certificate: v.optional(v.string()),
        key: v.optional(v.string()),
        ca_certificates: v.optional(v.string()),
      }),
    )
    .output(SniCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSslCertificates: t.procedure
    .input(v.object({ site_id: v.string(), domain: v.string() }))
    .output(v.array(SniCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFunctions: t.procedure
    .input(v.object({ site_id: v.string(), filter: v.optional(v.string()) }))
    .output(v.array(SiteFunctionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdForms: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(FormSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdFormsFormId: t.procedure
    .input(v.object({ site_id: v.string(), form_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSubmissions: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(SubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFiles: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssets: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdAssets: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        name: v.string(),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content_type: v.string(),
        visibility: v.optional(v.string()),
      }),
    )
    .output(AssetSignatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssetsAssetId: t.procedure
    .input(v.object({ site_id: v.string(), asset_id: v.string() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdAssetsAssetId: t.procedure
    .input(v.object({ site_id: v.string(), asset_id: v.string(), state: v.string() }))
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdAssetsAssetId: t.procedure
    .input(v.object({ site_id: v.string(), asset_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssetsAssetIdPublicSignature: t.procedure
    .input(v.object({ site_id: v.string(), asset_id: v.string() }))
    .output(AssetPublicSignatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFilesFilePath: t.procedure
    .input(v.object({ site_id: v.string(), file_path: v.string() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSnippets: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(SnippetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdSnippets: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        title: v.optional(v.string()),
        general: v.optional(v.string()),
        general_position: v.optional(v.string()),
        goal: v.optional(v.string()),
        goal_position: v.optional(v.string()),
      }),
    )
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSnippetsSnippetId: t.procedure
    .input(v.object({ site_id: v.string(), snippet_id: v.string() }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdSnippetsSnippetId: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        snippet_id: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        title: v.optional(v.string()),
        general: v.optional(v.string()),
        general_position: v.optional(v.string()),
        goal: v.optional(v.string()),
        goal_position: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdSnippetsSnippetId: t.procedure
    .input(v.object({ site_id: v.string(), snippet_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdMetadata: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdMetadata: t.procedure
    .input(v.object({ site_id: v.string(), body: MetadataSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuildHooks: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(BuildHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdBuildHooks: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
      }),
    )
    .output(BuildHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuildHooksId: t.procedure
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .output(BuildHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdBuildHooksId: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        id: v.string(),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdBuildHooksId: t.procedure
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploys: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        'deploy-previews': v.optional(v.boolean()),
        production: v.optional(v.boolean()),
        state: v.optional(
          v.picklist([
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
        branch: v.optional(v.string()),
        'latest-published': v.optional(v.boolean()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(DeploySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploys: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        'deploy-previews': v.optional(v.boolean()),
        production: v.optional(v.boolean()),
        state: v.optional(
          v.picklist([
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
        branch: v.optional(v.string()),
        'latest-published': v.optional(v.boolean()),
        title: v.optional(v.string()),
        files: v.optional(
          v.pipe(
            v.object({}),
            v.description('A hash mapping file paths to SHA1 digests of the file contents.'),
          ),
        ),
        zip: v.optional(
          v.pipe(
            v.file(),
            v.description(
              "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
            ),
          ),
        ),
        draft: v.optional(v.boolean()),
        async: v.optional(v.boolean()),
        functions: v.optional(v.object({})),
        edge_functions: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
            ),
          ),
        ),
        server: v.optional(
          v.pipe(
            v.object({
              sha: v.pipe(v.string(), v.description('The SHA256 digest of the server bundle.')),
              region: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
                  ),
                ),
              ),
              instance_size: v.optional(
                v.pipe(
                  v.picklist(['small', 'medium', 'large']),
                  v.description(
                    'The size of the instances the server runs on. A default size is used when\nabsent.\n',
                  ),
                ),
              ),
              routes: v.optional(
                v.pipe(
                  v.array(FunctionRouteSchema),
                  v.description('The paths the server handles.'),
                ),
              ),
              excluded_routes: v.optional(
                v.pipe(
                  v.array(ExcludedFunctionRouteSchema),
                  v.description('Paths within `routes` that the server does not handle.'),
                ),
              ),
              runtime_version: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
                  ),
                ),
              ),
              scale: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      min: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                        ),
                        v.description(
                          'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                        ),
                      ),
                      max: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(1n),
                          ),
                        ),
                        v.description(
                          "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                        ),
                      ),
                    }),
                  ),
                  v.description('How many instances of the server run.'),
                ),
              ),
            }),
            v.description(
              "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
            ),
          ),
        ),
        function_schedules: v.optional(v.array(FunctionScheduleSchema)),
        functions_config: v.optional(v.record(v.string(), FunctionConfigSchema)),
        framework: v.optional(v.string()),
        framework_version: v.optional(v.string()),
        environment: v.optional(
          v.pipe(
            v.array(DeployEnvironmentVariableSchema),
            v.description(
              'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
            ),
          ),
        ),
      }),
    )
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploysDeployId: t.procedure
    .input(v.object({ site_id: v.string(), deploy_id: v.string() }))
    .output(DeploySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDeploysDeployId: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        deploy_id: v.string(),
        commit_ref: v.optional(v.string()),
        files: v.optional(
          v.pipe(
            v.object({}),
            v.description('A hash mapping file paths to SHA1 digests of the file contents.'),
          ),
        ),
        zip: v.optional(
          v.pipe(
            v.file(),
            v.description(
              "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
            ),
          ),
        ),
        draft: v.optional(v.boolean()),
        async: v.optional(v.boolean()),
        functions: v.optional(v.object({})),
        edge_functions: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
            ),
          ),
        ),
        server: v.optional(
          v.pipe(
            v.object({
              sha: v.pipe(v.string(), v.description('The SHA256 digest of the server bundle.')),
              region: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
                  ),
                ),
              ),
              instance_size: v.optional(
                v.pipe(
                  v.picklist(['small', 'medium', 'large']),
                  v.description(
                    'The size of the instances the server runs on. A default size is used when\nabsent.\n',
                  ),
                ),
              ),
              routes: v.optional(
                v.pipe(
                  v.array(FunctionRouteSchema),
                  v.description('The paths the server handles.'),
                ),
              ),
              excluded_routes: v.optional(
                v.pipe(
                  v.array(ExcludedFunctionRouteSchema),
                  v.description('Paths within `routes` that the server does not handle.'),
                ),
              ),
              runtime_version: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
                  ),
                ),
              ),
              scale: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      min: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                        ),
                        v.description(
                          'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                        ),
                      ),
                      max: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(1n),
                          ),
                        ),
                        v.description(
                          "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                        ),
                      ),
                    }),
                  ),
                  v.description('How many instances of the server run.'),
                ),
              ),
            }),
            v.description(
              "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
            ),
          ),
        ),
        function_schedules: v.optional(v.array(FunctionScheduleSchema)),
        functions_config: v.optional(v.record(v.string(), FunctionConfigSchema)),
        branch: v.optional(v.string()),
        framework: v.optional(v.string()),
        framework_version: v.optional(v.string()),
        environment: v.optional(
          v.pipe(
            v.array(DeployEnvironmentVariableSchema),
            v.description(
              'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
            ),
          ),
        ),
      }),
    )
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDeploysDeployId: t.procedure
    .input(v.object({ deploy_id: v.string(), site_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploysDeployIdRestore: t.procedure
    .input(v.object({ site_id: v.string(), deploy_id: v.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuilds: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(BuildSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdBuilds: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        branch: v.optional(v.string()),
        clear_cache: v.optional(v.boolean()),
        commit_sha: v.optional(v.string()),
        draft: v.optional(v.boolean()),
        image: v.optional(v.string()),
        review_id: v.optional(v.pipe(v.number(), v.integer())),
        template_id: v.optional(v.string()),
        title: v.optional(v.string()),
      }),
    )
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeployedBranches: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(DeployedBranchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdUnlinkRepo: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdEnable: t.procedure.input(v.object({ site_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSitesSiteIdDisable: t.procedure
    .input(v.object({ site_id: v.string(), reason: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDns: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(DnsZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDns: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(DnsZoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdRollback: t.procedure.input(v.object({ site_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSitesSiteIdAgentRunners: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        prompt: v.string(),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description("Branch to start from. Defaults to the site's production branch."),
          ),
        ),
        deploy_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Deploy to start from. Takes precedence over `branch`.'),
          ),
        ),
        agent: v.optional(
          v.pipe(v.string(), v.description('Agent to run, for example `claude` or `codex`.')),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description('Model for the agent to use. Omit to let Netlify choose.'),
          ),
        ),
        effort: v.optional(
          v.pipe(
            v.picklist(['low', 'medium', 'high']),
            v.description('Reasoning effort. Omit to let the agent decide.'),
          ),
        ),
        mode: v.optional(
          v.pipe(
            v.picklist(['normal', 'ask']),
            v.description(
              '`normal` (the default) changes code; `ask` answers questions without changing code.',
            ),
          ),
        ),
      }),
    )
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdServiceInstances: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(ServiceInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdServicesAddonInstances: t.procedure
    .input(v.object({ site_id: v.string(), addon: v.string(), body: v.object({}) }))
    .output(ServiceInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }))
    .output(ServiceInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        addon: v.string(),
        instance_id: v.string(),
        body: v.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdIdentityIdentityIdUsersUserId: t.procedure
    .input(v.object({ site_id: v.string(), identity_id: v.string(), user_id: v.string() }))
    .output(IdentityUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdIdentityIdentityIdUsersLookup: t.procedure
    .input(v.object({ site_id: v.string(), identity_id: v.string(), email: v.string() }))
    .output(IdentityUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTrafficSplits: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(SplitTestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplits: t.procedure
    .input(v.object({ site_id: v.string(), branch_tests: v.optional(v.object({})) }))
    .output(SplitTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTrafficSplitsSplitTestId: t.procedure
    .input(v.object({ site_id: v.string(), split_test_id: v.string() }))
    .output(SplitTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdTrafficSplitsSplitTestId: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        split_test_id: v.string(),
        branch_tests: v.optional(v.object({})),
      }),
    )
    .output(SplitTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplitsSplitTestIdPublish: t.procedure
    .input(v.object({ site_id: v.string(), split_test_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublish: t.procedure
    .input(v.object({ site_id: v.string(), split_test_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServers: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(DevServerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServers: t.procedure
    .input(v.object({ site_id: v.string(), branch: v.optional(v.string()) }))
    .output(v.array(DevServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDevServers: t.procedure
    .input(v.object({ site_id: v.string(), branch: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServersDevServerId: t.procedure
    .input(v.object({ site_id: v.string(), dev_server_id: v.string() }))
    .output(DevServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServersDevServerIdState: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        dev_server_id: v.string(),
        state: v.picklist(['starting', 'live', 'error', 'done']),
        task_id: v.optional(v.string()),
        error: v.optional(v.string()),
      }),
    )
    .output(DevServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServerHooks: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(v.array(DevServerHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServerHooks: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
        type: v.optional(v.picklist(['new_dev_server', 'content_refresh'])),
      }),
    )
    .output(DevServerHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServerHooksId: t.procedure
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .output(DevServerHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDevServerHooksId: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        id: v.string(),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
        type: v.optional(v.picklist(['new_dev_server', 'content_refresh'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDevServerHooksId: t.procedure
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAiGatewayToken: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(AiGatewayTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabase: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        role: v.optional(v.picklist(['netlifydb_owner', 'netlifydb_readonly'])),
      }),
    )
    .output(DatabaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabase: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The region where the database should be created. Defaults to the site's functions region if not specified.",
            ),
          ),
        ),
      }),
    )
    .output(DatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabase: t.procedure.input(v.object({ site_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSitesSiteIdDatabaseBranch: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        parent_branch_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
            ),
          ),
        ),
        branch_id: v.pipe(v.string(), v.description('The branch identifier')),
        metadata: v.optional(
          v.pipe(v.any(), v.description('Arbitrary metadata to associate with the branch')),
        ),
      }),
    )
    .output(DatabaseBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseBranches: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(DatabaseBranchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseBranchBranchId: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        branch_id: v.string(),
        role: v.optional(v.picklist(['netlifydb_owner', 'netlifydb_readonly'])),
      }),
    )
    .output(DatabaseBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseBranchBranchId: t.procedure
    .input(v.object({ site_id: v.string(), branch_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseBranchBranchIdReset: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        branch_id: v.string(),
        force: v.optional(v.boolean()),
        role: v.optional(v.picklist(['netlifydb_owner', 'netlifydb_readonly'])),
        source_branch_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
            ),
          ),
        ),
      }),
    )
    .output(ResetDatabaseBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDatabaseBranchBranchIdComputeSettings: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        branch_id: v.string(),
        min_cu: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0.25), v.maxValue(16))),
            v.description(
              'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
            ),
          ),
        ),
        max_cu: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0.25), v.maxValue(16))),
            v.description(
              'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
            ),
          ),
        ),
        sleep_timeout_seconds: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-1n),
              ),
            ),
            v.description(
              'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
            ),
          ),
        ),
      }),
    )
    .output(DatabaseComputeSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(DatabaseComputeSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        min_cu: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0.25), v.maxValue(16))),
            v.description(
              'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
            ),
          ),
        ),
        max_cu: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0.25), v.maxValue(16))),
            v.description(
              'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
            ),
          ),
        ),
        sleep_timeout_seconds: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-1n),
              ),
            ),
            v.description(
              'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
            ),
          ),
        ),
      }),
    )
    .output(DatabaseComputeSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(v.object({ site_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseMigrations: t.procedure
    .input(v.object({ site_id: v.string(), branch: v.optional(v.string()) }))
    .output(ListDatabaseMigrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseMigrationsName: t.procedure
    .input(v.object({ site_id: v.string(), name: v.string(), branch: v.optional(v.string()) }))
    .output(DatabaseMigrationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseMigrationsDeployId: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        deploy_id: v.string(),
        dry_run: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, validates migrations without applying them.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseSnapshot: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        branch_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the branch to snapshot. Defaults to "production" if not specified.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('A name for the snapshot'))),
        metadata: v.optional(DatabaseSnapshotMetadataSchema),
      }),
    )
    .output(DatabaseSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseSnapshots: t.procedure
    .input(v.object({ site_id: v.string() }))
    .output(DatabaseSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseSnapshotSnapshotId: t.procedure
    .input(v.object({ site_id: v.string(), snapshot_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseSnapshotSnapshotIdRestore: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        snapshot_id: v.string(),
        branch_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
