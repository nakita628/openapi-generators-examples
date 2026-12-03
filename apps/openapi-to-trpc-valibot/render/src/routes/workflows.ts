import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WorkflowWithCursorSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      v.object({
        name: v.optional(v.array(v.string())),
        ownerId: v.optional(v.array(v.string())),
        workflowID: v.optional(v.array(v.string())),
        environmentId: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(WorkflowWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflows: t.procedure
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
          v.optional(
            v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
            'oregon',
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure
    .input(v.object({ workflowId: v.string() }))
    .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(v.object({ workflowId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
