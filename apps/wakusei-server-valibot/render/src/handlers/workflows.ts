import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(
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
      ownerId: v.optional(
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
      workflowID: v.optional(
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
      environmentId: v.optional(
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
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(WorkflowWithCursorSchema))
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
    v.object({
      name: v.string(),
      ownerId: v.string(),
      buildConfig: v.object({
        branch: v.optional(
          v.pipe(v.string(), v.description('The branch to use for the build, if applicable.')),
        ),
        buildCommand: v.pipe(
          v.string(),
          v.description(
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          ),
        ),
        repo: v.pipe(
          v.pipe(v.string(), v.regex(/\S/)),
          v.description('The repository URL to use for the build. Cannot be blank.'),
        ),
        rootDir: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The root directory of the repository to use for the build, if applicable.',
            ),
          ),
        ),
        runtime: v.lazy(
          () =>
            Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
        ),
      }),
      runCommand: v.pipe(
        v.pipe(v.string(), v.regex(/\S/)),
        v.description('The command to run the workflow. Cannot be blank.'),
      ),
      region: v.pipe(
        v.optional(v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']), 'oregon'),
        v.description('Defaults to "oregon"'),
      ),
      autoDeployTrigger: v.pipe(
        v.optional(v.picklist(['commit', 'off', 'checksPass']), 'commit'),
        v.description(
          'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
        ),
      ),
      envVars: v.optional(
        Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      ),
    }),
  )
  .output(
    v.object({
      id: v.string(),
      name: v.string(),
      ownerId: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      buildConfig: v.lazy(
        () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
      ),
      runCommand: v.pipe(v.string(), v.description('Command to run the workflow.')),
      region: v.lazy(
        () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
      ),
      environmentId: v.optional(v.string()),
      slug: v.optional(v.string()),
      autoDeployTrigger: v.optional(
        v.lazy(
          () =>
            Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        ),
      ),
      defaultVersionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
          ),
        ),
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
  .input(v.object({ workflowId: v.string() }))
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
  .input(v.object({ workflowId: v.string() }))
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
    v.object({
      workflowId: v.string(),
      name: v.optional(v.string()),
      buildConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              branch: v.pipe(
                v.string(),
                v.description('The branch to use for the build, if applicable.'),
              ),
              buildCommand: v.pipe(
                v.string(),
                v.description(
                  'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
                ),
              ),
              repo: v.pipe(
                v.pipe(v.string(), v.regex(/\S/)),
                v.description('The repository URL to use for the build. Cannot be blank.'),
              ),
              rootDir: v.pipe(
                v.string(),
                v.description(
                  'The root directory of the repository to use for the build, if applicable.',
                ),
              ),
              runtime: v.pipe(
                v.picklist(['elixir', 'go', 'node', 'python', 'ruby']),
                v.description(
                  'The runtime environment for the workflow (e.g., node, python, etc.).',
                ),
              ),
            }),
          ),
          v.description(
            "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
          ),
        ),
      ),
      runCommand: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S/)),
          v.description('The command to run the workflow. Cannot be blank.'),
        ),
      ),
      autoDeployTrigger: v.optional(
        v.lazy(
          () =>
            Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        ),
      ),
    }),
  )
  .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
