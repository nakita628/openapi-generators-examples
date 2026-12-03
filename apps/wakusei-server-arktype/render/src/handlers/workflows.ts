import { os } from '@orpc/server'
import { type } from 'arktype'
import { WorkflowWithCursorSchema } from '../components'

export const getWorkflows = os
  .route({
    method: 'GET',
    path: '/workflows',
    tags: ['Workflows'],
    summary: 'List workflows',
    description:
      'List workflows that match the provided filters. If no filters are provided, all workflows accessible by the authenticated user are returned.',
    successDescription: 'List of workflows',
  })
  .input(
    type({
      'name?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'workflowID?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'environmentId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(WorkflowWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflows = os
  .route({
    method: 'POST',
    path: '/workflows',
    tags: ['Workflows'],
    summary: 'Create a workflow',
    description: 'Create a new workflow service with the specified configuration.',
    successStatus: 201,
    successDescription: 'Workflow created',
  })
  .input(
    type({
      name: 'string',
      ownerId: 'string',
      buildConfig: type({
        'branch?': type('string').describe('The branch to use for the build, if applicable.'),
        buildCommand: type('string').describe(
          'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
        ),
        repo: type('string')
          .and(/\S/)
          .describe('The repository URL to use for the build. Cannot be blank.'),
        'rootDir?': type('string').describe(
          'The root directory of the repository to use for the build, if applicable.',
        ),
        runtime:
          Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
      }),
      runCommand: type('string')
        .and(/\S/)
        .describe('The command to run the workflow. Cannot be blank.'),
      region: type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
        'Defaults to "oregon"',
      ),
      'autoDeployTrigger?': type("'commit' | 'off' | 'checksPass'").describe(
        'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
      ),
      'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
    }),
  )
  .output(
    type({
      id: 'string',
      name: 'string',
      ownerId: 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      buildConfig: Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
      runCommand: type('string').describe('Command to run the workflow.'),
      region: Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
      'environmentId?': 'string',
      'slug?': 'string',
      'autoDeployTrigger?':
        Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      'defaultVersionId?': type('string').describe(
        'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowId = os
  .route({
    method: 'GET',
    path: '/workflows/{workflowId}',
    tags: ['Workflows'],
    summary: 'Retrieve workflow',
    description: 'Retrieve the workflow service with the provided ID.',
    successDescription: 'Workflow details',
  })
  .input(type({ workflowId: type('string') }))
  .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowId = os
  .route({
    method: 'DELETE',
    path: '/workflows/{workflowId}',
    tags: ['Workflows'],
    summary: 'Delete workflow',
    description: 'Delete the workflow service with the provided ID.',
    successStatus: 204,
    successDescription: 'Workflow deleted',
  })
  .input(type({ workflowId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsWorkflowId = os
  .route({
    method: 'PATCH',
    path: '/workflows/{workflowId}',
    tags: ['Workflows'],
    summary: 'Update workflow',
    description: 'Update the workflow service with the provided ID.',
    successDescription: 'Workflow updated',
  })
  .input(
    type({
      workflowId: type('string'),
      'name?': type('string'),
      'buildConfig?': type({
        'branch?': type('string').describe('The branch to use for the build, if applicable.'),
        'buildCommand?': type('string').describe(
          'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
        ),
        'repo?': type('string')
          .and(/\S/)
          .describe('The repository URL to use for the build. Cannot be blank.'),
        'rootDir?': type('string').describe(
          'The root directory of the repository to use for the build, if applicable.',
        ),
        'runtime?': type("'elixir' | 'go' | 'node' | 'python' | 'ruby'").describe(
          'The runtime environment for the workflow (e.g., node, python, etc.).',
        ),
      }).describe(
        "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
      ),
      'runCommand?': type('string')
        .and(/\S/)
        .describe('The command to run the workflow. Cannot be blank.'),
      'autoDeployTrigger?':
        Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
    }),
  )
  .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
