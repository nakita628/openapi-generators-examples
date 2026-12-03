import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ContentSchema,
  DeploymentConfigSchema,
  DeploymentSchema,
  EmptySchema,
  FileSchema,
  ListDeploymentsResponseSchema,
  ListScriptProcessesResponseSchema,
  ListUserProcessesResponseSchema,
  ListVersionsResponseSchema,
  MetricsSchema,
  OperationSchema,
  ProjectSchema,
  VersionSchema,
} from '../components'

export const getV1Processes = os
  .route({
    method: 'GET',
    path: '/v1/processes',
    tags: ['processes'],
    description:
      'List information about processes made by or on behalf of a user, such as process type and current status.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      'userProcessFilter.deploymentId': z.string().exactOptional(),
      'userProcessFilter.endTime': z.string().exactOptional(),
      'userProcessFilter.functionName': z.string().exactOptional(),
      'userProcessFilter.projectName': z.string().exactOptional(),
      'userProcessFilter.scriptId': z.string().exactOptional(),
      'userProcessFilter.startTime': z.string().exactOptional(),
      'userProcessFilter.statuses': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'PROCESS_STATUS_UNSPECIFIED',
              'RUNNING',
              'PAUSED',
              'COMPLETED',
              'CANCELED',
              'FAILED',
              'TIMED_OUT',
              'UNKNOWN',
              'DELAYED',
            ]),
          ),
        )
        .exactOptional(),
      'userProcessFilter.types': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'PROCESS_TYPE_UNSPECIFIED',
              'ADD_ON',
              'EXECUTION_API',
              'TIME_DRIVEN',
              'TRIGGER',
              'WEBAPP',
              'EDITOR',
              'SIMPLE_TRIGGER',
              'MENU',
              'BATCH_TASK',
            ]),
          ),
        )
        .exactOptional(),
      'userProcessFilter.userAccessLevels': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER'])),
        )
        .exactOptional(),
    }),
  )
  .output(ListUserProcessesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProcessesListScriptProcesses = os
  .route({
    method: 'GET',
    path: '/v1/processes:listScriptProcesses',
    tags: ['processes'],
    description:
      "List information about a script's executed processes, such as process type and current status.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      scriptId: z.string().exactOptional(),
      'scriptProcessFilter.deploymentId': z.string().exactOptional(),
      'scriptProcessFilter.endTime': z.string().exactOptional(),
      'scriptProcessFilter.functionName': z.string().exactOptional(),
      'scriptProcessFilter.startTime': z.string().exactOptional(),
      'scriptProcessFilter.statuses': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'PROCESS_STATUS_UNSPECIFIED',
              'RUNNING',
              'PAUSED',
              'COMPLETED',
              'CANCELED',
              'FAILED',
              'TIMED_OUT',
              'UNKNOWN',
              'DELAYED',
            ]),
          ),
        )
        .exactOptional(),
      'scriptProcessFilter.types': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'PROCESS_TYPE_UNSPECIFIED',
              'ADD_ON',
              'EXECUTION_API',
              'TIME_DRIVEN',
              'TRIGGER',
              'WEBAPP',
              'EDITOR',
              'SIMPLE_TRIGGER',
              'MENU',
              'BATCH_TASK',
            ]),
          ),
        )
        .exactOptional(),
      'scriptProcessFilter.userAccessLevels': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER'])),
        )
        .exactOptional(),
    }),
  )
  .output(ListScriptProcessesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Projects = os
  .route({
    method: 'POST',
    path: '/v1/projects',
    tags: ['projects'],
    description:
      'Creates a new, empty script project with no script files and a base manifest file.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      parentId: z
        .string()
        .meta({
          description:
            'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
        })
        .exactOptional(),
      title: z.string().meta({ description: 'The title for the project.' }).exactOptional(),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsScriptId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{scriptId}',
    tags: ['projects'],
    description: "Gets a script project's metadata.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsScriptIdContent = os
  .route({
    method: 'GET',
    path: '/v1/projects/{scriptId}/content',
    tags: ['projects'],
    description:
      'Gets the content of the script project, including the code source and metadata for each script file.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      versionNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsScriptIdContent = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{scriptId}/content',
    tags: ['projects'],
    description:
      'Updates the content of the specified script project. This content is stored as the HEAD version, and is used when the script is executed as a trigger, in the script editor, in add-on preview mode, or as a web app or Apps Script API in development mode. This clears all the existing files in the project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      files: z
        .array(FileSchema)
        .meta({
          description:
            'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
        })
        .exactOptional(),
    }),
  )
  .output(ContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsScriptIdDeployments = os
  .route({
    method: 'GET',
    path: '/v1/projects/{scriptId}/deployments',
    tags: ['projects'],
    description: 'Lists the deployments of an Apps Script project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsScriptIdDeployments = os
  .route({
    method: 'POST',
    path: '/v1/projects/{scriptId}/deployments',
    tags: ['projects'],
    description: 'Creates a deployment of an Apps Script project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      description: z
        .string()
        .meta({ description: 'The description for this deployment.' })
        .exactOptional(),
      manifestFileName: z
        .string()
        .meta({ description: 'The manifest file name for this deployment.' })
        .exactOptional(),
      versionNumber: z
        .int32()
        .meta({ description: 'The version number on which this deployment is based.' })
        .exactOptional(),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsScriptIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{scriptId}/deployments/{deploymentId}',
    tags: ['projects'],
    description: 'Gets a deployment of an Apps Script project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      deploymentId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsScriptIdDeploymentsDeploymentId = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{scriptId}/deployments/{deploymentId}',
    tags: ['projects'],
    description: 'Updates a deployment of an Apps Script project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      deploymentId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      deploymentConfig: DeploymentConfigSchema.exactOptional(),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsScriptIdDeploymentsDeploymentId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{scriptId}/deployments/{deploymentId}',
    tags: ['projects'],
    description: 'Deletes a deployment of an Apps Script project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      deploymentId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsScriptIdMetrics = os
  .route({
    method: 'GET',
    path: '/v1/projects/{scriptId}/metrics',
    tags: ['projects'],
    description: 'Get metrics data for scripts, such as number of executions and active users.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      'metricsFilter.deploymentId': z.string().exactOptional(),
      metricsGranularity: z.enum(['UNSPECIFIED_GRANULARITY', 'WEEKLY', 'DAILY']).exactOptional(),
    }),
  )
  .output(MetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsScriptIdVersions = os
  .route({
    method: 'GET',
    path: '/v1/projects/{scriptId}/versions',
    tags: ['projects'],
    description: 'List the versions of a script project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsScriptIdVersions = os
  .route({
    method: 'POST',
    path: '/v1/projects/{scriptId}/versions',
    tags: ['projects'],
    description:
      'Creates a new immutable version using the current code, with a unique version number.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      createTime: z.string().meta({ description: 'When the version was created.' }).exactOptional(),
      description: z
        .string()
        .meta({ description: 'The description for this version.' })
        .exactOptional(),
      versionNumber: z
        .int32()
        .meta({
          description:
            'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
        })
        .exactOptional(),
    }),
  )
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsScriptIdVersionsVersionNumber = os
  .route({
    method: 'GET',
    path: '/v1/projects/{scriptId}/versions/{versionNumber}',
    tags: ['projects'],
    description: 'Gets a version of a script project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      versionNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScriptsScriptIdRun = os
  .route({
    method: 'POST',
    path: '/v1/scripts/{scriptId}:run',
    tags: ['scripts'],
    description:
      'Runs a function in an Apps Script project. The script project must be deployed for use with the Apps Script API and the calling application must share the same Cloud Platform project. This method requires authorization with an OAuth 2.0 token that includes at least one of the scopes listed in the [Authorization](#authorization-scopes) section; script projects that do not require authorization cannot be executed through this API. To find the correct scopes to include in the authentication token, open the script project **Overview** page and scroll down to "Project OAuth Scopes." The error `403, PERMISSION_DENIED: The caller does not have permission` indicates that the Cloud Platform project used to authorize the request is not the same as the one used by the script.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scriptId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      devMode: z
        .boolean()
        .meta({
          description:
            'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
        })
        .exactOptional(),
      function: z
        .string()
        .meta({
          description:
            'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
        })
        .exactOptional(),
      parameters: z
        .array(z.any())
        .meta({
          description:
            'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
        })
        .exactOptional(),
      sessionState: z
        .string()
        .meta({
          description:
            '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
