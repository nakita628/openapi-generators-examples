import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeploymentListSchema,
  DeploymentSchema,
  ExecutionListSchema,
  ExecutionSchema,
  FrameworkListSchema,
  SiteListSchema,
  SiteSchema,
  SpecificationListSchema,
  VariableListSchema,
  VariableSchema,
} from '../components'

export const getSites = os
  .route({
    method: 'GET',
    path: '/sites',
    tags: ['sites'],
    summary: 'List sites',
    description:
      "Get a list of all the project's sites. You can use the query params to filter your results.",
    successDescription: 'Sites List',
  })
  .input(type({ 'queries?': type('string'), 'search?': type('string') }))
  .output(SiteListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSites = os
  .route({
    method: 'POST',
    path: '/sites',
    tags: ['sites'],
    summary: 'Create site',
    description: 'Create a new site.',
    successStatus: 201,
    successDescription: 'Site',
  })
  .input(
    type({
      siteId: type('string').describe(
        "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Site name. Max length: 128 chars.'),
      framework: type(
        "'analog' | 'angular' | 'nextjs' | 'react' | 'nuxt' | 'vue' | 'sveltekit' | 'astro' | 'remix' | 'lynx' | 'flutter' | 'react-native' | 'vite' | 'other'",
      ).describe('Sites framework.'),
      'enabled?': type('boolean').describe(
        "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
      ),
      'logging?': type('boolean').describe(
        'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      ),
      'timeout?': type('number.integer').describe('Maximum request time in seconds.'),
      'installCommand?': type('string').describe('Install Command.'),
      'buildCommand?': type('string').describe('Build Command.'),
      'outputDirectory?': type('string').describe('Output Directory for site.'),
      buildRuntime: type
        .enumerated(
          'node-14.5',
          'node-16.0',
          'node-18.0',
          'node-19.0',
          'node-20.0',
          'node-21.0',
          'node-22',
          'php-8.0',
          'php-8.1',
          'php-8.2',
          'php-8.3',
          'ruby-3.0',
          'ruby-3.1',
          'ruby-3.2',
          'ruby-3.3',
          'python-3.8',
          'python-3.9',
          'python-3.10',
          'python-3.11',
          'python-3.12',
          'python-ml-3.11',
          'python-ml-3.12',
          'deno-1.21',
          'deno-1.24',
          'deno-1.35',
          'deno-1.40',
          'deno-1.46',
          'deno-2.0',
          'dart-2.15',
          'dart-2.16',
          'dart-2.17',
          'dart-2.18',
          'dart-2.19',
          'dart-3.0',
          'dart-3.1',
          'dart-3.3',
          'dart-3.5',
          'dart-3.8',
          'dotnet-6.0',
          'dotnet-7.0',
          'dotnet-8.0',
          'java-8.0',
          'java-11.0',
          'java-17.0',
          'java-18.0',
          'java-21.0',
          'java-22',
          'swift-5.5',
          'swift-5.8',
          'swift-5.9',
          'swift-5.10',
          'kotlin-1.6',
          'kotlin-1.8',
          'kotlin-1.9',
          'kotlin-2.0',
          'cpp-17',
          'cpp-20',
          'bun-1.0',
          'bun-1.1',
          'go-1.23',
          'static-1',
          'flutter-3.24',
          'flutter-3.27',
          'flutter-3.29',
          'flutter-3.32',
        )
        .describe('Runtime to use during build step.'),
      'adapter?': type("'static' | 'ssr'").describe(
        'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
      ),
      'installationId?': type('string').describe(
        'Appwrite Installation ID for VCS (Version Control System) deployment.',
      ),
      'fallbackFile?': type('string').describe('Fallback file for single page application sites.'),
      'providerRepositoryId?': type('string').describe(
        'Repository ID of the repo linked to the site.',
      ),
      'providerBranch?': type('string').describe(
        'Production branch for the repo linked to the site.',
      ),
      'providerSilentMode?': type('boolean').describe(
        'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
      ),
      'providerRootDirectory?': type('string').describe('Path to site code in the linked repo.'),
      'specification?': type('string').describe('Framework specification for the site and builds.'),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesFrameworks = os
  .route({
    method: 'GET',
    path: '/sites/frameworks',
    tags: ['sites'],
    summary: 'List frameworks',
    description:
      'Get a list of all frameworks that are currently available on the server instance.',
    successDescription: 'Frameworks List',
  })
  .output(FrameworkListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSpecifications = os
  .route({
    method: 'GET',
    path: '/sites/specifications',
    tags: ['sites'],
    summary: 'List specifications',
    description: 'List allowed site specifications for this instance.',
    successDescription: 'Specifications List',
  })
  .output(SpecificationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteId = os
  .route({
    method: 'GET',
    path: '/sites/{siteId}',
    tags: ['sites'],
    summary: 'Get site',
    description: 'Get a site by its unique ID.',
    successDescription: 'Site',
  })
  .input(type({ siteId: type('string') }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteId = os
  .route({
    method: 'PUT',
    path: '/sites/{siteId}',
    tags: ['sites'],
    summary: 'Update site',
    description: 'Update site by its unique ID.',
    successDescription: 'Site',
  })
  .input(
    type({
      siteId: type('string'),
      name: type('string').describe('Site name. Max length: 128 chars.'),
      framework: type(
        "'analog' | 'angular' | 'nextjs' | 'react' | 'nuxt' | 'vue' | 'sveltekit' | 'astro' | 'remix' | 'lynx' | 'flutter' | 'react-native' | 'vite' | 'other'",
      ).describe('Sites framework.'),
      'enabled?': type('boolean').describe(
        "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
      ),
      'logging?': type('boolean').describe(
        'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      ),
      'timeout?': type('number.integer').describe('Maximum request time in seconds.'),
      'installCommand?': type('string').describe('Install Command.'),
      'buildCommand?': type('string').describe('Build Command.'),
      'outputDirectory?': type('string').describe('Output Directory for site.'),
      'buildRuntime?': type
        .enumerated(
          'node-14.5',
          'node-16.0',
          'node-18.0',
          'node-19.0',
          'node-20.0',
          'node-21.0',
          'node-22',
          'php-8.0',
          'php-8.1',
          'php-8.2',
          'php-8.3',
          'ruby-3.0',
          'ruby-3.1',
          'ruby-3.2',
          'ruby-3.3',
          'python-3.8',
          'python-3.9',
          'python-3.10',
          'python-3.11',
          'python-3.12',
          'python-ml-3.11',
          'python-ml-3.12',
          'deno-1.21',
          'deno-1.24',
          'deno-1.35',
          'deno-1.40',
          'deno-1.46',
          'deno-2.0',
          'dart-2.15',
          'dart-2.16',
          'dart-2.17',
          'dart-2.18',
          'dart-2.19',
          'dart-3.0',
          'dart-3.1',
          'dart-3.3',
          'dart-3.5',
          'dart-3.8',
          'dotnet-6.0',
          'dotnet-7.0',
          'dotnet-8.0',
          'java-8.0',
          'java-11.0',
          'java-17.0',
          'java-18.0',
          'java-21.0',
          'java-22',
          'swift-5.5',
          'swift-5.8',
          'swift-5.9',
          'swift-5.10',
          'kotlin-1.6',
          'kotlin-1.8',
          'kotlin-1.9',
          'kotlin-2.0',
          'cpp-17',
          'cpp-20',
          'bun-1.0',
          'bun-1.1',
          'go-1.23',
          'static-1',
          'flutter-3.24',
          'flutter-3.27',
          'flutter-3.29',
          'flutter-3.32',
        )
        .describe('Runtime to use during build step.'),
      'adapter?': type("'static' | 'ssr'").describe(
        'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
      ),
      'fallbackFile?': type('string').describe('Fallback file for single page application sites.'),
      'installationId?': type('string').describe(
        'Appwrite Installation ID for VCS (Version Control System) deployment.',
      ),
      'providerRepositoryId?': type('string').describe(
        'Repository ID of the repo linked to the site.',
      ),
      'providerBranch?': type('string').describe(
        'Production branch for the repo linked to the site.',
      ),
      'providerSilentMode?': type('boolean').describe(
        'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
      ),
      'providerRootDirectory?': type('string').describe('Path to site code in the linked repo.'),
      'specification?': type('string').describe('Framework specification for the site and builds.'),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteId = os
  .route({
    method: 'DELETE',
    path: '/sites/{siteId}',
    tags: ['sites'],
    summary: 'Delete site',
    description: 'Delete a site by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ siteId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSitesSiteIdDeployment = os
  .route({
    method: 'PATCH',
    path: '/sites/{siteId}/deployment',
    tags: ['sites'],
    summary: "Update site's deployment",
    description:
      'Update the site active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your site.',
    successDescription: 'Site',
  })
  .input(type({ siteId: type('string'), deploymentId: type('string').describe('Deployment ID.') }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDeployments = os
  .route({
    method: 'GET',
    path: '/sites/{siteId}/deployments',
    tags: ['sites'],
    summary: 'List deployments',
    description:
      "Get a list of all the site's code deployments. You can use the query params to filter your results.",
    successDescription: 'Deployments List',
  })
  .input(
    type({
      siteId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
    }),
  )
  .output(DeploymentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDeployments = os
  .route({
    method: 'POST',
    path: '/sites/{siteId}/deployments',
    tags: ['sites'],
    summary: 'Create deployment',
    description:
      "Create a new site code deployment. Use this endpoint to upload a new version of your site code. To activate your newly uploaded code, you'll need to update the function's deployment to use your new deployment ID.",
    successStatus: 202,
    successDescription: 'Deployment',
  })
  .input(type({ siteId: type('string') }))
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDeploymentsDuplicate = os
  .route({
    method: 'POST',
    path: '/sites/{siteId}/deployments/duplicate',
    tags: ['sites'],
    summary: 'Create duplicate deployment',
    description:
      "Create a new build for an existing site deployment. This endpoint allows you to rebuild a deployment with the updated site configuration, including its commands and output directory if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.",
    successStatus: 202,
    successDescription: 'Deployment',
  })
  .input(type({ siteId: type('string'), deploymentId: type('string').describe('Deployment ID.') }))
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDeploymentsTemplate = os
  .route({
    method: 'POST',
    path: '/sites/{siteId}/deployments/template',
    tags: ['sites'],
    summary: 'Create template deployment',
    description:
      'Create a deployment based on a template.\n\nUse this endpoint with combination of [listTemplates](https://appwrite.io/docs/server/sites#listTemplates) to find the template details.',
    successStatus: 202,
    successDescription: 'Deployment',
  })
  .input(
    type({
      siteId: type('string'),
      repository: type('string').describe('Repository name of the template.'),
      owner: type('string').describe('The name of the owner of the template.'),
      rootDirectory: type('string').describe('Path to site code in the template repo.'),
      version: type('string').describe('Version (tag) for the repo linked to the site template.'),
      'activate?': type('boolean').describe(
        'Automatically activate the deployment when it is finished building.',
      ),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdDeploymentsVcs = os
  .route({
    method: 'POST',
    path: '/sites/{siteId}/deployments/vcs',
    tags: ['sites'],
    summary: 'Create VCS deployment',
    description:
      'Create a deployment when a site is connected to VCS.\n\nThis endpoint lets you create deployment from a branch, commit, or a tag.',
    successStatus: 202,
    successDescription: 'Deployment',
  })
  .input(
    type({
      siteId: type('string'),
      type: type("'branch' | 'commit' | 'tag'").describe(
        'Type of reference passed. Allowed values are: branch, commit',
      ),
      reference: type('string').describe(
        'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      ),
      'activate?': type('boolean').describe(
        'Automatically activate the deployment when it is finished building.',
      ),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/sites/{siteId}/deployments/{deploymentId}',
    tags: ['sites'],
    summary: 'Get deployment',
    description: 'Get a site deployment by its unique ID.',
    successDescription: 'Deployment',
  })
  .input(type({ siteId: type('string'), deploymentId: type('string') }))
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdDeploymentsDeploymentId = os
  .route({
    method: 'DELETE',
    path: '/sites/{siteId}/deployments/{deploymentId}',
    tags: ['sites'],
    summary: 'Delete deployment',
    description: 'Delete a site deployment by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ siteId: type('string'), deploymentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdDeploymentsDeploymentIdDownload = os
  .route({
    method: 'GET',
    path: '/sites/{siteId}/deployments/{deploymentId}/download',
    tags: ['sites'],
    summary: 'Get deployment download',
    description:
      "Get a site deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
    successDescription: 'File',
  })
  .input(
    type({
      siteId: type('string'),
      deploymentId: type('string'),
      'type?': type("'source' | 'output'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSitesSiteIdDeploymentsDeploymentIdStatus = os
  .route({
    method: 'PATCH',
    path: '/sites/{siteId}/deployments/{deploymentId}/status',
    tags: ['sites'],
    summary: 'Update deployment status',
    description:
      "Cancel an ongoing site deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.",
    successDescription: 'Deployment',
  })
  .input(type({ siteId: type('string'), deploymentId: type('string') }))
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdLogs = os
  .route({
    method: 'GET',
    path: '/sites/{siteId}/logs',
    tags: ['sites'],
    summary: 'List logs',
    description:
      'Get a list of all site logs. You can use the query params to filter your results.',
    successDescription: 'Executions List',
  })
  .input(type({ siteId: type('string'), 'queries?': type('string') }))
  .output(ExecutionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdLogsLogId = os
  .route({
    method: 'GET',
    path: '/sites/{siteId}/logs/{logId}',
    tags: ['sites'],
    summary: 'Get log',
    description: 'Get a site request log by its unique ID.',
    successDescription: 'Execution',
  })
  .input(type({ siteId: type('string'), logId: type('string') }))
  .output(ExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdLogsLogId = os
  .route({
    method: 'DELETE',
    path: '/sites/{siteId}/logs/{logId}',
    tags: ['sites'],
    summary: 'Delete log',
    description: 'Delete a site log by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ siteId: type('string'), logId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdVariables = os
  .route({
    method: 'GET',
    path: '/sites/{siteId}/variables',
    tags: ['sites'],
    summary: 'List variables',
    description: 'Get a list of all variables of a specific site.',
    successDescription: 'Variables List',
  })
  .input(type({ siteId: type('string') }))
  .output(VariableListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSitesSiteIdVariables = os
  .route({
    method: 'POST',
    path: '/sites/{siteId}/variables',
    tags: ['sites'],
    summary: 'Create variable',
    description:
      'Create a new site variable. These variables can be accessed during build and runtime (server-side rendering) as environment variables.',
    successStatus: 201,
    successDescription: 'Variable',
  })
  .input(
    type({
      siteId: type('string'),
      key: type('string').describe('Variable key. Max length: 255 chars.'),
      value: type('string').describe('Variable value. Max length: 8192 chars.'),
      'secret?': type('boolean').describe(
        'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSitesSiteIdVariablesVariableId = os
  .route({
    method: 'GET',
    path: '/sites/{siteId}/variables/{variableId}',
    tags: ['sites'],
    summary: 'Get variable',
    description: 'Get a variable by its unique ID.',
    successDescription: 'Variable',
  })
  .input(type({ siteId: type('string'), variableId: type('string') }))
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSitesSiteIdVariablesVariableId = os
  .route({
    method: 'PUT',
    path: '/sites/{siteId}/variables/{variableId}',
    tags: ['sites'],
    summary: 'Update variable',
    description: 'Update variable by its unique ID.',
    successDescription: 'Variable',
  })
  .input(
    type({
      siteId: type('string'),
      variableId: type('string'),
      key: type('string').describe('Variable key. Max length: 255 chars.'),
      'value?': type('string').describe('Variable value. Max length: 8192 chars.'),
      'secret?': type('boolean').describe(
        'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSitesSiteIdVariablesVariableId = os
  .route({
    method: 'DELETE',
    path: '/sites/{siteId}/variables/{variableId}',
    tags: ['sites'],
    summary: 'Delete variable',
    description: 'Delete a variable by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ siteId: type('string'), variableId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
