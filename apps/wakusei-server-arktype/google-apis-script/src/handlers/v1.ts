import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'userProcessFilter.deploymentId?': type('string'),
      'userProcessFilter.endTime?': type('string'),
      'userProcessFilter.functionName?': type('string'),
      'userProcessFilter.projectName?': type('string'),
      'userProcessFilter.scriptId?': type('string'),
      'userProcessFilter.startTime?': type('string'),
      'userProcessFilter.statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
        ).array(),
      ),
      'userProcessFilter.types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
        ).array(),
      ),
      'userProcessFilter.userAccessLevels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'").array(),
      ),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'scriptId?': type('string'),
      'scriptProcessFilter.deploymentId?': type('string'),
      'scriptProcessFilter.endTime?': type('string'),
      'scriptProcessFilter.functionName?': type('string'),
      'scriptProcessFilter.startTime?': type('string'),
      'scriptProcessFilter.statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
        ).array(),
      ),
      'scriptProcessFilter.types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
        ).array(),
      ),
      'scriptProcessFilter.userAccessLevels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'").array(),
      ),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'parentId?': type('string').describe(
        'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
      ),
      'title?': type('string').describe('The title for the project.'),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'versionNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'files?': type(FileSchema)
        .array()
        .describe(
          'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
        ),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'description?': type('string').describe('The description for this deployment.'),
      'manifestFileName?': type('string').describe('The manifest file name for this deployment.'),
      'versionNumber?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The version number on which this deployment is based.'),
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
    type({
      scriptId: type('string'),
      deploymentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      scriptId: type('string'),
      deploymentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'deploymentConfig?': DeploymentConfigSchema,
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
    type({
      scriptId: type('string'),
      deploymentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'metricsFilter.deploymentId?': type('string'),
      'metricsGranularity?': type("'UNSPECIFIED_GRANULARITY' | 'WEEKLY' | 'DAILY'"),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'createTime?': type('string').describe('When the version was created.'),
      'description?': type('string').describe('The description for this version.'),
      'versionNumber?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
      ),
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
    type({
      scriptId: type('string'),
      versionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      scriptId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'devMode?': type('boolean').describe(
        'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
      ),
      'function?': type('string').describe(
        'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
      ),
      'parameters?': type('unknown[]').describe(
        'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
      ),
      'sessionState?': type('string').describe(
        '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
