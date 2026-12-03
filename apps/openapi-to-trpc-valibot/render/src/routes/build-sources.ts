import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        name: v.optional(v.array(v.string())),
        ownerId: v.optional(v.array(v.string())),
        projectId: v.optional(v.string()),
        includePreviews: v.optional(v.boolean(), true),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
          cursor: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSources: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        name: v.string(),
        projectId: v.optional(v.string()),
        git: v.optional(
          v.object({
            branch: v.optional(v.string()),
            buildCommand: v.optional(v.string()),
            buildFilter: v.optional(
              v.lazy(
                () =>
                  Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
              ),
            ),
            dockerContext: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
                ),
              ),
            ),
            dockerfilePath: v.optional(v.string()),
            runtime: v.pipe(
              v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
              v.description(
                'Build runtime for the build source. Static sites are not supported for build sources.\n',
              ),
            ),
            registryCredentialId: v.optional(v.string()),
            region: v.pipe(
              v.optional(
                v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
                'oregon',
              ),
              v.description('Defaults to "oregon"'),
            ),
            repoUrl: v.optional(v.string()),
            rootDir: v.optional(v.string()),
          }),
        ),
        image: v.optional(
          v.object({
            ownerId: v.string(),
            registryCredentialId: v.optional(v.string()),
            imageUrl: v.string(),
          }),
        ),
        serviceIds: v.optional(v.array(v.string())),
        envVars: v.optional(
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
        ),
        secretFiles: v.optional(
          v.pipe(
            v.array(
              v.lazy(
                () =>
                  Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
              ),
            ),
            v.description(
              "Secret files for the build source's build. Only valid for `git` sources.\n",
            ),
          ),
        ),
        envGroupIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: Paths1buildSources1BuildSourceIdParameters0Schema,
        name: v.string(),
        ownerId: v.pipe(
          v.string(),
          v.description('ID of the workspace this build source belongs to.'),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the project this build source is scoped to, if any.'),
          ),
        ),
        git: v.optional(
          v.pipe(
            v.lazy(
              () => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit,
            ),
            v.description(
              'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
            ),
          ),
        ),
        image: v.optional(
          v.pipe(
            v.lazy(
              () => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage,
            ),
            v.description(
              'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
            ),
          ),
        ),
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
        serviceLinks: v.pipe(
          v.array(v.object({ id: v.string(), name: v.string() })),
          v.description('Services currently linked to this build source.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceId: t.procedure
    .input(v.object({ buildSourceId: v.string() }))
    .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceId: t.procedure
    .input(v.object({ buildSourceId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBuildSourcesBuildSourceId: t.procedure
    .input(
      v.object({
        buildSourceId: v.string(),
        name: v.optional(v.string()),
        git: v.optional(
          v.partial(
            v.object({
              branch: v.string(),
              buildCommand: v.string(),
              buildFilter: v.pipe(
                v.object({ paths: v.array(v.string()), ignoredPaths: v.array(v.string()) }),
                v.description(
                  'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
                ),
              ),
              dockerContext: v.pipe(
                v.string(),
                v.description(
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
                ),
              ),
              dockerfilePath: v.string(),
              runtime: v.pipe(
                v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
                v.description(
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
                ),
              ),
              registryCredentialId: v.pipe(
                v.string(),
                v.description(
                  'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                ),
              ),
              region: v.pipe(
                v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
                v.description(
                  'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
                ),
              ),
              repoUrl: v.string(),
              rootDir: v.string(),
            }),
          ),
        ),
        image: v.optional(
          v.pipe(
            v.partial(
              v.object({
                imageUrl: v.string(),
                registryCredentialId: v.pipe(
                  v.string(),
                  v.description(
                    'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                  ),
                ),
              }),
            ),
            v.description(
              "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
            ),
          ),
        ),
      }),
    )
    .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdBuilds: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          build:
            Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
          cursor: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSourcesBuildSourceIdBuilds: t.procedure
    .input(
      v.object({
        clearCache: v.pipe(
          v.optional(v.picklist(['clear', 'do_not_clear']), 'do_not_clear'),
          v.description(
            "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
          ),
        ),
        deploy: v.optional(
          v.object({
            serviceScope: v.pipe(
              v.picklist(['autodeploy_only', 'none', 'custom']),
              v.description(
                'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
              ),
            ),
            serviceIds: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
                ),
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.intersect([
        Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
        v.object({
          deploys: v.pipe(
            v.array(v.object({ serviceId: v.string(), deployId: v.string() })),
            v.description('The deploys that the build started, one for each service.'),
          ),
          skippedServices: v.pipe(
            v.array(
              v.object({
                serviceId: v.string(),
                reason: v.pipe(
                  v.picklist(['suspended', 'deploys_shut_off']),
                  v.description(
                    "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
                  ),
                ),
              }),
            ),
            v.description(
              'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
            ),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdBuildsBuildId: t.procedure
    .input(v.object({ buildId: v.string() }))
    .output(
      v.object({
        id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
        buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
        buildRun: v.optional(
          v.pipe(
            v.object({
              id: v.string(),
              status: v.optional(
                v.picklist(['created', 'inProgress', 'succeeded', 'failed', 'canceled', 'unknown']),
              ),
              buildStartedAt: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              buildFinishedAt: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              runtime: v.optional(
                v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
              ),
              commitId: v.optional(v.string()),
              commitUrl: v.optional(v.string()),
            }),
            v.description(
              'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
            ),
          ),
        ),
        image: v.optional(
          v.pipe(
            v.partial(
              v.object({
                imageVersionId: v.string(),
                SHA: v.string(),
                ref: v.string(),
                imageUrl: v.string(),
                registryCredentialId: v.string(),
              }),
            ),
            v.description(
              'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
            ),
          ),
        ),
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
        assetsDeletedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdEnvVars: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(EnvVarWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdEnvVars: t.procedure
    .input(Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema)
    .output(v.array(EnvVarWithCursorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(v.object({ envVarKey: v.string() }))
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(v.object({ envVarKey: v.string(), body: AddUpdateEnvVarInputSchema }))
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(v.object({ envVarKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdSecretFiles: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(SecretFileWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdSecretFiles: t.procedure
    .input(
      v.array(
        v.lazy(
          () =>
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        ),
      ),
    )
    .output(v.array(SecretFileWithCursorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(v.object({ envVarKey: v.string() }))
    .output(SecretFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(v.object({ envVarKey: v.string(), content: v.optional(v.string()) }))
    .output(SecretFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(v.object({ envVarKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: t.procedure
    .input(v.object({ envGroupId: v.string() }))
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: t.procedure
    .input(v.object({ envGroupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
