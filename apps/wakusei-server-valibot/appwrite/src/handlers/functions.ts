import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeploymentListSchema,
  DeploymentSchema,
  ExecutionListSchema,
  ExecutionSchema,
  FunctionListSchema,
  FunctionSchema,
  RuntimeListSchema,
  SpecificationListSchema,
  VariableListSchema,
  VariableSchema,
} from '../components'

export const getFunctions = os
  .route({
    method: 'GET',
    path: '/functions',
    tags: ['functions'],
    summary: 'List functions',
    description:
      "Get a list of all the project's functions. You can use the query params to filter your results.",
    successDescription: 'Functions List',
  })
  .input(
    v.object({
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(FunctionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctions = os
  .route({
    method: 'POST',
    path: '/functions',
    tags: ['functions'],
    summary: 'Create function',
    description:
      'Create a new function. You can pass a list of [permissions](https://appwrite.io/docs/permissions) to allow different project users or team with access to execute the function using the client API.',
    successStatus: 201,
    successDescription: 'Function',
  })
  .input(
    v.object({
      functionId: v.pipe(
        v.string(),
        v.description(
          "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Function name. Max length: 128 chars.')),
      runtime: v.pipe(
        v.picklist([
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
        ]),
        v.description('Execution runtime.'),
      ),
      execute: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          ),
        ),
      ),
      events: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Events list. Maximum of 100 events are allowed.'),
        ),
      ),
      schedule: v.optional(v.pipe(v.string(), v.description('Schedule CRON syntax.'))),
      timeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Function maximum execution time in seconds.'),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
          ),
        ),
      ),
      logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When disabled, executions will exclude logs and errors, and will be slightly faster.',
          ),
        ),
      ),
      entrypoint: v.optional(
        v.pipe(
          v.string(),
          v.description('Entrypoint File. This path is relative to the "providerRootDirectory".'),
        ),
      ),
      commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
      scopes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
          ),
        ),
      ),
      installationId: v.optional(
        v.pipe(
          v.string(),
          v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
        ),
      ),
      providerRepositoryId: v.optional(
        v.pipe(v.string(), v.description('Repository ID of the repo linked to the function.')),
      ),
      providerBranch: v.optional(
        v.pipe(v.string(), v.description('Production branch for the repo linked to the function.')),
      ),
      providerSilentMode: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
          ),
        ),
      ),
      providerRootDirectory: v.optional(
        v.pipe(v.string(), v.description('Path to function code in the linked repo.')),
      ),
      specification: v.optional(
        v.pipe(v.string(), v.description('Runtime specification for the function and builds.')),
      ),
    }),
  )
  .output(FunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsRuntimes = os
  .route({
    method: 'GET',
    path: '/functions/runtimes',
    tags: ['functions'],
    summary: 'List runtimes',
    description: 'Get a list of all runtimes that are currently active on your instance.',
    successDescription: 'Runtimes List',
  })
  .output(RuntimeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsSpecifications = os
  .route({
    method: 'GET',
    path: '/functions/specifications',
    tags: ['functions'],
    summary: 'List specifications',
    description: 'List allowed function specifications for this instance.',
    successDescription: 'Specifications List',
  })
  .output(SpecificationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsFunctionId = os
  .route({
    method: 'GET',
    path: '/functions/{functionId}',
    tags: ['functions'],
    summary: 'Get function',
    description: 'Get a function by its unique ID.',
    successDescription: 'Function',
  })
  .input(v.object({ functionId: v.string() }))
  .output(FunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFunctionsFunctionId = os
  .route({
    method: 'PUT',
    path: '/functions/{functionId}',
    tags: ['functions'],
    summary: 'Update function',
    description: 'Update function by its unique ID.',
    successDescription: 'Function',
  })
  .input(
    v.object({
      functionId: v.string(),
      name: v.pipe(v.string(), v.description('Function name. Max length: 128 chars.')),
      runtime: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Execution runtime.'),
        ),
      ),
      execute: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          ),
        ),
      ),
      events: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Events list. Maximum of 100 events are allowed.'),
        ),
      ),
      schedule: v.optional(v.pipe(v.string(), v.description('Schedule CRON syntax.'))),
      timeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum execution time in seconds.'),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
          ),
        ),
      ),
      logging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When disabled, executions will exclude logs and errors, and will be slightly faster.',
          ),
        ),
      ),
      entrypoint: v.optional(
        v.pipe(
          v.string(),
          v.description('Entrypoint File. This path is relative to the "providerRootDirectory".'),
        ),
      ),
      commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
      scopes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
          ),
        ),
      ),
      installationId: v.optional(
        v.pipe(
          v.string(),
          v.description('Appwrite Installation ID for VCS (Version Controle System) deployment.'),
        ),
      ),
      providerRepositoryId: v.optional(
        v.pipe(v.string(), v.description('Repository ID of the repo linked to the function')),
      ),
      providerBranch: v.optional(
        v.pipe(v.string(), v.description('Production branch for the repo linked to the function')),
      ),
      providerSilentMode: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
          ),
        ),
      ),
      providerRootDirectory: v.optional(
        v.pipe(v.string(), v.description('Path to function code in the linked repo.')),
      ),
      specification: v.optional(
        v.pipe(v.string(), v.description('Runtime specification for the function and builds.')),
      ),
    }),
  )
  .output(FunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFunctionsFunctionId = os
  .route({
    method: 'DELETE',
    path: '/functions/{functionId}',
    tags: ['functions'],
    summary: 'Delete function',
    description: 'Delete a function by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ functionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFunctionsFunctionIdDeployment = os
  .route({
    method: 'PATCH',
    path: '/functions/{functionId}/deployment',
    tags: ['functions'],
    summary: "Update function's deployment",
    description:
      'Update the function active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your function.',
    successDescription: 'Function',
  })
  .input(
    v.object({
      functionId: v.string(),
      deploymentId: v.pipe(v.string(), v.description('Deployment ID.')),
    }),
  )
  .output(FunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsFunctionIdDeployments = os
  .route({
    method: 'GET',
    path: '/functions/{functionId}/deployments',
    tags: ['functions'],
    summary: 'List deployments',
    description:
      "Get a list of all the function's code deployments. You can use the query params to filter your results.",
    successDescription: 'Deployments List',
  })
  .input(
    v.object({
      functionId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(DeploymentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionsFunctionIdDeployments = os
  .route({
    method: 'POST',
    path: '/functions/{functionId}/deployments',
    tags: ['functions'],
    summary: 'Create deployment',
    description:
      'Create a new function code deployment. Use this endpoint to upload a new version of your code function. To execute your newly uploaded code, you\'ll need to update the function\'s deployment to use your new deployment UID.\n\nThis endpoint accepts a tar.gz file compressed with your code. Make sure to include any dependencies your code has within the compressed file. You can learn more about code packaging in the [Appwrite Cloud Functions tutorial](https://appwrite.io/docs/functions).\n\nUse the "command" param to set the entrypoint used to execute your code.',
    successStatus: 202,
    successDescription: 'Deployment',
  })
  .input(v.object({ functionId: v.string() }))
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionsFunctionIdDeploymentsDuplicate = os
  .route({
    method: 'POST',
    path: '/functions/{functionId}/deployments/duplicate',
    tags: ['functions'],
    summary: 'Create duplicate deployment',
    description:
      "Create a new build for an existing function deployment. This endpoint allows you to rebuild a deployment with the updated function configuration, including its entrypoint and build commands if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.",
    successStatus: 202,
    successDescription: 'Deployment',
  })
  .input(
    v.object({
      functionId: v.string(),
      deploymentId: v.pipe(v.string(), v.description('Deployment ID.')),
      buildId: v.optional(v.pipe(v.string(), v.description('Build unique ID.'))),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionsFunctionIdDeploymentsTemplate = os
  .route({
    method: 'POST',
    path: '/functions/{functionId}/deployments/template',
    tags: ['functions'],
    summary: 'Create template deployment',
    description:
      'Create a deployment based on a template.\n\nUse this endpoint with combination of [listTemplates](https://appwrite.io/docs/server/functions#listTemplates) to find the template details.',
    successStatus: 202,
    successDescription: 'Deployment',
  })
  .input(
    v.object({
      functionId: v.string(),
      repository: v.pipe(v.string(), v.description('Repository name of the template.')),
      owner: v.pipe(v.string(), v.description('The name of the owner of the template.')),
      rootDirectory: v.pipe(
        v.string(),
        v.description('Path to function code in the template repo.'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Version (tag) for the repo linked to the function template.'),
      ),
      activate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Automatically activate the deployment when it is finished building.'),
        ),
      ),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionsFunctionIdDeploymentsVcs = os
  .route({
    method: 'POST',
    path: '/functions/{functionId}/deployments/vcs',
    tags: ['functions'],
    summary: 'Create VCS deployment',
    description:
      'Create a deployment when a function is connected to VCS.\n\nThis endpoint lets you create deployment from a branch, commit, or a tag.',
    successStatus: 202,
    successDescription: 'Deployment',
  })
  .input(
    v.object({
      functionId: v.string(),
      type: v.pipe(
        v.picklist(['branch', 'commit']),
        v.description('Type of reference passed. Allowed values are: branch, commit'),
      ),
      reference: v.pipe(
        v.string(),
        v.description(
          'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
        ),
      ),
      activate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Automatically activate the deployment when it is finished building.'),
        ),
      ),
    }),
  )
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsFunctionIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/functions/{functionId}/deployments/{deploymentId}',
    tags: ['functions'],
    summary: 'Get deployment',
    description: 'Get a function deployment by its unique ID.',
    successDescription: 'Deployment',
  })
  .input(v.object({ functionId: v.string(), deploymentId: v.string() }))
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFunctionsFunctionIdDeploymentsDeploymentId = os
  .route({
    method: 'DELETE',
    path: '/functions/{functionId}/deployments/{deploymentId}',
    tags: ['functions'],
    summary: 'Delete deployment',
    description: 'Delete a code deployment by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ functionId: v.string(), deploymentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsFunctionIdDeploymentsDeploymentIdDownload = os
  .route({
    method: 'GET',
    path: '/functions/{functionId}/deployments/{deploymentId}/download',
    tags: ['functions'],
    summary: 'Get deployment download',
    description:
      "Get a function deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
    successDescription: 'File',
  })
  .input(
    v.object({
      functionId: v.string(),
      deploymentId: v.string(),
      type: v.optional(v.optional(v.picklist(['source', 'output']), 'source')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFunctionsFunctionIdDeploymentsDeploymentIdStatus = os
  .route({
    method: 'PATCH',
    path: '/functions/{functionId}/deployments/{deploymentId}/status',
    tags: ['functions'],
    summary: 'Update deployment status',
    description:
      "Cancel an ongoing function deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.",
    successDescription: 'Deployment',
  })
  .input(v.object({ functionId: v.string(), deploymentId: v.string() }))
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsFunctionIdExecutions = os
  .route({
    method: 'GET',
    path: '/functions/{functionId}/executions',
    tags: ['functions'],
    summary: 'List executions',
    description:
      'Get a list of all the current user function execution logs. You can use the query params to filter your results.',
    successDescription: 'Executions List',
  })
  .input(
    v.object({
      functionId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(ExecutionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionsFunctionIdExecutions = os
  .route({
    method: 'POST',
    path: '/functions/{functionId}/executions',
    tags: ['functions'],
    summary: 'Create execution',
    description:
      'Trigger a function execution. The returned object will return you the current execution status. You can ping the `Get Execution` endpoint to get updates on the current execution status. Once this endpoint is called, your function execution process will start asynchronously.',
    successStatus: 201,
    successDescription: 'Execution',
  })
  .input(
    v.object({
      functionId: v.string(),
      body: v.optional(
        v.pipe(v.string(), v.description('HTTP body of execution. Default value is empty string.')),
      ),
      async: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Execute code in the background. Default value is false.'),
        ),
      ),
      path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'HTTP path of execution. Path can include query params. Default value is /',
          ),
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']),
          v.description('HTTP method of execution. Default value is GET.'),
        ),
      ),
      headers: v.optional(
        v.pipe(v.string(), v.description('HTTP headers of execution. Defaults to empty.')),
      ),
      scheduledAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsFunctionIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/functions/{functionId}/executions/{executionId}',
    tags: ['functions'],
    summary: 'Get execution',
    description: 'Get a function execution log by its unique ID.',
    successDescription: 'Execution',
  })
  .input(v.object({ functionId: v.string(), executionId: v.string() }))
  .output(ExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFunctionsFunctionIdExecutionsExecutionId = os
  .route({
    method: 'DELETE',
    path: '/functions/{functionId}/executions/{executionId}',
    tags: ['functions'],
    summary: 'Delete execution',
    description: 'Delete a function execution by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ functionId: v.string(), executionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsFunctionIdVariables = os
  .route({
    method: 'GET',
    path: '/functions/{functionId}/variables',
    tags: ['functions'],
    summary: 'List variables',
    description: 'Get a list of all variables of a specific function.',
    successDescription: 'Variables List',
  })
  .input(v.object({ functionId: v.string() }))
  .output(VariableListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionsFunctionIdVariables = os
  .route({
    method: 'POST',
    path: '/functions/{functionId}/variables',
    tags: ['functions'],
    summary: 'Create variable',
    description:
      'Create a new function environment variable. These variables can be accessed in the function at runtime as environment variables.',
    successStatus: 201,
    successDescription: 'Variable',
  })
  .input(
    v.object({
      functionId: v.string(),
      key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
      value: v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
      secret: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
          ),
        ),
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsFunctionIdVariablesVariableId = os
  .route({
    method: 'GET',
    path: '/functions/{functionId}/variables/{variableId}',
    tags: ['functions'],
    summary: 'Get variable',
    description: 'Get a variable by its unique ID.',
    successDescription: 'Variable',
  })
  .input(v.object({ functionId: v.string(), variableId: v.string() }))
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFunctionsFunctionIdVariablesVariableId = os
  .route({
    method: 'PUT',
    path: '/functions/{functionId}/variables/{variableId}',
    tags: ['functions'],
    summary: 'Update variable',
    description: 'Update variable by its unique ID.',
    successDescription: 'Variable',
  })
  .input(
    v.object({
      functionId: v.string(),
      variableId: v.string(),
      key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
      value: v.optional(
        v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
      ),
      secret: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
          ),
        ),
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFunctionsFunctionIdVariablesVariableId = os
  .route({
    method: 'DELETE',
    path: '/functions/{functionId}/variables/{variableId}',
    tags: ['functions'],
    summary: 'Delete variable',
    description: 'Delete a variable by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ functionId: v.string(), variableId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
