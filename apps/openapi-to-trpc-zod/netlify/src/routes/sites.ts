import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: z.string().exactOptional(),
        filter: z.enum(['all', 'owner', 'guest']).exactOptional(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSites: t.procedure
    .input(z.object({ configure_dns: z.boolean().exactOptional(), body: SiteSetupSchema }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteId: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteId: t.procedure.input(z.object({ site_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSitesSiteId: t.procedure
    .input(z.object({ site_id: z.string(), body: SiteSetupSchema }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSsl: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(SniCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdSsl: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        certificate: z.string().exactOptional(),
        key: z.string().exactOptional(),
        ca_certificates: z.string().exactOptional(),
      }),
    )
    .output(SniCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSslCertificates: t.procedure
    .input(z.object({ site_id: z.string(), domain: z.string() }))
    .output(z.array(SniCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFunctions: t.procedure
    .input(z.object({ site_id: z.string(), filter: z.string().exactOptional() }))
    .output(z.array(SiteFunctionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdForms: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(FormSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdFormsFormId: t.procedure
    .input(z.object({ site_id: z.string(), form_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSubmissions: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFiles: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssets: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdAssets: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        name: z.string(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        content_type: z.string(),
        visibility: z.string().exactOptional(),
      }),
    )
    .output(AssetSignatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssetsAssetId: t.procedure
    .input(z.object({ site_id: z.string(), asset_id: z.string() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdAssetsAssetId: t.procedure
    .input(z.object({ site_id: z.string(), asset_id: z.string(), state: z.string() }))
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdAssetsAssetId: t.procedure
    .input(z.object({ site_id: z.string(), asset_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAssetsAssetIdPublicSignature: t.procedure
    .input(z.object({ site_id: z.string(), asset_id: z.string() }))
    .output(AssetPublicSignatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdFilesFilePath: t.procedure
    .input(z.object({ site_id: z.string(), file_path: z.string() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSnippets: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(SnippetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdSnippets: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        id: z.int32().exactOptional(),
        title: z.string().exactOptional(),
        general: z.string().exactOptional(),
        general_position: z.string().exactOptional(),
        goal: z.string().exactOptional(),
        goal_position: z.string().exactOptional(),
      }),
    )
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdSnippetsSnippetId: t.procedure
    .input(z.object({ site_id: z.string(), snippet_id: z.string() }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdSnippetsSnippetId: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        snippet_id: z.string(),
        id: z.int32().exactOptional(),
        title: z.string().exactOptional(),
        general: z.string().exactOptional(),
        general_position: z.string().exactOptional(),
        goal: z.string().exactOptional(),
        goal_position: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdSnippetsSnippetId: t.procedure
    .input(z.object({ site_id: z.string(), snippet_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdMetadata: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdMetadata: t.procedure
    .input(z.object({ site_id: z.string(), body: MetadataSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuildHooks: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(BuildHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdBuildHooks: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
      }),
    )
    .output(BuildHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuildHooksId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .output(BuildHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdBuildHooksId: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        id: z.string(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdBuildHooksId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploys: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        'deploy-previews': z.boolean().exactOptional(),
        production: z.boolean().exactOptional(),
        state: z
          .enum([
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
          ])
          .exactOptional(),
        branch: z.string().exactOptional(),
        'latest-published': z.boolean().exactOptional(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(DeploySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploys: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        'deploy-previews': z.boolean().exactOptional(),
        production: z.boolean().exactOptional(),
        state: z
          .enum([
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
          ])
          .exactOptional(),
        branch: z.string().exactOptional(),
        'latest-published': z.boolean().exactOptional(),
        title: z.string().exactOptional(),
        files: z
          .object({})
          .meta({ description: 'A hash mapping file paths to SHA1 digests of the file contents.' })
          .exactOptional(),
        zip: z
          .file()
          .meta({
            description:
              "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
          })
          .exactOptional(),
        draft: z.boolean().exactOptional(),
        async: z.boolean().exactOptional(),
        functions: z.object({}).exactOptional(),
        edge_functions: z
          .object({})
          .meta({
            description:
              "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
          })
          .exactOptional(),
        server: z
          .object({
            sha: z.string().meta({ description: 'The SHA256 digest of the server bundle.' }),
            region: z
              .string()
              .meta({
                description:
                  'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
              })
              .exactOptional(),
            instance_size: z
              .enum(['small', 'medium', 'large'])
              .meta({
                description:
                  'The size of the instances the server runs on. A default size is used when\nabsent.\n',
              })
              .exactOptional(),
            routes: z
              .array(FunctionRouteSchema)
              .meta({ description: 'The paths the server handles.' })
              .exactOptional(),
            excluded_routes: z
              .array(ExcludedFunctionRouteSchema)
              .meta({ description: 'Paths within `routes` that the server does not handle.' })
              .exactOptional(),
            runtime_version: z
              .string()
              .meta({
                description:
                  'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
              })
              .exactOptional(),
            scale: z
              .object({
                min: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .nullable()
                  .meta({
                    description:
                      'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                  })
                  .exactOptional(),
                max: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(1n))
                  .nullable()
                  .meta({
                    description:
                      "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'How many instances of the server run.' })
              .exactOptional(),
          })
          .meta({
            description:
              "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
          })
          .exactOptional(),
        function_schedules: z.array(FunctionScheduleSchema).exactOptional(),
        functions_config: z.record(z.string(), FunctionConfigSchema).exactOptional(),
        framework: z.string().exactOptional(),
        framework_version: z.string().exactOptional(),
        environment: z
          .array(DeployEnvironmentVariableSchema)
          .meta({
            description:
              'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
          })
          .exactOptional(),
      }),
    )
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeploysDeployId: t.procedure
    .input(z.object({ site_id: z.string(), deploy_id: z.string() }))
    .output(DeploySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDeploysDeployId: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        deploy_id: z.string(),
        commit_ref: z.string().exactOptional(),
        files: z
          .object({})
          .meta({ description: 'A hash mapping file paths to SHA1 digests of the file contents.' })
          .exactOptional(),
        zip: z
          .file()
          .meta({
            description:
              "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
          })
          .exactOptional(),
        draft: z.boolean().exactOptional(),
        async: z.boolean().exactOptional(),
        functions: z.object({}).exactOptional(),
        edge_functions: z
          .object({})
          .meta({
            description:
              "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
          })
          .exactOptional(),
        server: z
          .object({
            sha: z.string().meta({ description: 'The SHA256 digest of the server bundle.' }),
            region: z
              .string()
              .meta({
                description:
                  'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
              })
              .exactOptional(),
            instance_size: z
              .enum(['small', 'medium', 'large'])
              .meta({
                description:
                  'The size of the instances the server runs on. A default size is used when\nabsent.\n',
              })
              .exactOptional(),
            routes: z
              .array(FunctionRouteSchema)
              .meta({ description: 'The paths the server handles.' })
              .exactOptional(),
            excluded_routes: z
              .array(ExcludedFunctionRouteSchema)
              .meta({ description: 'Paths within `routes` that the server does not handle.' })
              .exactOptional(),
            runtime_version: z
              .string()
              .meta({
                description:
                  'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
              })
              .exactOptional(),
            scale: z
              .object({
                min: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .nullable()
                  .meta({
                    description:
                      'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                  })
                  .exactOptional(),
                max: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(1n))
                  .nullable()
                  .meta({
                    description:
                      "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'How many instances of the server run.' })
              .exactOptional(),
          })
          .meta({
            description:
              "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
          })
          .exactOptional(),
        function_schedules: z.array(FunctionScheduleSchema).exactOptional(),
        functions_config: z.record(z.string(), FunctionConfigSchema).exactOptional(),
        branch: z.string().exactOptional(),
        framework: z.string().exactOptional(),
        framework_version: z.string().exactOptional(),
        environment: z
          .array(DeployEnvironmentVariableSchema)
          .meta({
            description:
              'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
          })
          .exactOptional(),
      }),
    )
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDeploysDeployId: t.procedure
    .input(z.object({ deploy_id: z.string(), site_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDeploysDeployIdRestore: t.procedure
    .input(z.object({ site_id: z.string(), deploy_id: z.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdBuilds: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(BuildSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdBuilds: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        branch: z.string().exactOptional(),
        clear_cache: z.boolean().exactOptional(),
        commit_sha: z.string().exactOptional(),
        draft: z.boolean().exactOptional(),
        image: z.string().exactOptional(),
        review_id: z.int().exactOptional(),
        template_id: z.string().exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDeployedBranches: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(DeployedBranchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdUnlinkRepo: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdEnable: t.procedure.input(z.object({ site_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSitesSiteIdDisable: t.procedure
    .input(z.object({ site_id: z.string(), reason: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDns: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(DnsZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDns: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(DnsZoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdRollback: t.procedure.input(z.object({ site_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSitesSiteIdAgentRunners: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        prompt: z.string(),
        branch: z
          .string()
          .meta({ description: "Branch to start from. Defaults to the site's production branch." })
          .exactOptional(),
        deploy_id: z
          .string()
          .meta({ description: 'Deploy to start from. Takes precedence over `branch`.' })
          .exactOptional(),
        agent: z
          .string()
          .meta({ description: 'Agent to run, for example `claude` or `codex`.' })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Model for the agent to use. Omit to let Netlify choose.' })
          .exactOptional(),
        effort: z
          .enum(['low', 'medium', 'high'])
          .meta({ description: 'Reasoning effort. Omit to let the agent decide.' })
          .exactOptional(),
        mode: z
          .enum(['normal', 'ask'])
          .meta({
            description:
              '`normal` (the default) changes code; `ask` answers questions without changing code.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdServiceInstances: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(ServiceInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdServicesAddonInstances: t.procedure
    .input(z.object({ site_id: z.string(), addon: z.string(), body: z.object({}) }))
    .output(ServiceInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(z.object({ site_id: z.string(), addon: z.string(), instance_id: z.string() }))
    .output(ServiceInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        addon: z.string(),
        instance_id: z.string(),
        body: z.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdServicesAddonInstancesInstanceId: t.procedure
    .input(z.object({ site_id: z.string(), addon: z.string(), instance_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdIdentityIdentityIdUsersUserId: t.procedure
    .input(z.object({ site_id: z.string(), identity_id: z.string(), user_id: z.string() }))
    .output(IdentityUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdIdentityIdentityIdUsersLookup: t.procedure
    .input(z.object({ site_id: z.string(), identity_id: z.string(), email: z.string() }))
    .output(IdentityUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTrafficSplits: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(SplitTestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplits: t.procedure
    .input(z.object({ site_id: z.string(), branch_tests: z.object({}).exactOptional() }))
    .output(SplitTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdTrafficSplitsSplitTestId: t.procedure
    .input(z.object({ site_id: z.string(), split_test_id: z.string() }))
    .output(SplitTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdTrafficSplitsSplitTestId: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        split_test_id: z.string(),
        branch_tests: z.object({}).exactOptional(),
      }),
    )
    .output(SplitTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplitsSplitTestIdPublish: t.procedure
    .input(z.object({ site_id: z.string(), split_test_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublish: t.procedure
    .input(z.object({ site_id: z.string(), split_test_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServers: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(DevServerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServers: t.procedure
    .input(z.object({ site_id: z.string(), branch: z.string().exactOptional() }))
    .output(z.array(DevServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDevServers: t.procedure
    .input(z.object({ site_id: z.string(), branch: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServersDevServerId: t.procedure
    .input(z.object({ site_id: z.string(), dev_server_id: z.string() }))
    .output(DevServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServersDevServerIdState: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        dev_server_id: z.string(),
        state: z.enum(['starting', 'live', 'error', 'done']),
        task_id: z.string().exactOptional(),
        error: z.string().exactOptional(),
      }),
    )
    .output(DevServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServerHooks: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(z.array(DevServerHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDevServerHooks: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        type: z.enum(['new_dev_server', 'content_refresh']).exactOptional(),
      }),
    )
    .output(DevServerHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDevServerHooksId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .output(DevServerHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDevServerHooksId: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        id: z.string(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        type: z.enum(['new_dev_server', 'content_refresh']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDevServerHooksId: t.procedure
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdAiGatewayToken: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(AiGatewayTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabase: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        role: z.enum(['netlifydb_owner', 'netlifydb_readonly']).exactOptional(),
      }),
    )
    .output(DatabaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabase: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        region: z
          .string()
          .meta({
            description:
              "The region where the database should be created. Defaults to the site's functions region if not specified.",
          })
          .exactOptional(),
      }),
    )
    .output(DatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabase: t.procedure.input(z.object({ site_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSitesSiteIdDatabaseBranch: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        parent_branch_id: z
          .string()
          .meta({
            description:
              'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
          })
          .exactOptional(),
        branch_id: z.string().meta({ description: 'The branch identifier' }),
        metadata: z
          .any()
          .meta({ description: 'Arbitrary metadata to associate with the branch' })
          .exactOptional(),
      }),
    )
    .output(DatabaseBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseBranches: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(DatabaseBranchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseBranchBranchId: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        branch_id: z.string(),
        role: z.enum(['netlifydb_owner', 'netlifydb_readonly']).exactOptional(),
      }),
    )
    .output(DatabaseBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseBranchBranchId: t.procedure
    .input(z.object({ site_id: z.string(), branch_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseBranchBranchIdReset: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        branch_id: z.string(),
        force: z.boolean().exactOptional(),
        role: z.enum(['netlifydb_owner', 'netlifydb_readonly']).exactOptional(),
        source_branch_id: z
          .string()
          .meta({
            description:
              'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
          })
          .exactOptional(),
      }),
    )
    .output(ResetDatabaseBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDatabaseBranchBranchIdComputeSettings: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        branch_id: z.string(),
        min_cu: z
          .number()
          .min(0.25)
          .max(16)
          .nullable()
          .meta({
            description:
              'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
          })
          .exactOptional(),
        max_cu: z
          .number()
          .min(0.25)
          .max(16)
          .nullable()
          .meta({
            description:
              'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
          })
          .exactOptional(),
        sleep_timeout_seconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n))
          .nullable()
          .meta({
            description:
              'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
          })
          .exactOptional(),
      }),
    )
    .output(DatabaseComputeSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(DatabaseComputeSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        min_cu: z
          .number()
          .min(0.25)
          .max(16)
          .nullable()
          .meta({
            description:
              'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
          })
          .exactOptional(),
        max_cu: z
          .number()
          .min(0.25)
          .max(16)
          .nullable()
          .meta({
            description:
              'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
          })
          .exactOptional(),
        sleep_timeout_seconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n))
          .nullable()
          .meta({
            description:
              'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
          })
          .exactOptional(),
      }),
    )
    .output(DatabaseComputeSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseComputeSettings: t.procedure
    .input(z.object({ site_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseMigrations: t.procedure
    .input(z.object({ site_id: z.string(), branch: z.string().exactOptional() }))
    .output(ListDatabaseMigrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseMigrationsName: t.procedure
    .input(z.object({ site_id: z.string(), name: z.string(), branch: z.string().exactOptional() }))
    .output(DatabaseMigrationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseMigrationsDeployId: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        deploy_id: z.string(),
        dry_run: z
          .boolean()
          .meta({ description: 'If true, validates migrations without applying them.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseSnapshot: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        branch_id: z
          .string()
          .meta({
            description:
              'The ID of the branch to snapshot. Defaults to "production" if not specified.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'A name for the snapshot' }).exactOptional(),
        metadata: DatabaseSnapshotMetadataSchema.exactOptional(),
      }),
    )
    .output(DatabaseSnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIdDatabaseSnapshots: t.procedure
    .input(z.object({ site_id: z.string() }))
    .output(DatabaseSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSitesSiteIdDatabaseSnapshotSnapshotId: t.procedure
    .input(z.object({ site_id: z.string(), snapshot_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSitesSiteIdDatabaseSnapshotSnapshotIdRestore: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        snapshot_id: z.string(),
        branch_id: z
          .string()
          .meta({
            description:
              'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
