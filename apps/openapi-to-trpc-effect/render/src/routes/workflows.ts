import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { WorkflowWithCursorSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowID: Schema.optionalKey(Schema.Array(Schema.String)),
          environmentId: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkflowWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          ownerId: Schema.String,
          buildConfig: Schema.Struct({
            branch: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The branch to use for the build, if applicable.',
              }),
            ),
            buildCommand: Schema.String.annotate({
              description:
                'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
            }),
            repo: Schema.String.check(Schema.isPattern(/\S/)).annotate({
              description: 'The repository URL to use for the build. Cannot be blank.',
            }),
            rootDir: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The root directory of the repository to use for the build, if applicable.',
              }),
            ),
            runtime: Schema.suspend(
              () =>
                Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
            ),
          }),
          runCommand: Schema.String.check(Schema.isPattern(/\S/)).annotate({
            description: 'The command to run the workflow. Cannot be blank.',
          }),
          region: Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('oregon')))
            .annotate({ description: 'Defaults to "oregon"' }),
          autoDeployTrigger: Schema.Literals(['commit', 'off', 'checksPass'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('commit')))
            .annotate({
              description:
                'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
            }),
          envVars: Schema.optionalKey(
            Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String,
          ownerId: Schema.String,
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          buildConfig: Schema.suspend(
            () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
          ),
          runCommand: Schema.String.annotate({ description: 'Command to run the workflow.' }),
          region: Schema.suspend(
            () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
          ),
          environmentId: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          autoDeployTrigger: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
            ),
          ),
          defaultVersionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Paths1workflowsPostResponses201ContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflowId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          buildConfig: Schema.optionalKey(
            Schema.Struct({
              branch: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The branch to use for the build, if applicable.',
                }),
              ),
              buildCommand: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
                }),
              ),
              repo: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/\S/)).annotate({
                  description: 'The repository URL to use for the build. Cannot be blank.',
                }),
              ),
              rootDir: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The root directory of the repository to use for the build, if applicable.',
                }),
              ),
              runtime: Schema.optionalKey(
                Schema.Literals(['elixir', 'go', 'node', 'python', 'ruby']).annotate({
                  description:
                    'The runtime environment for the workflow (e.g., node, python, etc.).',
                }),
              ),
            }).annotate({
              description:
                "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
            }),
          ),
          runCommand: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\S/)).annotate({
              description: 'The command to run the workflow. Cannot be blank.',
            }),
          ),
          autoDeployTrigger: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Paths1workflowsPostResponses201ContentApplication1jsonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
