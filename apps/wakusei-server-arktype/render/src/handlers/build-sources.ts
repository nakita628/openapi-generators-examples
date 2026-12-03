import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EnvGroupSchema,
  EnvVarSchema,
  EnvVarWithCursorSchema,
  SecretFileSchema,
  SecretFileWithCursorSchema,
} from '../components'

export const getBuildSources = os
  .route({
    method: 'GET',
    path: '/build-sources',
    tags: ['Build Sources'],
    summary: 'List build sources',
    description:
      'List build sources matching the provided filters. If `ownerId` is\nomitted, returns build sources across every workspace you can view.\n',
    successDescription: 'Success',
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
      'projectId?': type('string'),
      'includePreviews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .output(
    type(
      type({
        buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
        cursor: 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuildSources = os
  .route({
    method: 'POST',
    path: '/build-sources',
    tags: ['Build Sources'],
    summary: 'Create a build source',
    description:
      'Create a build source that can be linked to one or more\nservices in the same workspace.\n\nExactly one of `git` or `image` must be set:\n- `git`: the build source is git-backed. The code is built in\n   the requested `region` (defaults to `oregon`).\n- `image`: the build source is image-backed. It points at an\n  existing image in an external registry; no build is performed.\n\n`envVars`, `secretFiles`, and `envGroupIds` set the build-time\nenvironment and are only valid for `git` sources; the request fails\nif any are provided with `image`.\n',
    successStatus: 201,
  })
  .input(
    type({
      ownerId: 'string',
      name: 'string',
      'projectId?': 'string',
      'git?': type({
        'branch?': 'string',
        'buildCommand?': 'string',
        'buildFilter?':
          Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
        'dockerContext?': type('string').describe(
          'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
        ),
        'dockerfilePath?': 'string',
        runtime: type("'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'").describe(
          'Build runtime for the build source. Static sites are not supported for build sources.\n',
        ),
        'registryCredentialId?': 'string',
        'region?': type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
          'Defaults to "oregon"',
        ),
        'repoUrl?': 'string',
        'rootDir?': 'string',
      }),
      'image?': type({ ownerId: 'string', 'registryCredentialId?': 'string', imageUrl: 'string' }),
      'serviceIds?': 'string[]',
      'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      'secretFiles?': type(
        Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      )
        .array()
        .describe("Secret files for the build source's build. Only valid for `git` sources.\n"),
      'envGroupIds?': type('string[]').describe(
        'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
      ),
    }),
  )
  .output(
    type({
      id: Paths1buildSources1BuildSourceIdParameters0Schema,
      name: 'string',
      ownerId: type('string').describe('ID of the workspace this build source belongs to.'),
      'projectId?': type('string').describe(
        'ID of the project this build source is scoped to, if any.',
      ),
      'git?': Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit.describe(
        'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
      ),
      'image?':
        Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage.describe(
          'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
        ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      serviceLinks: type(type({ id: 'string', name: 'string' }))
        .array()
        .describe('Services currently linked to this build source.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuildSourcesBuildSourceId = os
  .route({
    method: 'GET',
    path: '/build-sources/{buildSourceId}',
    tags: ['Build Sources'],
    summary: 'Retrieve a build source',
    description: 'Retrieve a shared build source by ID\n',
    successDescription: 'Success',
  })
  .input(type({ buildSourceId: type('string') }))
  .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBuildSourcesBuildSourceId = os
  .route({
    method: 'DELETE',
    path: '/build-sources/{buildSourceId}',
    tags: ['Build Sources'],
    summary: 'Delete a build source',
    description: 'Delete the build source with the provided ID.\n',
    successStatus: 204,
    successDescription: 'Build source deleted',
  })
  .input(type({ buildSourceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBuildSourcesBuildSourceId = os
  .route({
    method: 'PATCH',
    path: '/build-sources/{buildSourceId}',
    tags: ['Build Sources'],
    summary: 'Update a build source',
    description:
      "Update a shared build source. Each top-level field is a true patch,\nunset fields are left unchanged.\n\nSupplying `git` or `image` can change the build source's\nunderlying identity:\n- `image` on a git-backed build source switches it to image-backed\n- `git` on an image-backed build source switches it to git-backed\n- `git` on a build source that's already git-backed is a pure\n  patch onto the existing config\n",
    successDescription: 'Success',
  })
  .input(
    type({
      buildSourceId: type('string'),
      'name?': type('string'),
      'git?': type({
        'branch?': 'string',
        'buildCommand?': 'string',
        'buildFilter?': type({ paths: 'string[]', ignoredPaths: 'string[]' }).describe(
          'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
        ),
        'dockerContext?': type('string').describe(
          'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
        ),
        'dockerfilePath?': 'string',
        'runtime?': type(
          "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
        ).describe(
          'Build runtime for the build source. Static sites are not supported for build sources.\n',
        ),
        'registryCredentialId?': type('string').describe(
          'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
        ),
        'region?': type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
          'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
        ),
        'repoUrl?': 'string',
        'rootDir?': 'string',
      }),
      'image?': type({
        'imageUrl?': 'string',
        'registryCredentialId?': type('string').describe(
          'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
        ),
      }).describe(
        "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
      ),
    }),
  )
  .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuildSourcesBuildSourceIdBuilds = os
  .route({
    method: 'GET',
    path: '/build-sources/{buildSourceId}/builds',
    tags: ['Build Sources'],
    summary: 'List builds in a build source',
    description:
      "List builds in a build source, newest first. Pass the last item's\n`cursor` as the `cursor` parameter to fetch the next page.\n",
  })
  .input(
    type({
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
  .output(
    type(
      type({
        build:
          Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
        cursor: 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuildSourcesBuildSourceIdBuilds = os
  .route({
    method: 'POST',
    path: '/build-sources/{buildSourceId}/builds',
    tags: ['Build Sources'],
    summary: 'Trigger a build',
    description:
      'Start a new build of the build source at the current HEAD of its\nbranch, even if an up-to-date build already exists.\n\nBy default, all services linked to the build source with autodeploy enabled\nwill be deployed. Use `deploy.serviceScope` to override this and choose specific\nlinked services.\n\nUpdating a build source or its build-time environment (env vars,\nsecret files, env groups) with the REST API does not build it. Call\nthis endpoint after those changes to build them.\n\nOnly `git` build sources can be built.\n',
    successStatus: 201,
    successDescription: 'Build started',
  })
  .input(
    type({
      'clearCache?': type("'clear' | 'do_not_clear'").describe(
        "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
      ),
      'deploy?': type({
        serviceScope: type("'autodeploy_only' | 'none' | 'custom'").describe(
          'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
        ),
        'serviceIds?': type('string[]').describe(
          'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
        ),
      }),
    }),
  )
  .output(
    type(
      Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
    ).and(
      type({
        deploys: type(type({ serviceId: 'string', deployId: 'string' }))
          .array()
          .describe('The deploys that the build started, one for each service.'),
        skippedServices: type(
          type({
            serviceId: 'string',
            reason: type("'suspended' | 'deploys_shut_off'").describe(
              "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
            ),
          }),
        )
          .array()
          .describe(
            'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
          ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuildSourcesBuildSourceIdBuildsBuildId = os
  .route({
    method: 'GET',
    path: '/build-sources/{buildSourceId}/builds/{buildId}',
    tags: ['Build Sources'],
    summary: 'Retrieve a build',
    description: 'Retrieve a build of a build source, including its status.\n',
  })
  .input(type({ buildId: type('string') }))
  .output(
    type({
      id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
      buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
      'buildRun?': type({
        id: 'string',
        'status?': "'created' | 'inProgress' | 'succeeded' | 'failed' | 'canceled' | 'unknown'",
        'buildStartedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'buildFinishedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'runtime?': "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
        'commitId?': 'string',
        'commitUrl?': 'string',
      }).describe(
        'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
      ),
      'image?': type({
        'imageVersionId?': 'string',
        'SHA?': 'string',
        'ref?': 'string',
        'imageUrl?': 'string',
        'registryCredentialId?': 'string',
      }).describe(
        'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'assetsDeletedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuildSourcesBuildSourceIdEnvVars = os
  .route({
    method: 'GET',
    path: '/build-sources/{buildSourceId}/env-vars',
    tags: ['Build Sources'],
    summary: 'List environment variables',
    description: 'List all environment variables for the build source with the provided ID.\n',
  })
  .input(
    type({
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
  .output(type(EnvVarWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBuildSourcesBuildSourceIdEnvVars = os
  .route({
    method: 'PUT',
    path: '/build-sources/{buildSourceId}/env-vars',
    tags: ['Build Sources'],
    summary: 'Update environment variables',
    description:
      'Replace all environment variables for a build source with the provided list of environment variables.',
  })
  .input(Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema)
  .output(type(EnvVarWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuildSourcesBuildSourceIdEnvVarsEnvVarKey = os
  .route({
    method: 'GET',
    path: '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
    tags: ['Build Sources'],
    summary: 'Retrieve environment variable',
    description:
      'Retrieve a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
  })
  .input(type({ envVarKey: type('string') }))
  .output(EnvVarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBuildSourcesBuildSourceIdEnvVarsEnvVarKey = os
  .route({
    method: 'PUT',
    path: '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
    tags: ['Build Sources'],
    summary: 'Add or update environment variable',
    description:
      'Add or update a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
  })
  .input(type({ envVarKey: type('string') }))
  .output(EnvVarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey = os
  .route({
    method: 'DELETE',
    path: '/build-sources/{buildSourceId}/env-vars/{envVarKey}',
    tags: ['Build Sources'],
    summary: 'Delete environment variable',
    description:
      'Delete a particular environment variable from a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
    successStatus: 204,
    successDescription: 'Environment variable deleted',
  })
  .input(type({ envVarKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuildSourcesBuildSourceIdSecretFiles = os
  .route({
    method: 'GET',
    path: '/build-sources/{buildSourceId}/secret-files',
    tags: ['Build Sources'],
    summary: 'List secret files',
    description: 'List all secret files for the build source with the provided ID.\n',
  })
  .input(
    type({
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
  .output(type(SecretFileWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBuildSourcesBuildSourceIdSecretFiles = os
  .route({
    method: 'PUT',
    path: '/build-sources/{buildSourceId}/secret-files',
    tags: ['Build Sources'],
    summary: 'Update secret files',
    description:
      "Replace all secret files for a build source with the provided list of secret files.\n\n**Any of the build source's existing secret files not included in this request will be deleted.**\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n",
  })
  .input(
    type(
      Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
    ).array(),
  )
  .output(type(SecretFileWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuildSourcesBuildSourceIdSecretFilesEnvVarKey = os
  .route({
    method: 'GET',
    path: '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
    tags: ['Build Sources'],
    summary: 'Retrieve secret file',
    description:
      'Retrieve a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
  })
  .input(type({ envVarKey: type('string') }))
  .output(SecretFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBuildSourcesBuildSourceIdSecretFilesEnvVarKey = os
  .route({
    method: 'PUT',
    path: '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
    tags: ['Build Sources'],
    summary: 'Add or update secret file',
    description:
      'Add or update a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
    successStatus: 201,
  })
  .input(type({ envVarKey: type('string'), 'content?': type('string') }))
  .output(SecretFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey = os
  .route({
    method: 'DELETE',
    path: '/build-sources/{buildSourceId}/secret-files/{envVarKey}',
    tags: ['Build Sources'],
    summary: 'Delete secret file',
    description:
      'Delete a particular secret file from a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
    successStatus: 204,
    successDescription: 'Secret file deleted',
  })
  .input(type({ envVarKey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId = os
  .route({
    method: 'POST',
    path: '/build-sources/{buildSourceId}/env-groups/{envGroupId}',
    tags: ['Build Sources'],
    summary: 'Link environment group',
    description:
      'Link a particular environment group to a particular build source.\n\nThe build source will have access to the environment variables and secret files in the group at build time.\n',
  })
  .input(type({ envGroupId: type('string') }))
  .output(EnvGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId = os
  .route({
    method: 'DELETE',
    path: '/build-sources/{buildSourceId}/env-groups/{envGroupId}',
    tags: ['Build Sources'],
    summary: 'Unlink environment group',
    description:
      'Unlink a particular environment group from a particular build source.\n\nThe build source will lose access to the environment variables and secret files in the group.\n',
    successStatus: 204,
    successDescription: 'environment group unlinked from build source',
  })
  .input(type({ envGroupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
