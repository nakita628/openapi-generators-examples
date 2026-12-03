import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccessTokenSchema,
  AccountMembershipSchema,
  AccountSetupSchema,
  AccountTypeSchema,
  AgentRunnerSchema,
  AgentRunnerSessionSchema,
  AiGatewayTokenSchema,
  AssetPublicSignatureSchema,
  AssetSchema,
  AssetSignatureSchema,
  AuditLogSchema,
  BuildHookSchema,
  BuildSchema,
  BuildStatusSchema,
  DatabaseBranchResponseSchema,
  DatabaseBranchesResponseSchema,
  DatabaseComputeSettingsSchema,
  DatabaseMigrationDetailSchema,
  DatabaseResponseSchema,
  DatabaseSnapshotMetadataSchema,
  DatabaseSnapshotSchema,
  DatabaseSnapshotsResponseSchema,
  DeployEnvironmentVariableSchema,
  DeployKeySchema,
  DeploySchema,
  DeployedBranchSchema,
  DevServerHookSchema,
  DevServerSchema,
  DnsRecordSchema,
  DnsRecordsSchema,
  DnsZoneSchema,
  DnsZoneSetupSchema,
  DnsZonesSchema,
  EnvVarSchema,
  EnvVarValueSchema,
  ExcludedFunctionRouteSchema,
  FileSchema,
  FormSchema,
  FunctionConfigSchema,
  FunctionRouteSchema,
  FunctionScheduleSchema,
  FunctionSchema,
  HookSchema,
  HookTypeSchema,
  IdentityUserSchema,
  ListDatabaseMigrationsResponseSchema,
  MemberSchema,
  MetadataSchema,
  PaymentMethodSchema,
  ProviderDefinitionSchema,
  PurgeSchema,
  ResetDatabaseBranchResponseSchema,
  ServiceInstanceSchema,
  ServiceSchema,
  SiteFunctionSchema,
  SiteSchema,
  SniCertificateSchema,
  SnippetSchema,
  SplitTestSchema,
  SplitTestsSchema,
  SubmissionSchema,
  TicketSchema,
  UserSchema,
} from './components'

export const contract = {
  getSites: oc
    .route({
      method: 'GET',
      path: '/sites',
      tags: ['site'],
      summary: 'List sites',
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        filter: z.enum(['all', 'owner', 'guest']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SiteSchema)),
  postSites: oc
    .route({
      method: 'POST',
      path: '/sites',
      tags: ['site'],
      summary: 'Create a site',
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
      successStatus: 201,
    })
    .input(z.object({ configure_dns: z.stringbool().exactOptional() }))
    .output(SiteSchema),
  getSitesSiteId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}',
      tags: ['site'],
      summary: 'Get a site',
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    })
    .input(z.object({ site_id: z.string() }))
    .output(SiteSchema),
  deleteSitesSiteId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}',
      tags: ['site'],
      summary: 'Delete a site',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(z.object({ site_id: z.string() })),
  patchSitesSiteId: oc
    .route({
      method: 'PATCH',
      path: '/sites/{site_id}',
      tags: ['site'],
      summary: 'Update a site',
      description:
        "**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [updateEnvVar](#tag/environmentVariables/operation/updateEnvVar) to update a site's environment variables.",
    })
    .input(z.object({ site_id: z.string() }))
    .output(SiteSchema),
  getSitesSiteIdSsl: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/ssl',
      tags: ['sniCertificate'],
      summary: "Get a site's TLS certificate",
    })
    .input(z.object({ site_id: z.string() }))
    .output(SniCertificateSchema),
  postSitesSiteIdSsl: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/ssl',
      tags: ['sniCertificate'],
      summary: "Provision or update a site's TLS certificate",
      description:
        "Provisions or updates a TLS certificate for the site.\n\n**Creating a certificate (site has no certificate):**\n- Omit certificate params to initiate Let's Encrypt provisioning\n- Provide certificate, key, and ca_certificates to upload a custom certificate\n\n**Updating a certificate (site already has a certificate):**\n- REQUIRES certificate, key, and ca_certificates to replace with a new custom certificate\n- Use POST /api/v1/sites/{site_id}/ssl/renew to renew an existing Let's Encrypt certificate",
    })
    .input(
      z.object({
        site_id: z.string(),
        certificate: z.string().exactOptional(),
        key: z.string().exactOptional(),
        ca_certificates: z.string().exactOptional(),
      }),
    )
    .output(SniCertificateSchema),
  getSitesSiteIdSslCertificates: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/ssl/certificates',
      tags: ['sniCertificate'],
      summary: "List TLS certificates for a site's domain",
      description:
        'Returns details about the certificates associated with a domain. The site must be using the domain.',
      successDescription: 'Array of SNI Certificates',
    })
    .input(z.object({ site_id: z.string(), domain: z.string() }))
    .output(z.array(SniCertificateSchema)),
  getAccountsAccountIdEnv: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/env',
      tags: ['environmentVariables'],
      summary: 'List environment variables for a team or site',
      description:
        'Returns all environment variables for an account or site. An account corresponds to a team in the Netlify UI.',
    })
    .input(
      z.object({
        account_id: z.string(),
        context_name: z
          .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'])
          .exactOptional(),
        scope: z.enum(['builds', 'functions', 'runtime', 'post-processing']).exactOptional(),
        site_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(EnvVarSchema)),
  postAccountsAccountIdEnv: oc
    .route({
      method: 'POST',
      path: '/accounts/{account_id}/env',
      tags: ['environmentVariables'],
      summary: 'Create environment variables',
      description:
        'Creates new environment variables. Granular scopes are available on Pro plans and above.',
      successStatus: 201,
    })
    .input(z.object({ account_id: z.string(), site_id: z.string().exactOptional() }))
    .output(z.array(EnvVarSchema)),
  getApiV1SitesSiteIdEnv: oc
    .route({
      method: 'GET',
      path: '/api/v1/sites/{site_id}/env',
      tags: ['environmentVariables'],
      summary: 'List environment variables for a site',
      description:
        "Returns all environment variables for a site. This convenience method behaves the same as `getEnvVars` but doesn't require an `account_id` as input.",
    })
    .input(
      z.object({
        site_id: z.string(),
        context_name: z
          .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'])
          .exactOptional(),
        scope: z.enum(['builds', 'functions', 'runtime', 'post_processing']).exactOptional(),
      }),
    )
    .output(z.array(EnvVarSchema)),
  getAccountsAccountIdEnvKey: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/env/{key}',
      tags: ['environmentVariables'],
      summary: 'Get an environment variable',
      description: 'Returns an individual environment variable.',
    })
    .input(
      z.object({ account_id: z.string(), key: z.string(), site_id: z.string().exactOptional() }),
    )
    .output(EnvVarSchema),
  putAccountsAccountIdEnvKey: oc
    .route({
      method: 'PUT',
      path: '/accounts/{account_id}/env/{key}',
      tags: ['environmentVariables'],
      summary: 'Update an environment variable',
      description:
        'Updates an existing environment variable and all of its values. Existing values will be replaced by values provided.',
    })
    .input(
      z.object({
        account_id: z.string(),
        key: z.string(),
        site_id: z.string().exactOptional(),
        scopes: z
          .array(z.enum(['builds', 'functions', 'runtime', 'post-processing']))
          .meta({
            description:
              'The scopes that this environment variable is set to (Pro plans and above)',
          })
          .exactOptional(),
        values: z.array(EnvVarValueSchema).exactOptional(),
        is_secret: z
          .boolean()
          .meta({
            description:
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
          })
          .exactOptional(),
      }),
    )
    .output(EnvVarSchema),
  deleteAccountsAccountIdEnvKey: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{account_id}/env/{key}',
      tags: ['environmentVariables'],
      summary: 'Delete an environment variable',
      description: 'Deletes an environment variable',
      successStatus: 204,
      successDescription: 'No Content (success)',
    })
    .input(
      z.object({ account_id: z.string(), key: z.string(), site_id: z.string().exactOptional() }),
    ),
  patchAccountsAccountIdEnvKey: oc
    .route({
      method: 'PATCH',
      path: '/accounts/{account_id}/env/{key}',
      tags: ['environmentVariables'],
      summary: 'Set a value on an environment variable',
      description: 'Updates or creates a new value for an existing environment variable.',
      successStatus: 201,
      successDescription: 'Created (success)',
    })
    .input(
      z.object({
        account_id: z.string(),
        key: z.string(),
        site_id: z.string().exactOptional(),
        context: z
          .enum([
            'all',
            'dev',
            'dev-server',
            'branch-deploy',
            'deploy-preview',
            'production',
            'branch',
          ])
          .meta({
            description:
              'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
          })
          .exactOptional(),
        context_parameter: z
          .string()
          .meta({
            description:
              'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: "The environment variable's unencrypted value" })
          .exactOptional(),
      }),
    )
    .output(EnvVarSchema),
  deleteAccountsAccountIdEnvKeyValueId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{account_id}/env/{key}/value/{id}',
      tags: ['environmentVariables'],
      summary: 'Delete an environment variable value',
      description: 'Deletes a specific environment variable value.',
      successStatus: 204,
      successDescription: 'No Content (success)',
    })
    .input(
      z.object({
        account_id: z.string(),
        id: z.string(),
        key: z.string(),
        site_id: z.string().exactOptional(),
      }),
    ),
  getSitesSiteIdFunctions: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/functions',
      tags: ['function'],
      summary: "Search a site's functions",
    })
    .input(z.object({ site_id: z.string(), filter: z.string().exactOptional() }))
    .output(z.array(SiteFunctionSchema)),
  getSitesSiteIdForms: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/forms',
      tags: ['form'],
      summary: "List a site's forms",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(FormSchema)),
  deleteSitesSiteIdFormsFormId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/forms/{form_id}',
      tags: ['form'],
      summary: 'Delete a form',
      description: 'Deletes a form and all of its submissions.',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(z.object({ site_id: z.string(), form_id: z.string() })),
  getSitesSiteIdSubmissions: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/submissions',
      tags: ['submission'],
      summary: "List a site's form submissions",
    })
    .input(
      z.object({
        site_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SubmissionSchema)),
  getSitesSiteIdFiles: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/files',
      tags: ['file'],
      summary: "List a site's files",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(FileSchema)),
  getSitesSiteIdAssets: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/assets',
      tags: ['asset'],
      summary: "List a site's assets",
      description: '_This endpoint is only available to certain sites._',
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(AssetSchema)),
  postSitesSiteIdAssets: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/assets',
      tags: ['asset'],
      summary: 'Create a site asset',
      description: '_This endpoint is only available to certain sites._',
      successStatus: 201,
    })
    .input(
      z.object({
        site_id: z.string(),
        name: z.string(),
        size: z.coerce.bigint().pipe(z.int64()),
        content_type: z.string(),
        visibility: z.string().exactOptional(),
      }),
    )
    .output(AssetSignatureSchema),
  getSitesSiteIdAssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/assets/{asset_id}',
      tags: ['asset'],
      summary: 'Get a site asset',
      description: '_This endpoint is only available to certain sites._',
    })
    .input(z.object({ site_id: z.string(), asset_id: z.string() }))
    .output(AssetSchema),
  putSitesSiteIdAssetsAssetId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/assets/{asset_id}',
      tags: ['asset'],
      summary: "Update a site asset's state",
      description: '_This endpoint is only available to certain sites._',
      successDescription: 'Updated',
    })
    .input(z.object({ site_id: z.string(), asset_id: z.string(), state: z.string() }))
    .output(AssetSchema),
  deleteSitesSiteIdAssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/assets/{asset_id}',
      tags: ['asset'],
      summary: 'Delete a site asset',
      description: '_This endpoint is only available to certain sites._',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(z.object({ site_id: z.string(), asset_id: z.string() })),
  getSitesSiteIdAssetsAssetIdPublicSignature: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/assets/{asset_id}/public_signature',
      tags: ['assetPublicSignature'],
      summary: "Get a site asset's URL",
      description:
        "Returns the URL of the asset. If the asset isn't publicly visible, returns a signed URL. _This endpoint is only available to certain sites._",
    })
    .input(z.object({ site_id: z.string(), asset_id: z.string() }))
    .output(AssetPublicSignatureSchema),
  getSitesSiteIdFilesFilePath: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/files/{file_path}',
      tags: ['file'],
      summary: 'Get a site file by path',
    })
    .input(z.object({ site_id: z.string(), file_path: z.string() }))
    .output(FileSchema),
  postPurge: oc
    .route({
      method: 'POST',
      path: '/purge',
      tags: ['purge'],
      summary: 'Purge cached content',
      description: "Purges cached content from Netlify's CDN. Supports purging by Cache-Tag.",
      successStatus: 202,
      successDescription:
        'Accepted. The purge is queued and propagates across the CDN asynchronously. The response has no body and there is no status resource to poll for completion.',
    })
    .input(PurgeSchema),
  getSitesSiteIdSnippets: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/snippets',
      tags: ['snippet'],
      summary: "List a site's snippets",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(SnippetSchema)),
  postSitesSiteIdSnippets: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/snippets',
      tags: ['snippet'],
      summary: 'Create a snippet',
      successStatus: 201,
    })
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
    .output(SnippetSchema),
  getSitesSiteIdSnippetsSnippetId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/snippets/{snippet_id}',
      tags: ['snippet'],
      summary: 'Get a snippet',
    })
    .input(z.object({ site_id: z.string(), snippet_id: z.string() }))
    .output(SnippetSchema),
  putSitesSiteIdSnippetsSnippetId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/snippets/{snippet_id}',
      tags: ['snippet'],
      summary: 'Update a snippet',
      successStatus: 204,
      successDescription: 'No content',
    })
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
    ),
  deleteSitesSiteIdSnippetsSnippetId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/snippets/{snippet_id}',
      tags: ['snippet'],
      summary: 'Delete a snippet',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ site_id: z.string(), snippet_id: z.string() })),
  getSitesSiteIdMetadata: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/metadata',
      tags: ['metadata'],
      summary: "Get a site's metadata",
    })
    .input(z.object({ site_id: z.string() }))
    .output(MetadataSchema),
  putSitesSiteIdMetadata: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/metadata',
      tags: ['metadata'],
      summary: "Update a site's metadata",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ site_id: z.string() })),
  getSitesSiteIdBuildHooks: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/build_hooks',
      tags: ['buildHook'],
      summary: "List a site's build hooks",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(BuildHookSchema)),
  postSitesSiteIdBuildHooks: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/build_hooks',
      tags: ['buildHook'],
      summary: 'Create a build hook',
      successStatus: 201,
    })
    .input(
      z.object({
        site_id: z.string(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
      }),
    )
    .output(BuildHookSchema),
  getSitesSiteIdBuildHooksId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/build_hooks/{id}',
      tags: ['buildHook'],
      summary: 'Get a build hook',
    })
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .output(BuildHookSchema),
  putSitesSiteIdBuildHooksId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/build_hooks/{id}',
      tags: ['buildHook'],
      summary: 'Update a build hook',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        site_id: z.string(),
        id: z.string(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
      }),
    ),
  deleteSitesSiteIdBuildHooksId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/build_hooks/{id}',
      tags: ['buildHook'],
      summary: 'Delete a build hook',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ site_id: z.string(), id: z.string() })),
  getSitesSiteIdDeploys: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/deploys',
      tags: ['deploy'],
      summary: "List a site's deploys",
    })
    .input(
      z.object({
        site_id: z.string(),
        'deploy-previews': z.stringbool().exactOptional(),
        production: z.stringbool().exactOptional(),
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
        'latest-published': z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(DeploySchema)),
  postSitesSiteIdDeploys: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/deploys',
      tags: ['deploy'],
      summary: 'Create a deploy',
    })
    .input(
      z.object({
        site_id: z.string(),
        'deploy-previews': z.stringbool().exactOptional(),
        production: z.stringbool().exactOptional(),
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
        'latest-published': z.stringbool().exactOptional(),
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
    .output(DeploySchema),
  getSitesSiteIdDeploysDeployId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/deploys/{deploy_id}',
      tags: ['deploy'],
      summary: "Get a site's deploy",
    })
    .input(z.object({ site_id: z.string(), deploy_id: z.string() }))
    .output(DeploySchema),
  putSitesSiteIdDeploysDeployId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/deploys/{deploy_id}',
      tags: ['deploy'],
      summary: 'Update a deploy',
    })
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
    .output(DeploySchema),
  deleteSitesSiteIdDeploysDeployId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/deploys/{deploy_id}',
      tags: ['deploy'],
      summary: "Delete a site's deploy",
      description: 'Marks a deploy for deletion.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ deploy_id: z.string(), site_id: z.string() })),
  postDeploysDeployIdCancel: oc
    .route({
      method: 'POST',
      path: '/deploys/{deploy_id}/cancel',
      tags: ['deploy'],
      summary: 'Cancel a deploy',
      successStatus: 201,
      successDescription: 'Cancelled',
    })
    .input(z.object({ deploy_id: z.string() }))
    .output(DeploySchema),
  postSitesSiteIdDeploysDeployIdRestore: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/deploys/{deploy_id}/restore',
      tags: ['deploy'],
      summary: 'Restore a previous deploy',
      description: 'Publishes a previous deploy of the site.',
      successStatus: 201,
    })
    .input(z.object({ site_id: z.string(), deploy_id: z.string() }))
    .output(DeploySchema),
  getSitesSiteIdBuilds: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/builds',
      tags: ['build'],
      summary: "List a site's builds",
    })
    .input(
      z.object({
        site_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(BuildSchema)),
  postSitesSiteIdBuilds: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/builds',
      tags: ['build'],
      summary: 'Start a build',
      description:
        "Runs a build for a site. The build will be scheduled to run at the first opportunity, but it might not start immediately if insufficient account build capacity is available.\n\nFiles for build can be uploaded as a zipped site using one of these methods:\n1. Set Content-Type to 'application/zip' and send the zip file as the raw request body\n2. Set Content-Type to 'multipart/form-data' and include the zip file in the 'zip' field\n",
    })
    .input(
      z.object({
        site_id: z.string(),
        branch: z.string().exactOptional(),
        clear_cache: z.stringbool().exactOptional(),
        commit_sha: z.string().exactOptional(),
        draft: z.stringbool().exactOptional(),
        image: z.string().exactOptional(),
        review_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        template_id: z.string().exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(BuildSchema),
  getSitesSiteIdDeployedBranches: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/deployed-branches',
      tags: ['deployedBranch'],
      summary: "List a site's deployed branches",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(DeployedBranchSchema)),
  putSitesSiteIdUnlinkRepo: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/unlink_repo',
      tags: ['site'],
      summary: "Unlink a site's repository",
      description:
        "[Beta] Unlinks the repo from the site.\n\nThis action will also:\n- Delete associated deploy keys\n- Delete outgoing webhooks for the repo\n- Delete the site's build hooks",
    })
    .input(z.object({ site_id: z.string() }))
    .output(SiteSchema),
  putSitesSiteIdEnable: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/enable',
      tags: ['site'],
      summary: 'Enable a site',
      description:
        'Re-enables a site that was previously disabled by the user. Sites that were disabled for usage exceeded or marked as spam cannot be re-enabled via this endpoint.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ site_id: z.string() })),
  putSitesSiteIdDisable: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/disable',
      tags: ['site'],
      summary: 'Disable a site',
      description:
        'Disables a site, preventing it from serving content. The site can be re-enabled later using the enable endpoint.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ site_id: z.string(), reason: z.string() })),
  getBuildsBuildId: oc
    .route({ method: 'GET', path: '/builds/{build_id}', tags: ['build'], summary: 'Get a build' })
    .input(z.object({ build_id: z.string() }))
    .output(BuildSchema),
  postBuildsBuildIdLog: oc
    .route({
      method: 'POST',
      path: '/builds/{build_id}/log',
      tags: ['buildLogMsg'],
      summary: 'Add a message to a build log',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ build_id: z.string() })),
  postBuildsBuildIdStart: oc
    .route({
      method: 'POST',
      path: '/builds/{build_id}/start',
      tags: ['build'],
      summary: 'Mark a build as started',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        build_id: z.string(),
        buildbot_version: z.string().exactOptional(),
        build_version: z.string().exactOptional(),
        task_id: z.string().exactOptional(),
      }),
    ),
  getAccountIdBuildsStatus: oc
    .route({
      method: 'GET',
      path: '/{account_id}/builds/status',
      tags: ['build'],
      summary: "Get a team's build status",
      description:
        "Returns the team's counts of active, concurrency-pending, and enqueued builds, and its build minutes usage.",
    })
    .input(z.object({ account_id: z.string() }))
    .output(z.array(BuildStatusSchema)),
  getSitesSiteIdDns: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/dns',
      tags: ['dnsZone'],
      summary: "Get a site's DNS configuration",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(DnsZoneSchema)),
  putSitesSiteIdDns: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/dns',
      tags: ['dnsZone'],
      summary: "Configure a site's DNS",
      description:
        "Creates any missing DNS zones and records for the site's custom domain and domain aliases. This usually runs automatically when the custom domain is set.",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(DnsZoneSchema)),
  putSitesSiteIdRollback: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/rollback',
      tags: ['deploy'],
      summary: "Roll back a site's production deploy",
      description:
        'Rolls back the production deploy to the deploy referenced by its `rollback_id`. Does nothing if the current production deploy has no `rollback_id`.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ site_id: z.string() })),
  getDeploysDeployId: oc
    .route({
      method: 'GET',
      path: '/deploys/{deploy_id}',
      tags: ['deploy'],
      summary: 'Get a deploy',
    })
    .input(z.object({ deploy_id: z.string() }))
    .output(DeploySchema),
  deleteDeploysDeployId: oc
    .route({
      method: 'DELETE',
      path: '/deploys/{deploy_id}',
      tags: ['deploy'],
      summary: 'Delete a deploy',
      description: 'Marks a deploy for deletion.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ deploy_id: z.string() })),
  postDeploysDeployIdLock: oc
    .route({
      method: 'POST',
      path: '/deploys/{deploy_id}/lock',
      tags: ['deploy'],
      summary: 'Lock a deploy',
      description:
        "Locks a deploy so that subsequent deploys are built but not published. If the deploy is not the site's published deploy, locking publishes it first. When publishing is gated, the publish and lock are queued and the API responds with 202 Accepted and the deploy; poll `getDeploy` to follow it.",
    })
    .input(z.object({ deploy_id: z.string() }))
    .output(DeploySchema),
  postDeploysDeployIdUnlock: oc
    .route({
      method: 'POST',
      path: '/deploys/{deploy_id}/unlock',
      tags: ['deploy'],
      summary: 'Unlock a deploy',
    })
    .input(z.object({ deploy_id: z.string() }))
    .output(DeploySchema),
  putDeploysDeployIdFilesPath: oc
    .route({
      method: 'PUT',
      path: '/deploys/{deploy_id}/files/{path}',
      tags: ['file'],
      summary: 'Upload a deploy file',
    })
    .input(
      z.object({
        deploy_id: z.string(),
        path: z.string(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(FileSchema),
  putDeploysDeployIdFunctionsName: oc
    .route({
      method: 'PUT',
      path: '/deploys/{deploy_id}/functions/{name}',
      tags: ['function'],
      summary: 'Upload a deploy function',
    })
    .input(
      z.object({
        deploy_id: z.string(),
        name: z.string(),
        runtime: z.string().exactOptional(),
        invocation_mode: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(FunctionSchema),
  putDeploysDeployIdServerCodeSha: oc
    .route({
      method: 'PUT',
      path: '/deploys/{deploy_id}/server/{code_sha}',
      tags: ['deploy'],
      summary: "Upload a deploy's Netlify Server bundle",
      description:
        "Uploads the deploy's Netlify Server bundle, addressed by the digest the deploy\ndeclared in its `server` property.\n",
    })
    .input(
      z.object({
        deploy_id: z.string(),
        code_sha: z.string(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  putDeploysDeployIdEdgeFunctionsCodeSha: oc
    .route({
      method: 'PUT',
      path: '/deploys/{deploy_id}/edge_functions/{code_sha}',
      tags: ['edgeFunction'],
      summary: "Upload a deploy's edge functions bundle",
    })
    .input(z.object({ deploy_id: z.string(), code_sha: z.string() })),
  getFormsFormIdSubmissions: oc
    .route({
      method: 'GET',
      path: '/forms/{form_id}/submissions',
      tags: ['submission'],
      summary: "List a form's submissions",
    })
    .input(
      z.object({
        form_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SubmissionSchema)),
  getHooks: oc
    .route({
      method: 'GET',
      path: '/hooks',
      tags: ['hook'],
      summary: "List a site's outgoing hooks",
      description:
        'Returns the outgoing hooks for a site. Pass `form_id` or `event` to filter the results.',
    })
    .input(
      z.object({
        site_id: z.string(),
        form_id: z.string().exactOptional(),
        event: z.string().exactOptional(),
      }),
    )
    .output(z.array(HookSchema)),
  postHooks: oc
    .route({
      method: 'POST',
      path: '/hooks',
      tags: ['hook'],
      summary: 'Create an outgoing hook',
      successStatus: 201,
    })
    .input(
      z.object({
        site_id: z.string(),
        id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        event: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
      }),
    )
    .output(HookSchema),
  getHooksHookId: oc
    .route({
      method: 'GET',
      path: '/hooks/{hook_id}',
      tags: ['hook'],
      summary: 'Get an outgoing hook',
    })
    .input(z.object({ hook_id: z.string() }))
    .output(HookSchema),
  putHooksHookId: oc
    .route({
      method: 'PUT',
      path: '/hooks/{hook_id}',
      tags: ['hook'],
      summary: 'Update an outgoing hook',
    })
    .input(
      z.object({
        hook_id: z.string(),
        id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        event: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
      }),
    )
    .output(HookSchema),
  deleteHooksHookId: oc
    .route({
      method: 'DELETE',
      path: '/hooks/{hook_id}',
      tags: ['hook'],
      summary: 'Delete an outgoing hook',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ hook_id: z.string() })),
  postHooksHookIdEnable: oc
    .route({
      method: 'POST',
      path: '/hooks/{hook_id}/enable',
      tags: ['hook'],
      summary: 'Re-enable an outgoing hook',
      description: 'Re-enables an outgoing hook that was disabled after repeated delivery errors.',
    })
    .input(z.object({ hook_id: z.string() }))
    .output(HookSchema),
  getHooksTypes: oc
    .route({
      method: 'GET',
      path: '/hooks/types',
      tags: ['hookType'],
      summary: 'List outgoing hook types',
      description:
        'Returns the available outgoing hook types. When `site_id` is given, returns only the types available to that site.',
    })
    .input(z.object({ site_id: z.string().exactOptional() }))
    .output(z.array(HookTypeSchema)),
  postOauthTickets: oc
    .route({
      method: 'POST',
      path: '/oauth/tickets',
      tags: ['ticket'],
      summary: 'Create an OAuth ticket',
      successStatus: 201,
    })
    .input(z.object({ client_id: z.string(), message: z.string().exactOptional() }))
    .output(TicketSchema),
  getOauthTicketsTicketId: oc
    .route({
      method: 'GET',
      path: '/oauth/tickets/{ticket_id}',
      tags: ['ticket'],
      summary: 'Get an OAuth ticket',
      successDescription: 'ok',
    })
    .input(z.object({ ticket_id: z.string() }))
    .output(TicketSchema),
  postOauthTicketsTicketIdExchange: oc
    .route({
      method: 'POST',
      path: '/oauth/tickets/{ticket_id}/exchange',
      tags: ['accessToken'],
      summary: 'Exchange an OAuth ticket for an access token',
      successStatus: 201,
      successDescription: 'ok',
    })
    .input(z.object({ ticket_id: z.string() }))
    .output(AccessTokenSchema),
  getDeployKeys: oc
    .route({
      method: 'GET',
      path: '/deploy_keys',
      tags: ['deployKey'],
      summary: 'List deploy keys',
    })
    .output(z.array(DeployKeySchema)),
  postDeployKeys: oc
    .route({
      method: 'POST',
      path: '/deploy_keys',
      tags: ['deployKey'],
      summary: 'Create a deploy key',
      successStatus: 201,
    })
    .output(DeployKeySchema),
  getDeployKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/deploy_keys/{key_id}',
      tags: ['deployKey'],
      summary: 'Get a deploy key',
    })
    .input(z.object({ key_id: z.string() }))
    .output(DeployKeySchema),
  deleteDeployKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/deploy_keys/{key_id}',
      tags: ['deployKey'],
      summary: 'Delete a deploy key',
      successStatus: 204,
      successDescription: 'Not Content',
    })
    .input(z.object({ key_id: z.string() })),
  getAccountSlugSites: oc
    .route({
      method: 'GET',
      path: '/{account_slug}/sites',
      tags: ['site'],
      summary: "List a team's sites",
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
    })
    .input(
      z.object({
        account_slug: z.string(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SiteSchema)),
  postAccountSlugSites: oc
    .route({
      method: 'POST',
      path: '/{account_slug}/sites',
      tags: ['site'],
      summary: 'Create a site in a team',
      description:
        '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [createEnvVars](#tag/environmentVariables/operation/createEnvVars) to create environment variables for a site.',
      successStatus: 201,
    })
    .input(z.object({ account_slug: z.string(), configure_dns: z.stringbool().exactOptional() }))
    .output(SiteSchema),
  getAccountSlugMembers: oc
    .route({
      method: 'GET',
      path: '/{account_slug}/members',
      tags: ['member'],
      summary: "List a team's members",
    })
    .input(z.object({ account_slug: z.string() }))
    .output(z.array(MemberSchema)),
  postAccountSlugMembers: oc
    .route({
      method: 'POST',
      path: '/{account_slug}/members',
      tags: ['member'],
      summary: 'Add a member to a team',
    })
    .input(
      z.object({
        account_slug: z.string(),
        role: z.enum(['Owner', 'Developer', 'Billing Admin', 'Reviewer']).exactOptional(),
        email: z.string().exactOptional(),
      }),
    )
    .output(z.array(MemberSchema)),
  getAccountSlugMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/{account_slug}/members/{member_id}',
      tags: ['member'],
      summary: 'Get a team member',
    })
    .input(z.object({ account_slug: z.string(), member_id: z.string() }))
    .output(MemberSchema),
  putAccountSlugMembersMemberId: oc
    .route({
      method: 'PUT',
      path: '/{account_slug}/members/{member_id}',
      tags: ['member'],
      summary: 'Update a team member',
    })
    .input(
      z.object({
        account_slug: z.string(),
        member_id: z.string(),
        role: z.enum(['Owner', 'Developer', 'Billing Admin', 'Reviewer']).exactOptional(),
        site_access: z.enum(['all', 'none', 'selected']).exactOptional(),
        site_ids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(MemberSchema),
  deleteAccountSlugMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/{account_slug}/members/{member_id}',
      tags: ['member'],
      summary: 'Remove a team member',
      successStatus: 204,
      successDescription: 'Not Content',
    })
    .input(z.object({ account_slug: z.string(), member_id: z.string() })),
  getBillingPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/billing/payment_methods',
      tags: ['paymentMethod'],
      summary: 'List payment methods',
    })
    .output(z.array(PaymentMethodSchema)),
  getAccountsTypes: oc
    .route({
      method: 'GET',
      path: '/accounts/types',
      tags: ['accountType'],
      summary: 'List plans available for new teams',
    })
    .output(z.array(AccountTypeSchema)),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['accountMembership'],
      summary: "List the current user's teams",
    })
    .output(z.array(AccountMembershipSchema)),
  postAccounts: oc
    .route({
      method: 'POST',
      path: '/accounts',
      tags: ['accountMembership'],
      summary: 'Create a team',
      successStatus: 201,
    })
    .input(AccountSetupSchema)
    .output(AccountMembershipSchema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}',
      tags: ['accountMembership'],
      summary: 'Get a team',
    })
    .input(z.object({ account_id: z.string() }))
    .output(AccountMembershipSchema),
  putAccountsAccountId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{account_id}',
      tags: ['accountMembership'],
      summary: 'Update a team',
    })
    .input(
      z.object({
        account_id: z.string(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        type_id: z.string().exactOptional(),
        extra_seats_block: z.int().exactOptional(),
        billing_name: z.string().exactOptional(),
        billing_email: z.string().exactOptional(),
        billing_details: z.string().exactOptional(),
      }),
    )
    .output(AccountMembershipSchema),
  deleteAccountsAccountId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{account_id}',
      tags: ['accountMembership'],
      summary: 'Cancel a team',
      successStatus: 204,
      successDescription: 'Not Content',
    })
    .input(z.object({ account_id: z.string() })),
  getAccountsAccountIdAudit: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/audit',
      tags: ['auditLog'],
      summary: "List a team's audit log events",
    })
    .input(
      z.object({
        account_id: z.string(),
        query: z.string().exactOptional(),
        log_type: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AuditLogSchema)),
  getAgentRunners: oc
    .route({
      method: 'GET',
      path: '/agent_runners',
      tags: ['agentRunner'],
      summary: "List a site's agent runs",
      description:
        "Lists a site's agent runs, most recently active first. Archived runs are left out unless `state` is `archived`.",
    })
    .input(
      z.object({
        site_id: z.string(),
        account_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        state: z.string().exactOptional(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        result_branch: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AgentRunnerSchema)),
  postAgentRunners: oc
    .route({
      method: 'POST',
      path: '/agent_runners',
      tags: ['agentRunner'],
      summary: 'Start an agent run',
    })
    .input(
      z.object({
        site_id: z.string(),
        deploy_id: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        prompt: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        model: z.string().exactOptional(),
        parent_agent_runner_id: z.string().exactOptional(),
        dev_server_image: z.string().exactOptional(),
        file_keys: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AgentRunnerSchema),
  postSitesSiteIdAgentRunners: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/agent_runners',
      tags: ['agentRunner'],
      summary: 'Start an agent run on a site',
      description: 'Starts an agent run on the site.',
    })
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
    .output(AgentRunnerSchema),
  getAgentRunnersAgentRunnerId: oc
    .route({
      method: 'GET',
      path: '/agent_runners/{agent_runner_id}',
      tags: ['agentRunner'],
      summary: 'Get an agent run',
    })
    .input(z.object({ agent_runner_id: z.string() }))
    .output(AgentRunnerSchema),
  deleteAgentRunnersAgentRunnerId: oc
    .route({
      method: 'DELETE',
      path: '/agent_runners/{agent_runner_id}',
      tags: ['hiddenAgentRunner'],
      summary: 'Stop an agent run (alias)',
      description: "Same as `POST /agent_runners/{agent_runner_id}/stop`. Doesn't delete the run.",
      successStatus: 202,
      successDescription:
        "Accepted. Same behavior as `stopAgentRunner`: the response has no body, the run's active sessions are set to `cancelled` before it returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.",
    })
    .input(z.object({ agent_runner_id: z.string() })),
  patchAgentRunnersAgentRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/agent_runners/{agent_runner_id}',
      tags: ['agentRunner'],
      summary: 'Update an agent run',
    })
    .input(z.object({ agent_runner_id: z.string() }))
    .output(AgentRunnerSchema),
  postAgentRunnersAgentRunnerIdStop: oc
    .route({
      method: 'POST',
      path: '/agent_runners/{agent_runner_id}/stop',
      tags: ['agentRunner'],
      summary: 'Stop an agent run',
      description: "Stops the run's active session. Stopping happens in the background.",
      successStatus: 202,
      successDescription:
        "Accepted. The response has no body. The run's active sessions are set to `cancelled` before this returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.",
    })
    .input(z.object({ agent_runner_id: z.string() })),
  getAgentRunnersAgentRunnerIdDiff: oc
    .route({
      method: 'GET',
      path: '/agent_runners/{agent_runner_id}/diff',
      tags: ['agentRunner'],
      summary: "Get an agent run's diff",
      description:
        "Returns the run's changes as a unified diff. With `page`, returns that page of changed files and sets pagination headers.",
    })
    .input(
      z.object({
        agent_runner_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        strip_binary: z.stringbool().exactOptional(),
      }),
    ),
  postAgentRunnersAgentRunnerIdArchive: oc
    .route({
      method: 'POST',
      path: '/agent_runners/{agent_runner_id}/archive',
      tags: ['agentRunner'],
      summary: 'Archive an agent run',
      successStatus: 202,
      successDescription:
        'Accepted. The response has no body. The archive is applied before this returns: `getAgentRunner` (`GET /agent_runners/{agent_runner_id}`) reports `state` as `archived`.',
    })
    .input(z.object({ agent_runner_id: z.string() })),
  getAgentRunnersAgentRunnerIdSessions: oc
    .route({
      method: 'GET',
      path: '/agent_runners/{agent_runner_id}/sessions',
      tags: ['agentRunnerSession'],
      summary: "List an agent run's sessions",
    })
    .input(
      z.object({
        agent_runner_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        state: z.string().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_by: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(z.array(AgentRunnerSessionSchema)),
  postAgentRunnersAgentRunnerIdSessions: oc
    .route({
      method: 'POST',
      path: '/agent_runners/{agent_runner_id}/sessions',
      tags: ['agentRunnerSession'],
      summary: 'Start a follow-up agent run session',
      description: 'Starts a follow-up session on the run.',
    })
    .input(
      z.object({
        agent_runner_id: z.string(),
        prompt: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        model: z.string().exactOptional(),
        file_keys: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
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
    .output(AgentRunnerSessionSchema),
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: oc
    .route({
      method: 'GET',
      path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
      tags: ['agentRunnerSession'],
      summary: 'Get an agent run session',
    })
    .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }))
    .output(AgentRunnerSessionSchema),
  deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: oc
    .route({
      method: 'DELETE',
      path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
      tags: ['hiddenAgentRunner'],
      summary: 'Stop an agent run session (alias)',
      description:
        "Same as `POST /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/stop`. Doesn't delete the session.",
      successStatus: 202,
      successDescription:
        'Accepted. Same behavior as `stopAgentRunnerSession`: the response has no body, the session is set to `cancelled` before it returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.',
    })
    .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() })),
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: oc
    .route({
      method: 'PATCH',
      path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
      tags: ['agentRunnerSession'],
      summary: 'Update an agent run session',
    })
    .input(
      z.object({
        agent_runner_id: z.string(),
        agent_runner_session_id: z.string(),
        is_published: z.stringbool().exactOptional(),
      }),
    )
    .output(AgentRunnerSessionSchema),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop: oc
    .route({
      method: 'POST',
      path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/stop',
      tags: ['agentRunnerSession'],
      summary: 'Stop an agent run session',
      description: 'Stops the session. Stopping happens in the background.',
      successStatus: 202,
      successDescription:
        'Accepted. The response has no body. The session is set to `cancelled` before this returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.',
    })
    .input(z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() })),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers: oc
    .route({
      method: 'POST',
      path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/answers',
      tags: ['agentRunnerSession'],
      summary: "Answer an agent run session's pending interaction",
      description:
        'Answers or skips a pending interaction and resumes the session. A session waiting on an interaction is in the `await_input` state.',
    })
    .input(
      z.object({
        agent_runner_id: z.string(),
        agent_runner_session_id: z.string(),
        refId: z
          .string()
          .meta({ description: "Key of the pending interaction in the session's `interactions`." }),
        response: z
          .array(z.any())
          .meta({
            description:
              "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
          })
          .exactOptional(),
        skipped: z
          .boolean()
          .meta({ description: 'Skip the whole interaction instead of answering it.' })
          .exactOptional(),
        instruction: z
          .string()
          .meta({ description: 'Instruction for the agent when skipping.' })
          .exactOptional(),
      }),
    )
    .output(AgentRunnerSessionSchema),
  getSubmissionsSubmissionId: oc
    .route({
      method: 'GET',
      path: '/submissions/{submission_id}',
      tags: ['submission'],
      summary: 'Get a form submission',
    })
    .input(
      z.object({
        submission_id: z.string(),
        query: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SubmissionSchema)),
  deleteSubmissionsSubmissionId: oc
    .route({
      method: 'DELETE',
      path: '/submissions/{submission_id}',
      tags: ['submission'],
      summary: 'Delete a form submission',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(z.object({ submission_id: z.string() })),
  getSitesSiteIdServiceInstances: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/service-instances',
      tags: ['serviceInstance'],
      summary: "List a site's add-on instances",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(ServiceInstanceSchema)),
  postSitesSiteIdServicesAddonInstances: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/services/{addon}/instances',
      tags: ['serviceInstance'],
      summary: 'Create an add-on instance',
      successStatus: 201,
    })
    .input(z.object({ site_id: z.string(), addon: z.string() }))
    .output(ServiceInstanceSchema),
  getSitesSiteIdServicesAddonInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
      tags: ['serviceInstance'],
      summary: 'Get an add-on instance',
    })
    .input(z.object({ site_id: z.string(), addon: z.string(), instance_id: z.string() }))
    .output(ServiceInstanceSchema),
  putSitesSiteIdServicesAddonInstancesInstanceId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
      tags: ['serviceInstance'],
      summary: 'Update an add-on instance',
      successStatus: 204,
    })
    .input(z.object({ site_id: z.string(), addon: z.string(), instance_id: z.string() })),
  deleteSitesSiteIdServicesAddonInstancesInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
      tags: ['serviceInstance'],
      summary: 'Delete an add-on instance',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(z.object({ site_id: z.string(), addon: z.string(), instance_id: z.string() })),
  getSitesSiteIdIdentityIdentityIdUsersUserId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/identity/{identity_id}/users/{user_id}',
      tags: ['identityUser'],
      summary: 'Get an Identity user',
      description:
        "Returns one Identity user by ID. Agent runner tokens receive only the user's ID, email, confirmation, invitation, sign-in, password-reset and email-change timestamps, and the `provider` and `roles` fields of `app_metadata`.",
    })
    .input(z.object({ site_id: z.string(), identity_id: z.string(), user_id: z.string() }))
    .output(IdentityUserSchema),
  postSitesSiteIdIdentityIdentityIdUsersLookup: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/identity/{identity_id}/users/lookup',
      tags: ['identityUser'],
      summary: 'Look up an Identity user by email',
      description:
        'Returns the one Identity user with this exact email. Matching ignores case and trailing spaces. Partial matches and pagination are not supported, and an unknown email returns 404. Agent runner tokens receive the same restricted fields as `getIdentityUser`.',
    })
    .input(z.object({ site_id: z.string(), identity_id: z.string(), email: z.string() }))
    .output(IdentityUserSchema),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services/',
      tags: ['service'],
      summary: 'List add-on services',
      successDescription: 'services',
    })
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(ServiceSchema)),
  getServicesAddonName: oc
    .route({
      method: 'GET',
      path: '/services/{addonName}',
      tags: ['service'],
      summary: 'Get an add-on service',
      successDescription: 'services',
    })
    .input(z.object({ addonName: z.string() }))
    .output(ServiceSchema),
  getServicesAddonNameManifest: oc
    .route({
      method: 'GET',
      path: '/services/{addonName}/manifest',
      tags: ['service'],
      summary: "Get an add-on service's manifest",
      successStatus: 201,
      successDescription: 'retrieving from provider',
    })
    .input(z.object({ addonName: z.string() }))
    .output(z.object({})),
  getUser: oc
    .route({ method: 'GET', path: '/user', tags: ['user'], summary: 'Get the current user' })
    .output(UserSchema),
  getSitesSiteIdTrafficSplits: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/traffic_splits',
      tags: ['splitTest'],
      summary: "List a site's split tests",
      successDescription: 'split_tests',
    })
    .input(z.object({ site_id: z.string() }))
    .output(SplitTestsSchema),
  postSitesSiteIdTrafficSplits: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/traffic_splits',
      tags: ['splitTest'],
      summary: 'Create a split test',
      successStatus: 201,
    })
    .input(z.object({ site_id: z.string(), branch_tests: z.object({}).exactOptional() }))
    .output(SplitTestSchema),
  getSitesSiteIdTrafficSplitsSplitTestId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/traffic_splits/{split_test_id}',
      tags: ['splitTest'],
      summary: 'Get a split test',
      successDescription: 'split_test',
    })
    .input(z.object({ site_id: z.string(), split_test_id: z.string() }))
    .output(SplitTestSchema),
  putSitesSiteIdTrafficSplitsSplitTestId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/traffic_splits/{split_test_id}',
      tags: ['splitTest'],
      summary: 'Update a split test',
      successStatus: 201,
    })
    .input(
      z.object({
        site_id: z.string(),
        split_test_id: z.string(),
        branch_tests: z.object({}).exactOptional(),
      }),
    )
    .output(SplitTestSchema),
  postSitesSiteIdTrafficSplitsSplitTestIdPublish: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/traffic_splits/{split_test_id}/publish',
      tags: ['splitTest'],
      summary: 'Publish a split test',
      successStatus: 204,
      successDescription: 'enable',
    })
    .input(z.object({ site_id: z.string(), split_test_id: z.string() })),
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublish: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/traffic_splits/{split_test_id}/unpublish',
      tags: ['splitTest'],
      summary: 'Unpublish a split test',
      successStatus: 204,
      successDescription: 'disabled',
    })
    .input(z.object({ site_id: z.string(), split_test_id: z.string() })),
  getDnsZones: oc
    .route({
      method: 'GET',
      path: '/dns_zones',
      tags: ['dnsZone'],
      summary: 'List DNS zones',
      description:
        'Returns the DNS zones for the team given by `account_slug`, or all DNS zones the current user can access.',
      successDescription: 'get all DNS zones the user has access to',
    })
    .input(z.object({ account_slug: z.string().exactOptional() }))
    .output(DnsZonesSchema),
  postDnsZones: oc
    .route({
      method: 'POST',
      path: '/dns_zones',
      tags: ['dnsZone'],
      summary: 'Create a DNS zone',
      successStatus: 201,
    })
    .input(DnsZoneSetupSchema)
    .output(DnsZoneSchema),
  getDnsZonesZoneId: oc
    .route({
      method: 'GET',
      path: '/dns_zones/{zone_id}',
      tags: ['dnsZone'],
      summary: 'Get a DNS zone',
      successDescription: 'get a single DNS zone',
    })
    .input(z.object({ zone_id: z.string() }))
    .output(DnsZoneSchema),
  deleteDnsZonesZoneId: oc
    .route({
      method: 'DELETE',
      path: '/dns_zones/{zone_id}',
      tags: ['dnsZone'],
      summary: 'Delete a DNS zone',
      successStatus: 204,
      successDescription: 'delete a single DNS zone',
    })
    .input(z.object({ zone_id: z.string() })),
  putDnsZonesZoneIdTransfer: oc
    .route({
      method: 'PUT',
      path: '/dns_zones/{zone_id}/transfer',
      tags: ['dnsZone'],
      summary: 'Transfer a DNS zone to another team',
      successDescription: 'transfer a DNS zone to another account',
    })
    .input(
      z.object({
        zone_id: z.string(),
        account_id: z.string(),
        transfer_account_id: z.string(),
        transfer_user_id: z.string(),
      }),
    )
    .output(DnsZoneSchema),
  getDnsZonesZoneIdDnsRecords: oc
    .route({
      method: 'GET',
      path: '/dns_zones/{zone_id}/dns_records',
      tags: ['dnsZone'],
      summary: "List a DNS zone's records",
      successDescription: 'get all DNS records for a single DNS zone',
    })
    .input(z.object({ zone_id: z.string() }))
    .output(DnsRecordsSchema),
  postDnsZonesZoneIdDnsRecords: oc
    .route({
      method: 'POST',
      path: '/dns_zones/{zone_id}/dns_records',
      tags: ['dnsZone'],
      summary: 'Create a DNS record',
      successStatus: 201,
    })
    .input(
      z.object({
        zone_id: z.string(),
        type: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        value: z.string().exactOptional(),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        weight: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        flag: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        tag: z.string().exactOptional(),
      }),
    )
    .output(DnsRecordSchema),
  getDnsZonesZoneIdDnsRecordsDnsRecordId: oc
    .route({
      method: 'GET',
      path: '/dns_zones/{zone_id}/dns_records/{dns_record_id}',
      tags: ['dnsZone'],
      summary: 'Get a DNS record',
      successDescription: 'get a single DNS record',
    })
    .input(z.object({ zone_id: z.string(), dns_record_id: z.string() }))
    .output(DnsRecordSchema),
  deleteDnsZonesZoneIdDnsRecordsDnsRecordId: oc
    .route({
      method: 'DELETE',
      path: '/dns_zones/{zone_id}/dns_records/{dns_record_id}',
      tags: ['dnsZone'],
      summary: 'Delete a DNS record',
      successStatus: 204,
      successDescription: 'record deleted',
    })
    .input(z.object({ zone_id: z.string(), dns_record_id: z.string() })),
  getSitesSiteIdDevServers: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/dev_servers',
      tags: ['devServer'],
      summary: "List a site's dev servers",
    })
    .input(
      z.object({
        site_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(DevServerSchema)),
  postSitesSiteIdDevServers: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/dev_servers',
      tags: ['devServer'],
      summary: 'Start a dev server',
    })
    .input(z.object({ site_id: z.string(), branch: z.string().exactOptional() }))
    .output(z.array(DevServerSchema)),
  deleteSitesSiteIdDevServers: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/dev_servers',
      tags: ['devServer'],
      summary: "Stop a branch's dev servers",
      description: 'Stops all dev servers for a branch. Stopping happens in the background.',
      successStatus: 202,
      successDescription:
        "Accepted. The response has no body. The branch's active dev servers are set to `stopping` before this returns and shut down in the background. Poll `getSiteDevServer` (`GET /sites/{site_id}/dev_servers/{dev_server_id}`) or `listSiteDevServers` (`GET /sites/{site_id}/dev_servers`) until `state` is `done` (or `error`).",
    })
    .input(z.object({ site_id: z.string(), branch: z.string().exactOptional() })),
  getSitesSiteIdDevServersDevServerId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/dev_servers/{dev_server_id}',
      tags: ['devServer'],
      summary: 'Get a dev server',
    })
    .input(z.object({ site_id: z.string(), dev_server_id: z.string() }))
    .output(DevServerSchema),
  postSitesSiteIdDevServersDevServerIdState: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/dev_servers/{dev_server_id}/state',
      tags: ['devServer'],
      summary: "Update a dev server's state",
    })
    .input(
      z.object({
        site_id: z.string(),
        dev_server_id: z.string(),
        state: z.enum(['starting', 'live', 'error', 'done']),
        task_id: z.string().exactOptional(),
        error: z.string().exactOptional(),
      }),
    )
    .output(DevServerSchema),
  getSitesSiteIdDevServerHooks: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/dev_server_hooks',
      tags: ['devServerHook'],
      summary: "List a site's dev server hooks",
    })
    .input(z.object({ site_id: z.string() }))
    .output(z.array(DevServerHookSchema)),
  postSitesSiteIdDevServerHooks: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/dev_server_hooks',
      tags: ['devServerHook'],
      summary: 'Create a dev server hook',
      successStatus: 201,
    })
    .input(
      z.object({
        site_id: z.string(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        type: z.enum(['new_dev_server', 'content_refresh']).exactOptional(),
      }),
    )
    .output(DevServerHookSchema),
  getSitesSiteIdDevServerHooksId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/dev_server_hooks/{id}',
      tags: ['devServerHook'],
      summary: 'Get a dev server hook',
    })
    .input(z.object({ site_id: z.string(), id: z.string() }))
    .output(DevServerHookSchema),
  putSitesSiteIdDevServerHooksId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/dev_server_hooks/{id}',
      tags: ['devServerHook'],
      summary: 'Update a dev server hook',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        site_id: z.string(),
        id: z.string(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        type: z.enum(['new_dev_server', 'content_refresh']).exactOptional(),
      }),
    ),
  deleteSitesSiteIdDevServerHooksId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/dev_server_hooks/{id}',
      tags: ['devServerHook'],
      summary: 'Delete a dev server hook',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ site_id: z.string(), id: z.string() })),
  getAiGatewayProviders: oc
    .route({
      method: 'GET',
      path: '/ai-gateway/providers',
      tags: ['aiGateway'],
      summary: 'List AI Gateway providers and models',
      successDescription: 'The mapping of providers and supported models',
    })
    .output(
      z.object({ providers: z.record(z.string(), ProviderDefinitionSchema).exactOptional() }),
    ),
  getSitesSiteIdAiGatewayToken: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/ai-gateway/token',
      tags: ['aiGateway'],
      summary: "Get a site's AI Gateway token",
      description: 'Returns an AI Gateway token for a specific site',
      successDescription: 'AI Gateway token for the site',
    })
    .input(z.object({ site_id: z.string() }))
    .output(AiGatewayTokenSchema),
  getAccountsAccountIdAiGatewayToken: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/ai-gateway/token',
      tags: ['aiGateway'],
      summary: "Get a team's AI Gateway token",
      description: 'Returns an AI Gateway token scoped to an account',
      successDescription: 'AI Gateway token for the account',
    })
    .input(z.object({ account_id: z.string() }))
    .output(AiGatewayTokenSchema),
  getSitesSiteIdDatabase: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database',
      tags: ['database'],
      summary: 'Get a site database',
      description: 'Returns the database connection string for the specified site.',
    })
    .input(
      z.object({
        site_id: z.string(),
        role: z.enum(['netlifydb_owner', 'netlifydb_readonly']).exactOptional(),
      }),
    )
    .output(DatabaseResponseSchema),
  postSitesSiteIdDatabase: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/database',
      tags: ['database'],
      summary: 'Create a site database',
      description:
        "Creates a new database for the specified site. If a database already exists, returns the existing connection string. The database region defaults to the site's functions region if not specified.",
      successDescription: 'Database already exists',
    })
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
    .output(DatabaseResponseSchema),
  deleteSitesSiteIdDatabase: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/database',
      tags: ['database'],
      summary: 'Delete a site database',
      description:
        'Deletes the database and all associated branches and snapshots for the specified site.',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(z.object({ site_id: z.string() })),
  postSitesSiteIdDatabaseBranch: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/database/branch',
      tags: ['database'],
      summary: 'Create a database branch',
      description:
        'Creates a new database branch. If a branch already exists for the specified branch ID, returns the existing connection string.',
      successDescription: 'Branch already exists',
    })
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
    .output(DatabaseBranchResponseSchema),
  getSitesSiteIdDatabaseBranches: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/branches',
      tags: ['database'],
      summary: 'List database branches',
      description: "Returns all branches for the site's database with compute status and metadata.",
    })
    .input(z.object({ site_id: z.string() }))
    .output(DatabaseBranchesResponseSchema),
  getSitesSiteIdDatabaseBranchBranchId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/branch/{branch_id}',
      tags: ['database'],
      summary: 'Get a database branch',
      description: 'Returns the database branch connection string for a specific branch.',
    })
    .input(
      z.object({
        site_id: z.string(),
        branch_id: z.string(),
        role: z.enum(['netlifydb_owner', 'netlifydb_readonly']).exactOptional(),
      }),
    )
    .output(DatabaseBranchResponseSchema),
  deleteSitesSiteIdDatabaseBranchBranchId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/database/branch/{branch_id}',
      tags: ['database'],
      summary: 'Delete a database branch',
      description: 'Deletes a database branch.',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(z.object({ site_id: z.string(), branch_id: z.string() })),
  postSitesSiteIdDatabaseBranchBranchIdReset: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/database/branch/{branch_id}/reset',
      tags: ['database'],
      summary: 'Reset a database branch',
      description:
        'Resets a non-production database branch by re-forking it from a source branch (defaults to the production branch). If the target branch is already in sync with the source, returns the existing connection string without performing a reset, unless `force=true` is passed. The production branch cannot be reset.',
    })
    .input(
      z.object({
        site_id: z.string(),
        branch_id: z.string(),
        force: z.stringbool().exactOptional(),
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
    .output(ResetDatabaseBranchResponseSchema),
  putSitesSiteIdDatabaseBranchBranchIdComputeSettings: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/database/branch/{branch_id}/compute/settings',
      tags: ['database'],
      summary: "Set a database branch's compute settings",
      description:
        'Sets compute settings for a specific database branch, overriding project-level settings. Requires a Pro or higher plan.',
    })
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
    .output(DatabaseComputeSettingsSchema),
  getSitesSiteIdDatabaseComputeSettings: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/compute/settings',
      tags: ['database'],
      summary: 'Get database compute settings',
      description:
        'Returns the project-level compute settings for the database. Returns effective settings (custom or tier defaults). Requires a Pro or higher plan.',
    })
    .input(z.object({ site_id: z.string() }))
    .output(DatabaseComputeSettingsSchema),
  putSitesSiteIdDatabaseComputeSettings: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/database/compute/settings',
      tags: ['database'],
      summary: 'Set database compute settings',
      description:
        'Sets project-level compute settings for the database. Applied to new branches. Can be overridden per-branch. Requires a Pro or higher plan.',
    })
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
    .output(DatabaseComputeSettingsSchema),
  deleteSitesSiteIdDatabaseComputeSettings: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/database/compute/settings',
      tags: ['database'],
      summary: 'Reset database compute settings to defaults',
      description:
        'Resets project-level compute settings to tier defaults. Requires a Pro or higher plan.',
      successStatus: 204,
      successDescription: 'Cleared',
    })
    .input(z.object({ site_id: z.string() })),
  getSitesSiteIdDatabaseMigrations: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/migrations',
      tags: ['database'],
      summary: 'List database migrations',
      description:
        'Returns the list of migrations available for the specified branch, indicating which ones have been applied to the database.',
    })
    .input(z.object({ site_id: z.string(), branch: z.string().exactOptional() }))
    .output(ListDatabaseMigrationsResponseSchema),
  getSitesSiteIdDatabaseMigrationsName: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/migrations/{name}',
      tags: ['database'],
      summary: 'Get a database migration',
      description: 'Returns the contents of a named migration for the specified branch.',
    })
    .input(z.object({ site_id: z.string(), name: z.string(), branch: z.string().exactOptional() }))
    .output(DatabaseMigrationDetailSchema),
  postSitesSiteIdDatabaseMigrationsDeployId: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/database/migrations/{deploy_id}',
      tags: ['database'],
      summary: 'Run database migrations for a deploy',
      description:
        'Runs database migrations for the specified deploy. Finds the deploy and determines the appropriate branch.',
    })
    .input(
      z.object({
        site_id: z.string(),
        deploy_id: z.string(),
        dry_run: z
          .boolean()
          .meta({ description: 'If true, validates migrations without applying them.' })
          .exactOptional(),
      }),
    ),
  postSitesSiteIdDatabaseSnapshot: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/database/snapshot',
      tags: ['database'],
      summary: 'Create a database snapshot',
      description:
        'Creates a point-in-time snapshot of a database branch. Defaults to the production branch if no branch name is specified.',
      successStatus: 201,
    })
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
    .output(DatabaseSnapshotSchema),
  getSitesSiteIdDatabaseSnapshots: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/snapshots',
      tags: ['database'],
      summary: 'List database snapshots',
      description: "Returns all snapshots for the site's database.",
    })
    .input(z.object({ site_id: z.string() }))
    .output(DatabaseSnapshotsResponseSchema),
  deleteSitesSiteIdDatabaseSnapshotSnapshotId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/database/snapshot/{snapshot_id}',
      tags: ['database'],
      summary: 'Delete a database snapshot',
      description: 'Deletes a database snapshot.',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(z.object({ site_id: z.string(), snapshot_id: z.string() })),
  postSitesSiteIdDatabaseSnapshotSnapshotIdRestore: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/database/snapshot/{snapshot_id}/restore',
      tags: ['database'],
      summary: 'Restore a database snapshot',
      description:
        'Restores a snapshot to a database branch. Defaults to the production branch if no branch_name is specified.',
    })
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
    ),
}
