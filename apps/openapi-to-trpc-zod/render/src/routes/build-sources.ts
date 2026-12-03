import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: z.array(z.string()).exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
        projectId: z.string().exactOptional(),
        includePreviews: z.boolean().default(true).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
          cursor: z.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSources: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        name: z.string(),
        projectId: z.string().exactOptional(),
        git: z
          .object({
            branch: z.string().exactOptional(),
            buildCommand: z.string().exactOptional(),
            buildFilter: z
              .lazy(
                () =>
                  Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
              )
              .exactOptional(),
            dockerContext: z
              .string()
              .meta({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
              })
              .exactOptional(),
            dockerfilePath: z.string().exactOptional(),
            runtime: z
              .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
              .meta({
                description:
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
              }),
            registryCredentialId: z.string().exactOptional(),
            region: z
              .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .default('oregon')
              .meta({ description: 'Defaults to "oregon"' })
              .exactOptional(),
            repoUrl: z.string().exactOptional(),
            rootDir: z.string().exactOptional(),
          })
          .exactOptional(),
        image: z
          .object({
            ownerId: z.string(),
            registryCredentialId: z.string().exactOptional(),
            imageUrl: z.string(),
          })
          .exactOptional(),
        serviceIds: z.array(z.string()).exactOptional(),
        envVars:
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
        secretFiles: z
          .array(
            z.lazy(
              () =>
                Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
            ),
          )
          .meta({
            description:
              "Secret files for the build source's build. Only valid for `git` sources.\n",
          })
          .exactOptional(),
        envGroupIds: z
          .array(z.string())
          .meta({
            description:
              'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: Paths1buildSources1BuildSourceIdParameters0Schema,
        name: z.string(),
        ownerId: z
          .string()
          .meta({ description: 'ID of the workspace this build source belongs to.' }),
        projectId: z
          .string()
          .meta({ description: 'ID of the project this build source is scoped to, if any.' })
          .exactOptional(),
        git: z
          .lazy(() => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit)
          .meta({
            description:
              'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
          })
          .exactOptional(),
        image: z
          .lazy(() => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage)
          .meta({
            description:
              'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
          })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        serviceLinks: z
          .array(z.object({ id: z.string(), name: z.string() }))
          .meta({ description: 'Services currently linked to this build source.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceId: t.procedure
    .input(z.object({ buildSourceId: z.string() }))
    .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceId: t.procedure
    .input(z.object({ buildSourceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBuildSourcesBuildSourceId: t.procedure
    .input(
      z.object({
        buildSourceId: z.string(),
        name: z.string().exactOptional(),
        git: z
          .object({
            branch: z.string().exactOptional(),
            buildCommand: z.string().exactOptional(),
            buildFilter: z
              .object({ paths: z.array(z.string()), ignoredPaths: z.array(z.string()) })
              .meta({
                description:
                  'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
              })
              .exactOptional(),
            dockerContext: z
              .string()
              .meta({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
              })
              .exactOptional(),
            dockerfilePath: z.string().exactOptional(),
            runtime: z
              .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
              .meta({
                description:
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
              })
              .exactOptional(),
            registryCredentialId: z
              .string()
              .meta({
                description:
                  'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
              })
              .exactOptional(),
            region: z
              .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .meta({
                description:
                  'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
              })
              .exactOptional(),
            repoUrl: z.string().exactOptional(),
            rootDir: z.string().exactOptional(),
          })
          .exactOptional(),
        image: z
          .object({
            imageUrl: z.string().exactOptional(),
            registryCredentialId: z
              .string()
              .meta({
                description:
                  'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
          })
          .exactOptional(),
      }),
    )
    .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdBuilds: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          build:
            Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
          cursor: z.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSourcesBuildSourceIdBuilds: t.procedure
    .input(
      z.object({
        clearCache: z
          .enum(['clear', 'do_not_clear'])
          .default('do_not_clear')
          .meta({
            description:
              "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
          })
          .exactOptional(),
        deploy: z
          .object({
            serviceScope: z
              .enum(['autodeploy_only', 'none', 'custom'])
              .meta({
                description:
                  'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
              }),
            serviceIds: z
              .array(z.string())
              .meta({
                description:
                  'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
        z.object({
          deploys: z
            .array(z.object({ serviceId: z.string(), deployId: z.string() }))
            .meta({ description: 'The deploys that the build started, one for each service.' }),
          skippedServices: z
            .array(
              z.object({
                serviceId: z.string(),
                reason: z
                  .enum(['suspended', 'deploys_shut_off'])
                  .meta({
                    description:
                      "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
                  }),
              }),
            )
            .meta({
              description:
                'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdBuildsBuildId: t.procedure
    .input(z.object({ buildId: z.string() }))
    .output(
      z.object({
        id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
        buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
        buildRun: z
          .object({
            id: z.string(),
            status: z
              .enum(['created', 'inProgress', 'succeeded', 'failed', 'canceled', 'unknown'])
              .exactOptional(),
            buildStartedAt: z.iso.datetime({ offset: true }).exactOptional(),
            buildFinishedAt: z.iso.datetime({ offset: true }).exactOptional(),
            runtime: z
              .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
              .exactOptional(),
            commitId: z.string().exactOptional(),
            commitUrl: z.string().exactOptional(),
          })
          .meta({
            description:
              'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
          })
          .exactOptional(),
        image: z
          .object({
            imageVersionId: z.string().exactOptional(),
            SHA: z.string().exactOptional(),
            ref: z.string().exactOptional(),
            imageUrl: z.string().exactOptional(),
            registryCredentialId: z.string().exactOptional(),
          })
          .meta({
            description:
              'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
          })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }),
        updatedAt: z.iso.datetime({ offset: true }),
        assetsDeletedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdEnvVars: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(EnvVarWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdEnvVars: t.procedure
    .input(Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema)
    .output(z.array(EnvVarWithCursorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(z.object({ envVarKey: z.string() }))
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(z.object({ envVarKey: z.string(), body: AddUpdateEnvVarInputSchema }))
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(z.object({ envVarKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdSecretFiles: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(SecretFileWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdSecretFiles: t.procedure
    .input(
      z.array(
        z.lazy(
          () =>
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        ),
      ),
    )
    .output(z.array(SecretFileWithCursorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(z.object({ envVarKey: z.string() }))
    .output(SecretFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(z.object({ envVarKey: z.string(), content: z.string().exactOptional() }))
    .output(SecretFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(z.object({ envVarKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: t.procedure
    .input(z.object({ envGroupId: z.string() }))
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: t.procedure
    .input(z.object({ envGroupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
