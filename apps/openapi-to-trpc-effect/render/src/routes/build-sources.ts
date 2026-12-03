import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupSchema,
  EnvVarSchema,
  EnvVarWithCursorSchema,
  SecretFileSchema,
  SecretFileWithCursorSchema,
} from '../components'

const t = initTRPC.create()

export const buildSourcesRouter = t.router({
  getBuildSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          projectId: Schema.optionalKey(Schema.String),
          includePreviews: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
            cursor: Schema.String,
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          name: Schema.String,
          projectId: Schema.optionalKey(Schema.String),
          git: Schema.Struct({
            branch: Schema.optionalKey(Schema.String),
            buildCommand: Schema.optionalKey(Schema.String),
            buildFilter: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
              ),
            ),
            dockerContext: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
              }),
            ),
            dockerfilePath: Schema.optionalKey(Schema.String),
            runtime: Schema.Literals([
              'docker',
              'elixir',
              'go',
              'node',
              'python',
              'ruby',
              'rust',
            ]).annotate({
              description:
                'Build runtime for the build source. Static sites are not supported for build sources.\n',
            }),
            registryCredentialId: Schema.optionalKey(Schema.String),
            region: Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('oregon')))
              .annotate({ description: 'Defaults to "oregon"' }),
            repoUrl: Schema.optionalKey(Schema.String),
            rootDir: Schema.optionalKey(Schema.String),
          }),
          image: Schema.optionalKey(
            Schema.Struct({
              ownerId: Schema.String,
              registryCredentialId: Schema.optionalKey(Schema.String),
              imageUrl: Schema.String,
            }),
          ),
          serviceIds: Schema.optionalKey(Schema.Array(Schema.String)),
          envVars: Schema.optionalKey(
            Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
          ),
          secretFiles: Schema.optionalKey(
            Schema.Array(
              Schema.suspend(
                () =>
                  Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
              ),
            ).annotate({
              description:
                "Secret files for the build source's build. Only valid for `git` sources.\n",
            }),
          ),
          envGroupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1buildSources1BuildSourceIdParameters0Schema,
          name: Schema.String,
          ownerId: Schema.String.annotate({
            description: 'ID of the workspace this build source belongs to.',
          }),
          projectId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the project this build source is scoped to, if any.',
            }),
          ),
          git: Schema.optionalKey(
            Schema.suspend(
              () => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit,
            ).annotate({
              description:
                'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
            }),
          ),
          image: Schema.optionalKey(
            Schema.suspend(
              () => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage,
            ).annotate({
              description:
                'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
            }),
          ),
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
          serviceLinks: Schema.Array(
            Schema.Struct({ id: Schema.String, name: Schema.String }),
          ).annotate({ description: 'Services currently linked to this build source.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ buildSourceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ buildSourceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBuildSourcesBuildSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildSourceId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          git: Schema.optionalKey(
            Schema.Struct({
              branch: Schema.optionalKey(Schema.String),
              buildCommand: Schema.optionalKey(Schema.String),
              buildFilter: Schema.optionalKey(
                Schema.Struct({
                  paths: Schema.Array(Schema.String),
                  ignoredPaths: Schema.Array(Schema.String),
                }).annotate({
                  description:
                    'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
                }),
              ),
              dockerContext: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
                }),
              ),
              dockerfilePath: Schema.optionalKey(Schema.String),
              runtime: Schema.optionalKey(
                Schema.Literals([
                  'docker',
                  'elixir',
                  'go',
                  'node',
                  'python',
                  'ruby',
                  'rust',
                ]).annotate({
                  description:
                    'Build runtime for the build source. Static sites are not supported for build sources.\n',
                }),
              ),
              registryCredentialId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                }),
              ),
              region: Schema.optionalKey(
                Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']).annotate({
                  description:
                    'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
                }),
              ),
              repoUrl: Schema.optionalKey(Schema.String),
              rootDir: Schema.optionalKey(Schema.String),
            }),
          ),
          image: Schema.optionalKey(
            Schema.Struct({
              imageUrl: Schema.optionalKey(Schema.String),
              registryCredentialId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                }),
              ),
            }).annotate({
              description:
                "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            build:
              Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
            cursor: Schema.String,
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSourcesBuildSourceIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clearCache: Schema.Literals(['clear', 'do_not_clear'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('do_not_clear')))
            .annotate({
              description:
                "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
            }),
          deploy: Schema.optionalKey(
            Schema.Struct({
              serviceScope: Schema.Literals(['autodeploy_only', 'none', 'custom']).annotate({
                description:
                  'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
              }),
              serviceIds: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 =
            Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema
          const M1 = Schema.Struct({
            deploys: Schema.Array(
              Schema.Struct({ serviceId: Schema.String, deployId: Schema.String }),
            ).annotate({
              description: 'The deploys that the build started, one for each service.',
            }),
            skippedServices: Schema.Array(
              Schema.Struct({
                serviceId: Schema.String,
                reason: Schema.Literals(['suspended', 'deploys_shut_off']).annotate({
                  description:
                    "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
                }),
              }),
            ).annotate({
              description:
                'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
            }),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdBuildsBuildId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ buildId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
          buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
          buildRun: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String,
              status: Schema.optionalKey(
                Schema.Literals([
                  'created',
                  'inProgress',
                  'succeeded',
                  'failed',
                  'canceled',
                  'unknown',
                ]),
              ),
              buildStartedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              buildFinishedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              runtime: Schema.optionalKey(
                Schema.Literals(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
              ),
              commitId: Schema.optionalKey(Schema.String),
              commitUrl: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
            }),
          ),
          image: Schema.optionalKey(
            Schema.Struct({
              imageVersionId: Schema.optionalKey(Schema.String),
              SHA: Schema.optionalKey(Schema.String),
              ref: Schema.optionalKey(Schema.String),
              imageUrl: Schema.optionalKey(Schema.String),
              registryCredentialId: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
            }),
          ),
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
          assetsDeletedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdEnvVars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdEnvVars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarWithCursorSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ envVarKey: Schema.String, body: AddUpdateEnvVarInputSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdSecretFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(Schema.toStandardSchemaV1(Schema.Array(SecretFileWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdSecretFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.suspend(
            () =>
              Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SecretFileWithCursorSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(SecretFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ envVarKey: Schema.String, content: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecretFileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EnvGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
