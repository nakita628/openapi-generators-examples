import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        name: v.optional(v.string()),
        filter: v.optional(v.picklist(['all', 'owner', 'guest'])),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(SiteSchema)),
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
    .input(
      v.object({
        configure_dns: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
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
    .input(v.object({ site_id: v.string() }))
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
    .input(v.object({ site_id: v.string() })),
  patchSitesSiteId: oc
    .route({
      method: 'PATCH',
      path: '/sites/{site_id}',
      tags: ['site'],
      summary: 'Update a site',
      description:
        "**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [updateEnvVar](#tag/environmentVariables/operation/updateEnvVar) to update a site's environment variables.",
    })
    .input(v.object({ site_id: v.string() }))
    .output(SiteSchema),
  getSitesSiteIdSsl: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/ssl',
      tags: ['sniCertificate'],
      summary: "Get a site's TLS certificate",
    })
    .input(v.object({ site_id: v.string() }))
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
      v.object({
        site_id: v.string(),
        certificate: v.optional(v.string()),
        key: v.optional(v.string()),
        ca_certificates: v.optional(v.string()),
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
    .input(v.object({ site_id: v.string(), domain: v.string() }))
    .output(v.array(SniCertificateSchema)),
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
      v.object({
        account_id: v.string(),
        context_name: v.optional(
          v.picklist(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production']),
        ),
        scope: v.optional(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
        site_id: v.optional(v.string()),
      }),
    )
    .output(v.array(EnvVarSchema)),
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
    .input(v.object({ account_id: v.string(), site_id: v.optional(v.string()) }))
    .output(v.array(EnvVarSchema)),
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
      v.object({
        site_id: v.string(),
        context_name: v.optional(
          v.picklist(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production']),
        ),
        scope: v.optional(v.picklist(['builds', 'functions', 'runtime', 'post_processing'])),
      }),
    )
    .output(v.array(EnvVarSchema)),
  getAccountsAccountIdEnvKey: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/env/{key}',
      tags: ['environmentVariables'],
      summary: 'Get an environment variable',
      description: 'Returns an individual environment variable.',
    })
    .input(v.object({ account_id: v.string(), key: v.string(), site_id: v.optional(v.string()) }))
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
      v.object({
        account_id: v.string(),
        key: v.string(),
        site_id: v.optional(v.string()),
        scopes: v.optional(
          v.pipe(
            v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
            v.description(
              'The scopes that this environment variable is set to (Pro plans and above)',
            ),
          ),
        ),
        values: v.optional(v.array(EnvVarValueSchema)),
        is_secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            ),
          ),
        ),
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
    .input(v.object({ account_id: v.string(), key: v.string(), site_id: v.optional(v.string()) })),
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
      v.object({
        account_id: v.string(),
        key: v.string(),
        site_id: v.optional(v.string()),
        context: v.optional(
          v.pipe(
            v.picklist([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
              'branch',
            ]),
            v.description(
              'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
            ),
          ),
        ),
        context_parameter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(v.string(), v.description("The environment variable's unencrypted value")),
        ),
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
      v.object({
        account_id: v.string(),
        id: v.string(),
        key: v.string(),
        site_id: v.optional(v.string()),
      }),
    ),
  getSitesSiteIdFunctions: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/functions',
      tags: ['function'],
      summary: "Search a site's functions",
    })
    .input(v.object({ site_id: v.string(), filter: v.optional(v.string()) }))
    .output(v.array(SiteFunctionSchema)),
  getSitesSiteIdForms: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/forms',
      tags: ['form'],
      summary: "List a site's forms",
    })
    .input(v.object({ site_id: v.string() }))
    .output(v.array(FormSchema)),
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
    .input(v.object({ site_id: v.string(), form_id: v.string() })),
  getSitesSiteIdSubmissions: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/submissions',
      tags: ['submission'],
      summary: "List a site's form submissions",
    })
    .input(
      v.object({
        site_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(SubmissionSchema)),
  getSitesSiteIdFiles: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/files',
      tags: ['file'],
      summary: "List a site's files",
    })
    .input(v.object({ site_id: v.string() }))
    .output(v.array(FileSchema)),
  getSitesSiteIdAssets: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/assets',
      tags: ['asset'],
      summary: "List a site's assets",
      description: '_This endpoint is only available to certain sites._',
    })
    .input(v.object({ site_id: v.string() }))
    .output(v.array(AssetSchema)),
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
      v.object({
        site_id: v.string(),
        name: v.string(),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content_type: v.string(),
        visibility: v.optional(v.string()),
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
    .input(v.object({ site_id: v.string(), asset_id: v.string() }))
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
    .input(v.object({ site_id: v.string(), asset_id: v.string(), state: v.string() }))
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
    .input(v.object({ site_id: v.string(), asset_id: v.string() })),
  getSitesSiteIdAssetsAssetIdPublicSignature: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/assets/{asset_id}/public_signature',
      tags: ['assetPublicSignature'],
      summary: "Get a site asset's URL",
      description:
        "Returns the URL of the asset. If the asset isn't publicly visible, returns a signed URL. _This endpoint is only available to certain sites._",
    })
    .input(v.object({ site_id: v.string(), asset_id: v.string() }))
    .output(AssetPublicSignatureSchema),
  getSitesSiteIdFilesFilePath: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/files/{file_path}',
      tags: ['file'],
      summary: 'Get a site file by path',
    })
    .input(v.object({ site_id: v.string(), file_path: v.string() }))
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
    .input(v.object({ site_id: v.string() }))
    .output(v.array(SnippetSchema)),
  postSitesSiteIdSnippets: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/snippets',
      tags: ['snippet'],
      summary: 'Create a snippet',
      successStatus: 201,
    })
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
    .output(SnippetSchema),
  getSitesSiteIdSnippetsSnippetId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/snippets/{snippet_id}',
      tags: ['snippet'],
      summary: 'Get a snippet',
    })
    .input(v.object({ site_id: v.string(), snippet_id: v.string() }))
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
    .input(v.object({ site_id: v.string(), snippet_id: v.string() })),
  getSitesSiteIdMetadata: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/metadata',
      tags: ['metadata'],
      summary: "Get a site's metadata",
    })
    .input(v.object({ site_id: v.string() }))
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
    .input(v.object({ site_id: v.string() })),
  getSitesSiteIdBuildHooks: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/build_hooks',
      tags: ['buildHook'],
      summary: "List a site's build hooks",
    })
    .input(v.object({ site_id: v.string() }))
    .output(v.array(BuildHookSchema)),
  postSitesSiteIdBuildHooks: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/build_hooks',
      tags: ['buildHook'],
      summary: 'Create a build hook',
      successStatus: 201,
    })
    .input(
      v.object({
        site_id: v.string(),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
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
    .input(v.object({ site_id: v.string(), id: v.string() }))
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
      v.object({
        site_id: v.string(),
        id: v.string(),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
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
    .input(v.object({ site_id: v.string(), id: v.string() })),
  getSitesSiteIdDeploys: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/deploys',
      tags: ['deploy'],
      summary: "List a site's deploys",
    })
    .input(
      v.object({
        site_id: v.string(),
        'deploy-previews': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        production: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        'latest-published': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(DeploySchema)),
  postSitesSiteIdDeploys: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/deploys',
      tags: ['deploy'],
      summary: 'Create a deploy',
    })
    .input(
      v.object({
        site_id: v.string(),
        'deploy-previews': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        production: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        'latest-published': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .output(DeploySchema),
  getSitesSiteIdDeploysDeployId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/deploys/{deploy_id}',
      tags: ['deploy'],
      summary: "Get a site's deploy",
    })
    .input(v.object({ site_id: v.string(), deploy_id: v.string() }))
    .output(DeploySchema),
  putSitesSiteIdDeploysDeployId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/deploys/{deploy_id}',
      tags: ['deploy'],
      summary: 'Update a deploy',
    })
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
    .input(v.object({ deploy_id: v.string(), site_id: v.string() })),
  postDeploysDeployIdCancel: oc
    .route({
      method: 'POST',
      path: '/deploys/{deploy_id}/cancel',
      tags: ['deploy'],
      summary: 'Cancel a deploy',
      successStatus: 201,
      successDescription: 'Cancelled',
    })
    .input(v.object({ deploy_id: v.string() }))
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
    .input(v.object({ site_id: v.string(), deploy_id: v.string() }))
    .output(DeploySchema),
  getSitesSiteIdBuilds: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/builds',
      tags: ['build'],
      summary: "List a site's builds",
    })
    .input(
      v.object({
        site_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(BuildSchema)),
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
      v.object({
        site_id: v.string(),
        branch: v.optional(v.string()),
        clear_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_sha: v.optional(v.string()),
        draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        image: v.optional(v.string()),
        review_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        template_id: v.optional(v.string()),
        title: v.optional(v.string()),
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
    .input(v.object({ site_id: v.string() }))
    .output(v.array(DeployedBranchSchema)),
  putSitesSiteIdUnlinkRepo: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/unlink_repo',
      tags: ['site'],
      summary: "Unlink a site's repository",
      description:
        "[Beta] Unlinks the repo from the site.\n\nThis action will also:\n- Delete associated deploy keys\n- Delete outgoing webhooks for the repo\n- Delete the site's build hooks",
    })
    .input(v.object({ site_id: v.string() }))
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
    .input(v.object({ site_id: v.string() })),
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
    .input(v.object({ site_id: v.string(), reason: v.string() })),
  getBuildsBuildId: oc
    .route({ method: 'GET', path: '/builds/{build_id}', tags: ['build'], summary: 'Get a build' })
    .input(v.object({ build_id: v.string() }))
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
    .input(v.object({ build_id: v.string() })),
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
      v.object({
        build_id: v.string(),
        buildbot_version: v.optional(v.string()),
        build_version: v.optional(v.string()),
        task_id: v.optional(v.string()),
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
    .input(v.object({ account_id: v.string() }))
    .output(v.array(BuildStatusSchema)),
  getSitesSiteIdDns: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/dns',
      tags: ['dnsZone'],
      summary: "Get a site's DNS configuration",
    })
    .input(v.object({ site_id: v.string() }))
    .output(v.array(DnsZoneSchema)),
  putSitesSiteIdDns: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/dns',
      tags: ['dnsZone'],
      summary: "Configure a site's DNS",
      description:
        "Creates any missing DNS zones and records for the site's custom domain and domain aliases. This usually runs automatically when the custom domain is set.",
    })
    .input(v.object({ site_id: v.string() }))
    .output(v.array(DnsZoneSchema)),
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
    .input(v.object({ site_id: v.string() })),
  getDeploysDeployId: oc
    .route({
      method: 'GET',
      path: '/deploys/{deploy_id}',
      tags: ['deploy'],
      summary: 'Get a deploy',
    })
    .input(v.object({ deploy_id: v.string() }))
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
    .input(v.object({ deploy_id: v.string() })),
  postDeploysDeployIdLock: oc
    .route({
      method: 'POST',
      path: '/deploys/{deploy_id}/lock',
      tags: ['deploy'],
      summary: 'Lock a deploy',
      description:
        "Locks a deploy so that subsequent deploys are built but not published. If the deploy is not the site's published deploy, locking publishes it first. When publishing is gated, the publish and lock are queued and the API responds with 202 Accepted and the deploy; poll `getDeploy` to follow it.",
    })
    .input(v.object({ deploy_id: v.string() }))
    .output(DeploySchema),
  postDeploysDeployIdUnlock: oc
    .route({
      method: 'POST',
      path: '/deploys/{deploy_id}/unlock',
      tags: ['deploy'],
      summary: 'Unlock a deploy',
    })
    .input(v.object({ deploy_id: v.string() }))
    .output(DeploySchema),
  putDeploysDeployIdFilesPath: oc
    .route({
      method: 'PUT',
      path: '/deploys/{deploy_id}/files/{path}',
      tags: ['file'],
      summary: 'Upload a deploy file',
    })
    .input(
      v.object({
        deploy_id: v.string(),
        path: v.string(),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        deploy_id: v.string(),
        name: v.string(),
        runtime: v.optional(v.string()),
        invocation_mode: v.optional(v.string()),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        deploy_id: v.string(),
        code_sha: v.string(),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  putDeploysDeployIdEdgeFunctionsCodeSha: oc
    .route({
      method: 'PUT',
      path: '/deploys/{deploy_id}/edge_functions/{code_sha}',
      tags: ['edgeFunction'],
      summary: "Upload a deploy's edge functions bundle",
    })
    .input(v.object({ deploy_id: v.string(), code_sha: v.string() })),
  getFormsFormIdSubmissions: oc
    .route({
      method: 'GET',
      path: '/forms/{form_id}/submissions',
      tags: ['submission'],
      summary: "List a form's submissions",
    })
    .input(
      v.object({
        form_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(SubmissionSchema)),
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
      v.object({
        site_id: v.string(),
        form_id: v.optional(v.string()),
        event: v.optional(v.string()),
      }),
    )
    .output(v.array(HookSchema)),
  postHooks: oc
    .route({
      method: 'POST',
      path: '/hooks',
      tags: ['hook'],
      summary: 'Create an outgoing hook',
      successStatus: 201,
    })
    .input(
      v.object({
        site_id: v.string(),
        id: v.optional(v.string()),
        type: v.optional(v.string()),
        event: v.optional(v.string()),
        data: v.optional(v.object({})),
        created_at: v.optional(v.string()),
        updated_at: v.optional(v.string()),
        disabled: v.optional(v.boolean()),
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
    .input(v.object({ hook_id: v.string() }))
    .output(HookSchema),
  putHooksHookId: oc
    .route({
      method: 'PUT',
      path: '/hooks/{hook_id}',
      tags: ['hook'],
      summary: 'Update an outgoing hook',
    })
    .input(
      v.object({
        hook_id: v.string(),
        id: v.optional(v.string()),
        site_id: v.optional(v.string()),
        type: v.optional(v.string()),
        event: v.optional(v.string()),
        data: v.optional(v.object({})),
        created_at: v.optional(v.string()),
        updated_at: v.optional(v.string()),
        disabled: v.optional(v.boolean()),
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
    .input(v.object({ hook_id: v.string() })),
  postHooksHookIdEnable: oc
    .route({
      method: 'POST',
      path: '/hooks/{hook_id}/enable',
      tags: ['hook'],
      summary: 'Re-enable an outgoing hook',
      description: 'Re-enables an outgoing hook that was disabled after repeated delivery errors.',
    })
    .input(v.object({ hook_id: v.string() }))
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
    .input(v.object({ site_id: v.optional(v.string()) }))
    .output(v.array(HookTypeSchema)),
  postOauthTickets: oc
    .route({
      method: 'POST',
      path: '/oauth/tickets',
      tags: ['ticket'],
      summary: 'Create an OAuth ticket',
      successStatus: 201,
    })
    .input(v.object({ client_id: v.string(), message: v.optional(v.string()) }))
    .output(TicketSchema),
  getOauthTicketsTicketId: oc
    .route({
      method: 'GET',
      path: '/oauth/tickets/{ticket_id}',
      tags: ['ticket'],
      summary: 'Get an OAuth ticket',
      successDescription: 'ok',
    })
    .input(v.object({ ticket_id: v.string() }))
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
    .input(v.object({ ticket_id: v.string() }))
    .output(AccessTokenSchema),
  getDeployKeys: oc
    .route({
      method: 'GET',
      path: '/deploy_keys',
      tags: ['deployKey'],
      summary: 'List deploy keys',
    })
    .output(v.array(DeployKeySchema)),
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
    .input(v.object({ key_id: v.string() }))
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
    .input(v.object({ key_id: v.string() })),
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
      v.object({
        account_slug: v.string(),
        name: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(SiteSchema)),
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
    .input(
      v.object({
        account_slug: v.string(),
        configure_dns: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(SiteSchema),
  getAccountSlugMembers: oc
    .route({
      method: 'GET',
      path: '/{account_slug}/members',
      tags: ['member'],
      summary: "List a team's members",
    })
    .input(v.object({ account_slug: v.string() }))
    .output(v.array(MemberSchema)),
  postAccountSlugMembers: oc
    .route({
      method: 'POST',
      path: '/{account_slug}/members',
      tags: ['member'],
      summary: 'Add a member to a team',
    })
    .input(
      v.object({
        account_slug: v.string(),
        role: v.optional(v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer'])),
        email: v.optional(v.string()),
      }),
    )
    .output(v.array(MemberSchema)),
  getAccountSlugMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/{account_slug}/members/{member_id}',
      tags: ['member'],
      summary: 'Get a team member',
    })
    .input(v.object({ account_slug: v.string(), member_id: v.string() }))
    .output(MemberSchema),
  putAccountSlugMembersMemberId: oc
    .route({
      method: 'PUT',
      path: '/{account_slug}/members/{member_id}',
      tags: ['member'],
      summary: 'Update a team member',
    })
    .input(
      v.object({
        account_slug: v.string(),
        member_id: v.string(),
        role: v.optional(v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer'])),
        site_access: v.optional(v.picklist(['all', 'none', 'selected'])),
        site_ids: v.optional(v.array(v.string())),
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
    .input(v.object({ account_slug: v.string(), member_id: v.string() })),
  getBillingPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/billing/payment_methods',
      tags: ['paymentMethod'],
      summary: 'List payment methods',
    })
    .output(v.array(PaymentMethodSchema)),
  getAccountsTypes: oc
    .route({
      method: 'GET',
      path: '/accounts/types',
      tags: ['accountType'],
      summary: 'List plans available for new teams',
    })
    .output(v.array(AccountTypeSchema)),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['accountMembership'],
      summary: "List the current user's teams",
    })
    .output(v.array(AccountMembershipSchema)),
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
    .input(v.object({ account_id: v.string() }))
    .output(AccountMembershipSchema),
  putAccountsAccountId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{account_id}',
      tags: ['accountMembership'],
      summary: 'Update a team',
    })
    .input(
      v.object({
        account_id: v.string(),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        type_id: v.optional(v.string()),
        extra_seats_block: v.optional(v.pipe(v.number(), v.integer())),
        billing_name: v.optional(v.string()),
        billing_email: v.optional(v.string()),
        billing_details: v.optional(v.string()),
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
    .input(v.object({ account_id: v.string() })),
  getAccountsAccountIdAudit: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/audit',
      tags: ['auditLog'],
      summary: "List a team's audit log events",
    })
    .input(
      v.object({
        account_id: v.string(),
        query: v.optional(v.string()),
        log_type: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(AuditLogSchema)),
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
      v.object({
        site_id: v.string(),
        account_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        state: v.optional(v.string()),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
        result_branch: v.optional(v.string()),
        user_id: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(AgentRunnerSchema)),
  postAgentRunners: oc
    .route({
      method: 'POST',
      path: '/agent_runners',
      tags: ['agentRunner'],
      summary: 'Start an agent run',
    })
    .input(
      v.object({
        site_id: v.string(),
        deploy_id: v.optional(v.string()),
        branch: v.optional(v.string()),
        prompt: v.optional(v.string()),
        agent: v.optional(v.string()),
        model: v.optional(v.string()),
        parent_agent_runner_id: v.optional(v.string()),
        dev_server_image: v.optional(v.string()),
        file_keys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    .output(AgentRunnerSchema),
  getAgentRunnersAgentRunnerId: oc
    .route({
      method: 'GET',
      path: '/agent_runners/{agent_runner_id}',
      tags: ['agentRunner'],
      summary: 'Get an agent run',
    })
    .input(v.object({ agent_runner_id: v.string() }))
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
    .input(v.object({ agent_runner_id: v.string() })),
  patchAgentRunnersAgentRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/agent_runners/{agent_runner_id}',
      tags: ['agentRunner'],
      summary: 'Update an agent run',
    })
    .input(v.object({ agent_runner_id: v.string() }))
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
    .input(v.object({ agent_runner_id: v.string() })),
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
      v.object({
        agent_runner_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        strip_binary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ agent_runner_id: v.string() })),
  getAgentRunnersAgentRunnerIdSessions: oc
    .route({
      method: 'GET',
      path: '/agent_runners/{agent_runner_id}/sessions',
      tags: ['agentRunnerSession'],
      summary: "List an agent run's sessions",
    })
    .input(
      v.object({
        agent_runner_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        state: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        order_by: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(v.array(AgentRunnerSessionSchema)),
  postAgentRunnersAgentRunnerIdSessions: oc
    .route({
      method: 'POST',
      path: '/agent_runners/{agent_runner_id}/sessions',
      tags: ['agentRunnerSession'],
      summary: 'Start a follow-up agent run session',
      description: 'Starts a follow-up session on the run.',
    })
    .input(
      v.object({
        agent_runner_id: v.string(),
        prompt: v.optional(v.string()),
        agent: v.optional(v.string()),
        model: v.optional(v.string()),
        file_keys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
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
    .output(AgentRunnerSessionSchema),
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: oc
    .route({
      method: 'GET',
      path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
      tags: ['agentRunnerSession'],
      summary: 'Get an agent run session',
    })
    .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }))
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
    .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() })),
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: oc
    .route({
      method: 'PATCH',
      path: '/agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}',
      tags: ['agentRunnerSession'],
      summary: 'Update an agent run session',
    })
    .input(
      v.object({
        agent_runner_id: v.string(),
        agent_runner_session_id: v.string(),
        is_published: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() })),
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
      v.object({
        agent_runner_id: v.string(),
        agent_runner_session_id: v.string(),
        refId: v.pipe(
          v.string(),
          v.description("Key of the pending interaction in the session's `interactions`."),
        ),
        response: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
            ),
          ),
        ),
        skipped: v.optional(
          v.pipe(v.boolean(), v.description('Skip the whole interaction instead of answering it.')),
        ),
        instruction: v.optional(
          v.pipe(v.string(), v.description('Instruction for the agent when skipping.')),
        ),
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
      v.object({
        submission_id: v.string(),
        query: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(SubmissionSchema)),
  deleteSubmissionsSubmissionId: oc
    .route({
      method: 'DELETE',
      path: '/submissions/{submission_id}',
      tags: ['submission'],
      summary: 'Delete a form submission',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ submission_id: v.string() })),
  getSitesSiteIdServiceInstances: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/service-instances',
      tags: ['serviceInstance'],
      summary: "List a site's add-on instances",
    })
    .input(v.object({ site_id: v.string() }))
    .output(v.array(ServiceInstanceSchema)),
  postSitesSiteIdServicesAddonInstances: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/services/{addon}/instances',
      tags: ['serviceInstance'],
      summary: 'Create an add-on instance',
      successStatus: 201,
    })
    .input(v.object({ site_id: v.string(), addon: v.string() }))
    .output(ServiceInstanceSchema),
  getSitesSiteIdServicesAddonInstancesInstanceId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
      tags: ['serviceInstance'],
      summary: 'Get an add-on instance',
    })
    .input(v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() }))
    .output(ServiceInstanceSchema),
  putSitesSiteIdServicesAddonInstancesInstanceId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
      tags: ['serviceInstance'],
      summary: 'Update an add-on instance',
      successStatus: 204,
    })
    .input(v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() })),
  deleteSitesSiteIdServicesAddonInstancesInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
      tags: ['serviceInstance'],
      summary: 'Delete an add-on instance',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ site_id: v.string(), addon: v.string(), instance_id: v.string() })),
  getSitesSiteIdIdentityIdentityIdUsersUserId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/identity/{identity_id}/users/{user_id}',
      tags: ['identityUser'],
      summary: 'Get an Identity user',
      description:
        "Returns one Identity user by ID. Agent runner tokens receive only the user's ID, email, confirmation, invitation, sign-in, password-reset and email-change timestamps, and the `provider` and `roles` fields of `app_metadata`.",
    })
    .input(v.object({ site_id: v.string(), identity_id: v.string(), user_id: v.string() }))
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
    .input(v.object({ site_id: v.string(), identity_id: v.string(), email: v.string() }))
    .output(IdentityUserSchema),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services/',
      tags: ['service'],
      summary: 'List add-on services',
      successDescription: 'services',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(ServiceSchema)),
  getServicesAddonName: oc
    .route({
      method: 'GET',
      path: '/services/{addonName}',
      tags: ['service'],
      summary: 'Get an add-on service',
      successDescription: 'services',
    })
    .input(v.object({ addonName: v.string() }))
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
    .input(v.object({ addonName: v.string() }))
    .output(v.object({})),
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
    .input(v.object({ site_id: v.string() }))
    .output(SplitTestsSchema),
  postSitesSiteIdTrafficSplits: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/traffic_splits',
      tags: ['splitTest'],
      summary: 'Create a split test',
      successStatus: 201,
    })
    .input(v.object({ site_id: v.string(), branch_tests: v.optional(v.object({})) }))
    .output(SplitTestSchema),
  getSitesSiteIdTrafficSplitsSplitTestId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/traffic_splits/{split_test_id}',
      tags: ['splitTest'],
      summary: 'Get a split test',
      successDescription: 'split_test',
    })
    .input(v.object({ site_id: v.string(), split_test_id: v.string() }))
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
      v.object({
        site_id: v.string(),
        split_test_id: v.string(),
        branch_tests: v.optional(v.object({})),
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
    .input(v.object({ site_id: v.string(), split_test_id: v.string() })),
  postSitesSiteIdTrafficSplitsSplitTestIdUnpublish: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/traffic_splits/{split_test_id}/unpublish',
      tags: ['splitTest'],
      summary: 'Unpublish a split test',
      successStatus: 204,
      successDescription: 'disabled',
    })
    .input(v.object({ site_id: v.string(), split_test_id: v.string() })),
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
    .input(v.object({ account_slug: v.optional(v.string()) }))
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
    .input(v.object({ zone_id: v.string() }))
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
    .input(v.object({ zone_id: v.string() })),
  putDnsZonesZoneIdTransfer: oc
    .route({
      method: 'PUT',
      path: '/dns_zones/{zone_id}/transfer',
      tags: ['dnsZone'],
      summary: 'Transfer a DNS zone to another team',
      successDescription: 'transfer a DNS zone to another account',
    })
    .input(
      v.object({
        zone_id: v.string(),
        account_id: v.string(),
        transfer_account_id: v.string(),
        transfer_user_id: v.string(),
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
    .input(v.object({ zone_id: v.string() }))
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
      v.object({
        zone_id: v.string(),
        type: v.optional(v.string()),
        hostname: v.optional(v.string()),
        value: v.optional(v.string()),
        ttl: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        weight: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        port: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        flag: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        tag: v.optional(v.string()),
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
    .input(v.object({ zone_id: v.string(), dns_record_id: v.string() }))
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
    .input(v.object({ zone_id: v.string(), dns_record_id: v.string() })),
  getSitesSiteIdDevServers: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/dev_servers',
      tags: ['devServer'],
      summary: "List a site's dev servers",
    })
    .input(
      v.object({
        site_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(DevServerSchema)),
  postSitesSiteIdDevServers: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/dev_servers',
      tags: ['devServer'],
      summary: 'Start a dev server',
    })
    .input(v.object({ site_id: v.string(), branch: v.optional(v.string()) }))
    .output(v.array(DevServerSchema)),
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
    .input(v.object({ site_id: v.string(), branch: v.optional(v.string()) })),
  getSitesSiteIdDevServersDevServerId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/dev_servers/{dev_server_id}',
      tags: ['devServer'],
      summary: 'Get a dev server',
    })
    .input(v.object({ site_id: v.string(), dev_server_id: v.string() }))
    .output(DevServerSchema),
  postSitesSiteIdDevServersDevServerIdState: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/dev_servers/{dev_server_id}/state',
      tags: ['devServer'],
      summary: "Update a dev server's state",
    })
    .input(
      v.object({
        site_id: v.string(),
        dev_server_id: v.string(),
        state: v.picklist(['starting', 'live', 'error', 'done']),
        task_id: v.optional(v.string()),
        error: v.optional(v.string()),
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
    .input(v.object({ site_id: v.string() }))
    .output(v.array(DevServerHookSchema)),
  postSitesSiteIdDevServerHooks: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/dev_server_hooks',
      tags: ['devServerHook'],
      summary: 'Create a dev server hook',
      successStatus: 201,
    })
    .input(
      v.object({
        site_id: v.string(),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
        type: v.optional(v.picklist(['new_dev_server', 'content_refresh'])),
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
    .input(v.object({ site_id: v.string(), id: v.string() }))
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
      v.object({
        site_id: v.string(),
        id: v.string(),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
        type: v.optional(v.picklist(['new_dev_server', 'content_refresh'])),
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
    .input(v.object({ site_id: v.string(), id: v.string() })),
  getAiGatewayProviders: oc
    .route({
      method: 'GET',
      path: '/ai-gateway/providers',
      tags: ['aiGateway'],
      summary: 'List AI Gateway providers and models',
      successDescription: 'The mapping of providers and supported models',
    })
    .output(v.partial(v.object({ providers: v.record(v.string(), ProviderDefinitionSchema) }))),
  getSitesSiteIdAiGatewayToken: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/ai-gateway/token',
      tags: ['aiGateway'],
      summary: "Get a site's AI Gateway token",
      description: 'Returns an AI Gateway token for a specific site',
      successDescription: 'AI Gateway token for the site',
    })
    .input(v.object({ site_id: v.string() }))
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
    .input(v.object({ account_id: v.string() }))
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
      v.object({
        site_id: v.string(),
        role: v.optional(v.picklist(['netlifydb_owner', 'netlifydb_readonly'])),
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
    .input(v.object({ site_id: v.string() })),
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
    .output(DatabaseBranchResponseSchema),
  getSitesSiteIdDatabaseBranches: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/branches',
      tags: ['database'],
      summary: 'List database branches',
      description: "Returns all branches for the site's database with compute status and metadata.",
    })
    .input(v.object({ site_id: v.string() }))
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
      v.object({
        site_id: v.string(),
        branch_id: v.string(),
        role: v.optional(v.picklist(['netlifydb_owner', 'netlifydb_readonly'])),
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
    .input(v.object({ site_id: v.string(), branch_id: v.string() })),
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
      v.object({
        site_id: v.string(),
        branch_id: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ site_id: v.string() }))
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
    .input(v.object({ site_id: v.string() })),
  getSitesSiteIdDatabaseMigrations: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/migrations',
      tags: ['database'],
      summary: 'List database migrations',
      description:
        'Returns the list of migrations available for the specified branch, indicating which ones have been applied to the database.',
    })
    .input(v.object({ site_id: v.string(), branch: v.optional(v.string()) }))
    .output(ListDatabaseMigrationsResponseSchema),
  getSitesSiteIdDatabaseMigrationsName: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/migrations/{name}',
      tags: ['database'],
      summary: 'Get a database migration',
      description: 'Returns the contents of a named migration for the specified branch.',
    })
    .input(v.object({ site_id: v.string(), name: v.string(), branch: v.optional(v.string()) }))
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
    .output(DatabaseSnapshotSchema),
  getSitesSiteIdDatabaseSnapshots: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/database/snapshots',
      tags: ['database'],
      summary: 'List database snapshots',
      description: "Returns all snapshots for the site's database.",
    })
    .input(v.object({ site_id: v.string() }))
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
    .input(v.object({ site_id: v.string(), snapshot_id: v.string() })),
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
    ),
}
