import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z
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
      ownerId: z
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
      workflowID: z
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
      environmentId: z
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
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(WorkflowWithCursorSchema))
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
    z.object({
      name: z.string(),
      ownerId: z.string(),
      buildConfig: z.object({
        branch: z
          .string()
          .meta({ description: 'The branch to use for the build, if applicable.' })
          .exactOptional(),
        buildCommand: z
          .string()
          .meta({
            description:
              'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          }),
        repo: z
          .string()
          .regex(/\S/)
          .meta({ description: 'The repository URL to use for the build. Cannot be blank.' }),
        rootDir: z
          .string()
          .meta({
            description:
              'The root directory of the repository to use for the build, if applicable.',
          })
          .exactOptional(),
        runtime: z.lazy(
          () =>
            Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
        ),
      }),
      runCommand: z
        .string()
        .regex(/\S/)
        .meta({ description: 'The command to run the workflow. Cannot be blank.' }),
      region: z
        .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
        .default('oregon')
        .meta({ description: 'Defaults to "oregon"' }),
      autoDeployTrigger: z
        .enum(['commit', 'off', 'checksPass'])
        .default('commit')
        .meta({
          description:
            'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
        })
        .exactOptional(),
      envVars:
        Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string(),
      name: z.string(),
      ownerId: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      updatedAt: z.iso.datetime({ offset: true }),
      buildConfig: z.lazy(
        () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
      ),
      runCommand: z.string().meta({ description: 'Command to run the workflow.' }),
      region: z.lazy(
        () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
      ),
      environmentId: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      autoDeployTrigger: z
        .lazy(
          () =>
            Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        )
        .exactOptional(),
      defaultVersionId: z
        .string()
        .meta({
          description:
            'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
        })
        .exactOptional(),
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
  .input(z.object({ workflowId: z.string() }))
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
  .input(z.object({ workflowId: z.string() }))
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
    z.object({
      workflowId: z.string(),
      name: z.string().exactOptional(),
      buildConfig: z
        .object({
          branch: z
            .string()
            .meta({ description: 'The branch to use for the build, if applicable.' })
            .exactOptional(),
          buildCommand: z
            .string()
            .meta({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            })
            .exactOptional(),
          repo: z
            .string()
            .regex(/\S/)
            .meta({ description: 'The repository URL to use for the build. Cannot be blank.' })
            .exactOptional(),
          rootDir: z
            .string()
            .meta({
              description:
                'The root directory of the repository to use for the build, if applicable.',
            })
            .exactOptional(),
          runtime: z
            .enum(['elixir', 'go', 'node', 'python', 'ruby'])
            .meta({
              description: 'The runtime environment for the workflow (e.g., node, python, etc.).',
            })
            .exactOptional(),
        })
        .meta({
          description:
            "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
        })
        .exactOptional(),
      runCommand: z
        .string()
        .regex(/\S/)
        .meta({ description: 'The command to run the workflow. Cannot be blank.' })
        .exactOptional(),
      autoDeployTrigger: z
        .lazy(
          () =>
            Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        )
        .exactOptional(),
    }),
  )
  .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
