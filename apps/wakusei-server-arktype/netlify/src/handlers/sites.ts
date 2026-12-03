import { os } from '@orpc/server'
import { type } from 'arktype'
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
  SniCertificateSchema,
  SnippetSchema,
  SplitTestSchema,
  SplitTestsSchema,
  SubmissionSchema,
} from '../components'

export const getSites = os
  .route({
    method: 'GET',
    path: '/sites',
    tags: ['site'],
    summary: 'List sites',
    description:
      '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
  })
  .input(
    type({
      'name?': type('string'),
      'filter?': type("'all' | 'owner' | 'guest'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SiteSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSites = os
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
    type({
      'configure_dns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}',
    tags: ['site'],
    summary: 'Get a site',
    description:
      '**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [getEnvVars](#tag/environmentVariables/operation/getEnvVars) to retrieve site environment variables.',
  })
  .input(type({ site_id: type('string') }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}',
    tags: ['site'],
    summary: 'Delete a site',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ site_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSitesSiteId = os
  .route({
    method: 'PATCH',
    path: '/sites/{site_id}',
    tags: ['site'],
    summary: 'Update a site',
    description:
      "**Note:** Environment variable keys and values have moved from `build_settings.env` and `repo.env` to a new endpoint. Please use [updateEnvVar](#tag/environmentVariables/operation/updateEnvVar) to update a site's environment variables.",
  })
  .input(type({ site_id: type('string') }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdSsl = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/ssl',
    tags: ['sniCertificate'],
    summary: "Get a site's TLS certificate",
  })
  .input(type({ site_id: type('string') }))
  .output(SniCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdSsl = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/ssl',
    tags: ['sniCertificate'],
    summary: "Provision or update a site's TLS certificate",
    description:
      "Provisions or updates a TLS certificate for the site.\n\n**Creating a certificate (site has no certificate):**\n- Omit certificate params to initiate Let's Encrypt provisioning\n- Provide certificate, key, and ca_certificates to upload a custom certificate\n\n**Updating a certificate (site already has a certificate):**\n- REQUIRES certificate, key, and ca_certificates to replace with a new custom certificate\n- Use POST /api/v1/sites/{site_id}/ssl/renew to renew an existing Let's Encrypt certificate",
  })
  .input(
    type({
      site_id: type('string'),
      'certificate?': type('string'),
      'key?': type('string'),
      'ca_certificates?': type('string'),
    }),
  )
  .output(SniCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdSslCertificates = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/ssl/certificates',
    tags: ['sniCertificate'],
    summary: "List TLS certificates for a site's domain",
    description:
      'Returns details about the certificates associated with a domain. The site must be using the domain.',
    successDescription: 'Array of SNI Certificates',
  })
  .input(type({ site_id: type('string'), domain: type('string') }))
  .output(type(SniCertificateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdFunctions = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/functions',
    tags: ['function'],
    summary: "Search a site's functions",
  })
  .input(type({ site_id: type('string'), 'filter?': type('string') }))
  .output(type(SiteFunctionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdForms = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/forms',
    tags: ['form'],
    summary: "List a site's forms",
  })
  .input(type({ site_id: type('string') }))
  .output(type(FormSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdFormsFormId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/forms/{form_id}',
    tags: ['form'],
    summary: 'Delete a form',
    description: 'Deletes a form and all of its submissions.',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ site_id: type('string'), form_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdSubmissions = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/submissions',
    tags: ['submission'],
    summary: "List a site's form submissions",
  })
  .input(
    type({
      site_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SubmissionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdFiles = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/files',
    tags: ['file'],
    summary: "List a site's files",
  })
  .input(type({ site_id: type('string') }))
  .output(type(FileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdAssets = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/assets',
    tags: ['asset'],
    summary: "List a site's assets",
    description: '_This endpoint is only available to certain sites._',
  })
  .input(type({ site_id: type('string') }))
  .output(type(AssetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdAssets = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/assets',
    tags: ['asset'],
    summary: 'Create a site asset',
    description: '_This endpoint is only available to certain sites._',
    successStatus: 201,
  })
  .input(
    type({
      site_id: type('string'),
      name: type('string'),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      content_type: type('string'),
      'visibility?': type('string'),
    }),
  )
  .output(AssetSignatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/assets/{asset_id}',
    tags: ['asset'],
    summary: 'Get a site asset',
    description: '_This endpoint is only available to certain sites._',
  })
  .input(type({ site_id: type('string'), asset_id: type('string') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdAssetsAssetId = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/assets/{asset_id}',
    tags: ['asset'],
    summary: "Update a site asset's state",
    description: '_This endpoint is only available to certain sites._',
    successDescription: 'Updated',
  })
  .input(type({ site_id: type('string'), asset_id: type('string'), state: type('string') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdAssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/assets/{asset_id}',
    tags: ['asset'],
    summary: 'Delete a site asset',
    description: '_This endpoint is only available to certain sites._',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ site_id: type('string'), asset_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdAssetsAssetIdPublicSignature = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/assets/{asset_id}/public_signature',
    tags: ['assetPublicSignature'],
    summary: "Get a site asset's URL",
    description:
      "Returns the URL of the asset. If the asset isn't publicly visible, returns a signed URL. _This endpoint is only available to certain sites._",
  })
  .input(type({ site_id: type('string'), asset_id: type('string') }))
  .output(AssetPublicSignatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdFilesFilePath = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/files/{file_path}',
    tags: ['file'],
    summary: 'Get a site file by path',
  })
  .input(type({ site_id: type('string'), file_path: type('string') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdSnippets = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/snippets',
    tags: ['snippet'],
    summary: "List a site's snippets",
  })
  .input(type({ site_id: type('string') }))
  .output(type(SnippetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdSnippets = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/snippets',
    tags: ['snippet'],
    summary: 'Create a snippet',
    successStatus: 201,
  })
  .input(
    type({
      site_id: type('string'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'title?': type('string'),
      'general?': type('string'),
      'general_position?': type('string'),
      'goal?': type('string'),
      'goal_position?': type('string'),
    }),
  )
  .output(SnippetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdSnippetsSnippetId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/snippets/{snippet_id}',
    tags: ['snippet'],
    summary: 'Get a snippet',
  })
  .input(type({ site_id: type('string'), snippet_id: type('string') }))
  .output(SnippetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdSnippetsSnippetId = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/snippets/{snippet_id}',
    tags: ['snippet'],
    summary: 'Update a snippet',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      site_id: type('string'),
      snippet_id: type('string'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'title?': type('string'),
      'general?': type('string'),
      'general_position?': type('string'),
      'goal?': type('string'),
      'goal_position?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdSnippetsSnippetId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/snippets/{snippet_id}',
    tags: ['snippet'],
    summary: 'Delete a snippet',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ site_id: type('string'), snippet_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdMetadata = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/metadata',
    tags: ['metadata'],
    summary: "Get a site's metadata",
  })
  .input(type({ site_id: type('string') }))
  .output(MetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdMetadata = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/metadata',
    tags: ['metadata'],
    summary: "Update a site's metadata",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ site_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdBuildHooks = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/build_hooks',
    tags: ['buildHook'],
    summary: "List a site's build hooks",
  })
  .input(type({ site_id: type('string') }))
  .output(type(BuildHookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdBuildHooks = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/build_hooks',
    tags: ['buildHook'],
    summary: 'Create a build hook',
    successStatus: 201,
  })
  .input(type({ site_id: type('string'), 'title?': type('string'), 'branch?': type('string') }))
  .output(BuildHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdBuildHooksId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/build_hooks/{id}',
    tags: ['buildHook'],
    summary: 'Get a build hook',
  })
  .input(type({ site_id: type('string'), id: type('string') }))
  .output(BuildHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdBuildHooksId = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/build_hooks/{id}',
    tags: ['buildHook'],
    summary: 'Update a build hook',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      site_id: type('string'),
      id: type('string'),
      'title?': type('string'),
      'branch?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdBuildHooksId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/build_hooks/{id}',
    tags: ['buildHook'],
    summary: 'Delete a build hook',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ site_id: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDeploys = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/deploys',
    tags: ['deploy'],
    summary: "List a site's deploys",
  })
  .input(
    type({
      site_id: type('string'),
      'deploy-previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'production?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type(
        "'new' | 'pending_review' | 'accepted' | 'rejected' | 'enqueued' | 'building' | 'uploading' | 'uploaded' | 'preparing' | 'prepared' | 'processing' | 'processed' | 'ready' | 'error' | 'retrying'",
      ),
      'branch?': type('string'),
      'latest-published?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(DeploySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDeploys = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/deploys',
    tags: ['deploy'],
    summary: 'Create a deploy',
  })
  .input(
    type({
      site_id: type('string'),
      'deploy-previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'production?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type(
        "'new' | 'pending_review' | 'accepted' | 'rejected' | 'enqueued' | 'building' | 'uploading' | 'uploaded' | 'preparing' | 'prepared' | 'processing' | 'processed' | 'ready' | 'error' | 'retrying'",
      ),
      'branch?': type('string'),
      'latest-published?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'title?': type('string'),
      'files?': type({}).describe(
        'A hash mapping file paths to SHA1 digests of the file contents.',
      ),
      'zip?': type('File').describe(
        "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
      ),
      'draft?': type('boolean'),
      'async?': type('boolean'),
      'functions?': type({}),
      'edge_functions?': type({}).describe(
        "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
      ),
      'server?': type({
        sha: type('string').describe('The SHA256 digest of the server bundle.'),
        'region?': type('string').describe(
          'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
        ),
        'instance_size?': type("'small' | 'medium' | 'large'").describe(
          'The size of the instances the server runs on. A default size is used when\nabsent.\n',
        ),
        'routes?': type(FunctionRouteSchema).array().describe('The paths the server handles.'),
        'excluded_routes?': type(ExcludedFunctionRouteSchema)
          .array()
          .describe('Paths within `routes` that the server does not handle.'),
        'runtime_version?': type('string').describe(
          'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
        ),
        'scale?': type({
          'min?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
            ),
          'max?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
            ),
        }).describe('How many instances of the server run.'),
      }).describe(
        "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
      ),
      'function_schedules?': type(FunctionScheduleSchema).array(),
      'functions_config?': type({ '[string]': FunctionConfigSchema }),
      'framework?': type('string'),
      'framework_version?': type('string'),
      'environment?': type(DeployEnvironmentVariableSchema)
        .array()
        .describe(
          'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
        ),
    }),
  )
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDeploysDeployId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/deploys/{deploy_id}',
    tags: ['deploy'],
    summary: "Get a site's deploy",
  })
  .input(type({ site_id: type('string'), deploy_id: type('string') }))
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdDeploysDeployId = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/deploys/{deploy_id}',
    tags: ['deploy'],
    summary: 'Update a deploy',
  })
  .input(
    type({
      site_id: type('string'),
      deploy_id: type('string'),
      'commit_ref?': type('string'),
      'files?': type({}).describe(
        'A hash mapping file paths to SHA1 digests of the file contents.',
      ),
      'zip?': type('File').describe(
        "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
      ),
      'draft?': type('boolean'),
      'async?': type('boolean'),
      'functions?': type({}),
      'edge_functions?': type({}).describe(
        "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
      ),
      'server?': type({
        sha: type('string').describe('The SHA256 digest of the server bundle.'),
        'region?': type('string').describe(
          'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
        ),
        'instance_size?': type("'small' | 'medium' | 'large'").describe(
          'The size of the instances the server runs on. A default size is used when\nabsent.\n',
        ),
        'routes?': type(FunctionRouteSchema).array().describe('The paths the server handles.'),
        'excluded_routes?': type(ExcludedFunctionRouteSchema)
          .array()
          .describe('Paths within `routes` that the server does not handle.'),
        'runtime_version?': type('string').describe(
          'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
        ),
        'scale?': type({
          'min?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
            ),
          'max?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
            ),
        }).describe('How many instances of the server run.'),
      }).describe(
        "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
      ),
      'function_schedules?': type(FunctionScheduleSchema).array(),
      'functions_config?': type({ '[string]': FunctionConfigSchema }),
      'branch?': type('string'),
      'framework?': type('string'),
      'framework_version?': type('string'),
      'environment?': type(DeployEnvironmentVariableSchema)
        .array()
        .describe(
          'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
        ),
    }),
  )
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdDeploysDeployId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/deploys/{deploy_id}',
    tags: ['deploy'],
    summary: "Delete a site's deploy",
    description: 'Marks a deploy for deletion.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ deploy_id: type('string'), site_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDeploysDeployIdRestore = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/deploys/{deploy_id}/restore',
    tags: ['deploy'],
    summary: 'Restore a previous deploy',
    description: 'Publishes a previous deploy of the site.',
    successStatus: 201,
  })
  .input(type({ site_id: type('string'), deploy_id: type('string') }))
  .output(DeploySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdBuilds = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/builds',
    tags: ['build'],
    summary: "List a site's builds",
  })
  .input(
    type({
      site_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BuildSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdBuilds = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/builds',
    tags: ['build'],
    summary: 'Start a build',
    description:
      "Runs a build for a site. The build will be scheduled to run at the first opportunity, but it might not start immediately if insufficient account build capacity is available.\n\nFiles for build can be uploaded as a zipped site using one of these methods:\n1. Set Content-Type to 'application/zip' and send the zip file as the raw request body\n2. Set Content-Type to 'multipart/form-data' and include the zip file in the 'zip' field\n",
  })
  .input(
    type({
      site_id: type('string'),
      'branch?': type('string'),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'commit_sha?': type('string'),
      'draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image?': type('string'),
      'review_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'template_id?': type('string'),
      'title?': type('string'),
    }),
  )
  .output(BuildSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDeployedBranches = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/deployed-branches',
    tags: ['deployedBranch'],
    summary: "List a site's deployed branches",
  })
  .input(type({ site_id: type('string') }))
  .output(type(DeployedBranchSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdUnlinkRepo = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/unlink_repo',
    tags: ['site'],
    summary: "Unlink a site's repository",
    description:
      "[Beta] Unlinks the repo from the site.\n\nThis action will also:\n- Delete associated deploy keys\n- Delete outgoing webhooks for the repo\n- Delete the site's build hooks",
  })
  .input(type({ site_id: type('string') }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdEnable = os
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
  .input(type({ site_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdDisable = os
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
  .input(type({ site_id: type('string'), reason: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDns = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/dns',
    tags: ['dnsZone'],
    summary: "Get a site's DNS configuration",
  })
  .input(type({ site_id: type('string') }))
  .output(type(DnsZoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdDns = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/dns',
    tags: ['dnsZone'],
    summary: "Configure a site's DNS",
    description:
      "Creates any missing DNS zones and records for the site's custom domain and domain aliases. This usually runs automatically when the custom domain is set.",
  })
  .input(type({ site_id: type('string') }))
  .output(type(DnsZoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdRollback = os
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
  .input(type({ site_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdAgentRunners = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/agent_runners',
    tags: ['agentRunner'],
    summary: 'Start an agent run on a site',
    description: 'Starts an agent run on the site.',
  })
  .input(
    type({
      site_id: type('string'),
      prompt: type('string'),
      'branch?': type('string').describe(
        "Branch to start from. Defaults to the site's production branch.",
      ),
      'deploy_id?': type('string').describe(
        'Deploy to start from. Takes precedence over `branch`.',
      ),
      'agent?': type('string').describe('Agent to run, for example `claude` or `codex`.'),
      'model?': type('string').describe('Model for the agent to use. Omit to let Netlify choose.'),
      'effort?': type("'low' | 'medium' | 'high'").describe(
        'Reasoning effort. Omit to let the agent decide.',
      ),
      'mode?': type("'normal' | 'ask'").describe(
        '`normal` (the default) changes code; `ask` answers questions without changing code.',
      ),
    }),
  )
  .output(AgentRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdServiceInstances = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/service-instances',
    tags: ['serviceInstance'],
    summary: "List a site's add-on instances",
  })
  .input(type({ site_id: type('string') }))
  .output(type(ServiceInstanceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdServicesAddonInstances = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/services/{addon}/instances',
    tags: ['serviceInstance'],
    summary: 'Create an add-on instance',
    successStatus: 201,
  })
  .input(type({ site_id: type('string'), addon: type('string') }))
  .output(ServiceInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdServicesAddonInstancesInstanceId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
    tags: ['serviceInstance'],
    summary: 'Get an add-on instance',
  })
  .input(type({ site_id: type('string'), addon: type('string'), instance_id: type('string') }))
  .output(ServiceInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdServicesAddonInstancesInstanceId = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
    tags: ['serviceInstance'],
    summary: 'Update an add-on instance',
    successStatus: 204,
  })
  .input(type({ site_id: type('string'), addon: type('string'), instance_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdServicesAddonInstancesInstanceId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/services/{addon}/instances/{instance_id}',
    tags: ['serviceInstance'],
    summary: 'Delete an add-on instance',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ site_id: type('string'), addon: type('string'), instance_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdIdentityIdentityIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/identity/{identity_id}/users/{user_id}',
    tags: ['identityUser'],
    summary: 'Get an Identity user',
    description:
      "Returns one Identity user by ID. Agent runner tokens receive only the user's ID, email, confirmation, invitation, sign-in, password-reset and email-change timestamps, and the `provider` and `roles` fields of `app_metadata`.",
  })
  .input(type({ site_id: type('string'), identity_id: type('string'), user_id: type('string') }))
  .output(IdentityUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdIdentityIdentityIdUsersLookup = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/identity/{identity_id}/users/lookup',
    tags: ['identityUser'],
    summary: 'Look up an Identity user by email',
    description:
      'Returns the one Identity user with this exact email. Matching ignores case and trailing spaces. Partial matches and pagination are not supported, and an unknown email returns 404. Agent runner tokens receive the same restricted fields as `getIdentityUser`.',
  })
  .input(type({ site_id: type('string'), identity_id: type('string'), email: type('string') }))
  .output(IdentityUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdTrafficSplits = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/traffic_splits',
    tags: ['splitTest'],
    summary: "List a site's split tests",
    successDescription: 'split_tests',
  })
  .input(type({ site_id: type('string') }))
  .output(SplitTestsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdTrafficSplits = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/traffic_splits',
    tags: ['splitTest'],
    summary: 'Create a split test',
    successStatus: 201,
  })
  .input(type({ site_id: type('string'), 'branch_tests?': type({}) }))
  .output(SplitTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdTrafficSplitsSplitTestId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/traffic_splits/{split_test_id}',
    tags: ['splitTest'],
    summary: 'Get a split test',
    successDescription: 'split_test',
  })
  .input(type({ site_id: type('string'), split_test_id: type('string') }))
  .output(SplitTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdTrafficSplitsSplitTestId = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/traffic_splits/{split_test_id}',
    tags: ['splitTest'],
    summary: 'Update a split test',
    successStatus: 201,
  })
  .input(
    type({ site_id: type('string'), split_test_id: type('string'), 'branch_tests?': type({}) }),
  )
  .output(SplitTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdTrafficSplitsSplitTestIdPublish = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/traffic_splits/{split_test_id}/publish',
    tags: ['splitTest'],
    summary: 'Publish a split test',
    successStatus: 204,
    successDescription: 'enable',
  })
  .input(type({ site_id: type('string'), split_test_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdTrafficSplitsSplitTestIdUnpublish = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/traffic_splits/{split_test_id}/unpublish',
    tags: ['splitTest'],
    summary: 'Unpublish a split test',
    successStatus: 204,
    successDescription: 'disabled',
  })
  .input(type({ site_id: type('string'), split_test_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDevServers = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/dev_servers',
    tags: ['devServer'],
    summary: "List a site's dev servers",
  })
  .input(
    type({
      site_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(DevServerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDevServers = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/dev_servers',
    tags: ['devServer'],
    summary: 'Start a dev server',
  })
  .input(type({ site_id: type('string'), 'branch?': type('string') }))
  .output(type(DevServerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdDevServers = os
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
  .input(type({ site_id: type('string'), 'branch?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDevServersDevServerId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/dev_servers/{dev_server_id}',
    tags: ['devServer'],
    summary: 'Get a dev server',
  })
  .input(type({ site_id: type('string'), dev_server_id: type('string') }))
  .output(DevServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDevServersDevServerIdState = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/dev_servers/{dev_server_id}/state',
    tags: ['devServer'],
    summary: "Update a dev server's state",
  })
  .input(
    type({
      site_id: type('string'),
      dev_server_id: type('string'),
      state: type("'starting' | 'live' | 'error' | 'done'"),
      'task_id?': type('string'),
      'error?': type('string'),
    }),
  )
  .output(DevServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDevServerHooks = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/dev_server_hooks',
    tags: ['devServerHook'],
    summary: "List a site's dev server hooks",
  })
  .input(type({ site_id: type('string') }))
  .output(type(DevServerHookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDevServerHooks = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/dev_server_hooks',
    tags: ['devServerHook'],
    summary: 'Create a dev server hook',
    successStatus: 201,
  })
  .input(
    type({
      site_id: type('string'),
      'title?': type('string'),
      'branch?': type('string'),
      'type?': type("'new_dev_server' | 'content_refresh'"),
    }),
  )
  .output(DevServerHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDevServerHooksId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/dev_server_hooks/{id}',
    tags: ['devServerHook'],
    summary: 'Get a dev server hook',
  })
  .input(type({ site_id: type('string'), id: type('string') }))
  .output(DevServerHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdDevServerHooksId = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/dev_server_hooks/{id}',
    tags: ['devServerHook'],
    summary: 'Update a dev server hook',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      site_id: type('string'),
      id: type('string'),
      'title?': type('string'),
      'branch?': type('string'),
      'type?': type("'new_dev_server' | 'content_refresh'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdDevServerHooksId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/dev_server_hooks/{id}',
    tags: ['devServerHook'],
    summary: 'Delete a dev server hook',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ site_id: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdAiGatewayToken = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/ai-gateway/token',
    tags: ['aiGateway'],
    summary: "Get a site's AI Gateway token",
    description: 'Returns an AI Gateway token for a specific site',
    successDescription: 'AI Gateway token for the site',
  })
  .input(type({ site_id: type('string') }))
  .output(AiGatewayTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDatabase = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/database',
    tags: ['database'],
    summary: 'Get a site database',
    description: 'Returns the database connection string for the specified site.',
  })
  .input(
    type({ site_id: type('string'), 'role?': type("'netlifydb_owner' | 'netlifydb_readonly'") }),
  )
  .output(DatabaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDatabase = os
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
    type({
      site_id: type('string'),
      'region?': type('string').describe(
        "The region where the database should be created. Defaults to the site's functions region if not specified.",
      ),
    }),
  )
  .output(DatabaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdDatabase = os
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
  .input(type({ site_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDatabaseBranch = os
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
    type({
      site_id: type('string'),
      'parent_branch_id?': type('string').describe(
        'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
      ),
      branch_id: type('string').describe('The branch identifier'),
      'metadata?': type('unknown').describe('Arbitrary metadata to associate with the branch'),
    }),
  )
  .output(DatabaseBranchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDatabaseBranches = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/database/branches',
    tags: ['database'],
    summary: 'List database branches',
    description: "Returns all branches for the site's database with compute status and metadata.",
  })
  .input(type({ site_id: type('string') }))
  .output(DatabaseBranchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDatabaseBranchBranchId = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/database/branch/{branch_id}',
    tags: ['database'],
    summary: 'Get a database branch',
    description: 'Returns the database branch connection string for a specific branch.',
  })
  .input(
    type({
      site_id: type('string'),
      branch_id: type('string'),
      'role?': type("'netlifydb_owner' | 'netlifydb_readonly'"),
    }),
  )
  .output(DatabaseBranchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdDatabaseBranchBranchId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/database/branch/{branch_id}',
    tags: ['database'],
    summary: 'Delete a database branch',
    description: 'Deletes a database branch.',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ site_id: type('string'), branch_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDatabaseBranchBranchIdReset = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/database/branch/{branch_id}/reset',
    tags: ['database'],
    summary: 'Reset a database branch',
    description:
      'Resets a non-production database branch by re-forking it from a source branch (defaults to the production branch). If the target branch is already in sync with the source, returns the existing connection string without performing a reset, unless `force=true` is passed. The production branch cannot be reset.',
  })
  .input(
    type({
      site_id: type('string'),
      branch_id: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'role?': type("'netlifydb_owner' | 'netlifydb_readonly'"),
      'source_branch_id?': type('string').describe(
        'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
      ),
    }),
  )
  .output(ResetDatabaseBranchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdDatabaseBranchBranchIdComputeSettings = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/database/branch/{branch_id}/compute/settings',
    tags: ['database'],
    summary: "Set a database branch's compute settings",
    description:
      'Sets compute settings for a specific database branch, overriding project-level settings. Requires a Pro or higher plan.',
  })
  .input(
    type({
      site_id: type('string'),
      branch_id: type('string'),
      'min_cu?': type('number >= 0.25 & number <= 16 | null').describe(
        'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
      ),
      'max_cu?': type('number >= 0.25 & number <= 16 | null').describe(
        'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
      ),
      'sleep_timeout_seconds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      )
        .or('null')
        .describe(
          'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
        ),
    }),
  )
  .output(DatabaseComputeSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDatabaseComputeSettings = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/database/compute/settings',
    tags: ['database'],
    summary: 'Get database compute settings',
    description:
      'Returns the project-level compute settings for the database. Returns effective settings (custom or tier defaults). Requires a Pro or higher plan.',
  })
  .input(type({ site_id: type('string') }))
  .output(DatabaseComputeSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdDatabaseComputeSettings = os
  .route({
    method: 'PUT',
    path: '/sites/{site_id}/database/compute/settings',
    tags: ['database'],
    summary: 'Set database compute settings',
    description:
      'Sets project-level compute settings for the database. Applied to new branches. Can be overridden per-branch. Requires a Pro or higher plan.',
  })
  .input(
    type({
      site_id: type('string'),
      'min_cu?': type('number >= 0.25 & number <= 16 | null').describe(
        'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
      ),
      'max_cu?': type('number >= 0.25 & number <= 16 | null').describe(
        'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
      ),
      'sleep_timeout_seconds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      )
        .or('null')
        .describe(
          'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
        ),
    }),
  )
  .output(DatabaseComputeSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdDatabaseComputeSettings = os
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
  .input(type({ site_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDatabaseMigrations = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/database/migrations',
    tags: ['database'],
    summary: 'List database migrations',
    description:
      'Returns the list of migrations available for the specified branch, indicating which ones have been applied to the database.',
  })
  .input(type({ site_id: type('string'), 'branch?': type('string') }))
  .output(ListDatabaseMigrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDatabaseMigrationsName = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/database/migrations/{name}',
    tags: ['database'],
    summary: 'Get a database migration',
    description: 'Returns the contents of a named migration for the specified branch.',
  })
  .input(type({ site_id: type('string'), name: type('string'), 'branch?': type('string') }))
  .output(DatabaseMigrationDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDatabaseMigrationsDeployId = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/database/migrations/{deploy_id}',
    tags: ['database'],
    summary: 'Run database migrations for a deploy',
    description:
      'Runs database migrations for the specified deploy. Finds the deploy and determines the appropriate branch.',
  })
  .input(
    type({
      site_id: type('string'),
      deploy_id: type('string'),
      'dry_run?': type('boolean').describe('If true, validates migrations without applying them.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDatabaseSnapshot = os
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
    type({
      site_id: type('string'),
      'branch_id?': type('string').describe(
        'The ID of the branch to snapshot. Defaults to "production" if not specified.',
      ),
      'name?': type('string').describe('A name for the snapshot'),
      'metadata?': DatabaseSnapshotMetadataSchema,
    }),
  )
  .output(DatabaseSnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDatabaseSnapshots = os
  .route({
    method: 'GET',
    path: '/sites/{site_id}/database/snapshots',
    tags: ['database'],
    summary: 'List database snapshots',
    description: "Returns all snapshots for the site's database.",
  })
  .input(type({ site_id: type('string') }))
  .output(DatabaseSnapshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdDatabaseSnapshotSnapshotId = os
  .route({
    method: 'DELETE',
    path: '/sites/{site_id}/database/snapshot/{snapshot_id}',
    tags: ['database'],
    summary: 'Delete a database snapshot',
    description: 'Deletes a database snapshot.',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ site_id: type('string'), snapshot_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDatabaseSnapshotSnapshotIdRestore = os
  .route({
    method: 'POST',
    path: '/sites/{site_id}/database/snapshot/{snapshot_id}/restore',
    tags: ['database'],
    summary: 'Restore a database snapshot',
    description:
      'Restores a snapshot to a database branch. Defaults to the production branch if no branch_name is specified.',
  })
  .input(
    type({
      site_id: type('string'),
      snapshot_id: type('string'),
      'branch_id?': type('string').describe(
        'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
