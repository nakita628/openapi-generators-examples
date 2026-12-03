import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  SandboxSnapshotWithCursorSchema,
} from '../components'

export const getSandboxGroups = os
  .route({
    method: 'GET',
    path: '/sandbox-groups',
    tags: ['Sandboxes'],
    summary: 'List sandbox groups',
    description:
      "List sandbox groups in a workspace, newest first. Returns up to 20 groups by default, with a maximum of 100. To fetch the next page, pass the last result's cursor as `cursor`. Continue until the response is empty.\n",
  })
  .input(
    type({
      ownerId: type('string'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(type(SandboxGroupWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxGroups = os
  .route({
    method: 'POST',
    path: '/sandbox-groups',
    tags: ['Sandboxes'],
    summary: 'Create sandbox group',
    description: 'Create a sandbox group. The first group in a workspace becomes its default.',
    successStatus: 201,
    successDescription: 'Sandbox group created.',
  })
  .input(
    type({
      ownerId: type('string').describe('The ID of the workspace to create the sandbox group in.'),
      name: type('string').describe(
        "The sandbox group's name. Must be unique within the workspace.",
      ),
      'region?': type('string').describe(
        "The Render region where the group's sandboxes run. Defaults to `oregon`.",
      ),
      'environmentId?': type('string').describe(
        "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
      ),
    }).describe('The sandbox group to create.'),
  )
  .output(
    type({
      id: Paths1sandboxesGetParameters1Schema,
      ownerId: type('string').describe('The ID of the workspace this group belongs to.'),
      name: type('string').describe("The sandbox group's name."),
      region: type('string').describe("The Render region where the group's sandboxes run."),
      isDefault: type('boolean').describe(
        "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
      ),
      'environmentId?': type('string | null').describe(
        "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
      ),
      concurrencyLimit: type('number.integer >= 1').describe(
        "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the sandbox group was created, in ISO 8601 format.'),
      updatedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the sandbox group was last updated, in ISO 8601 format.'),
    }).describe(
      'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxGroupsSandboxGroupId = os
  .route({
    method: 'GET',
    path: '/sandbox-groups/{sandboxGroupId}',
    tags: ['Sandboxes'],
    summary: 'Retrieve sandbox group',
    description: 'Retrieve a sandbox group by ID.',
  })
  .input(type({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }))
  .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSandboxGroupsSandboxGroupId = os
  .route({
    method: 'PATCH',
    path: '/sandbox-groups/{sandboxGroupId}',
    tags: ['Sandboxes'],
    summary: 'Update sandbox group',
    description:
      "Update a sandbox group's concurrency limit. The response contains the effective limit after applying Render's limit for the workspace.\n",
    successDescription: 'Sandbox group updated.',
  })
  .input(
    type({
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      concurrencyLimit: type('number.integer >= 1').describe(
        "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
      ),
    }),
  )
  .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxGroupsSandboxGroupIdCredentials = os
  .route({
    method: 'GET',
    path: '/sandbox-groups/{sandboxGroupId}/credentials',
    tags: ['Sandboxes'],
    summary: 'List sandbox group credentials',
    description:
      'List credentials in the sandbox group, sorted by credential ID. Returns credential settings and metadata. These endpoints do not return secret values, including to admins.\n',
  })
  .output(
    type(
      type(
        Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
      ).array(),
    ).and(type('unknown[] <= 25')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxGroupsSandboxGroupIdCredentials = os
  .route({
    method: 'POST',
    path: '/sandbox-groups/{sandboxGroupId}/credentials',
    tags: ['Sandboxes'],
    summary: 'Create sandbox group credential',
    description:
      'Configure a credential for injection into matching outbound HTTPS requests from sandboxes in this group. Requires an admin. You assign the credential ID.\n\nEach group supports up to 25 credentials. Current credential settings and secret values have a combined serialized size limit of 200 KiB (204800 bytes). Render retains the current configuration and three distinct prior configurations per credential, with a total storage limit of 1 MiB including version metadata.\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n',
    successStatus: 201,
    successDescription: 'The credential configuration was saved.',
  })
  .input(
    type({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: type('string').describe(
        'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
      ),
      value: type('string')
        .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
        .describe('The secret value to store, up to 5 KiB (5120 UTF-8 bytes).'),
      'enabled?': type('boolean').describe(
        'Whether this credential is enabled for injection. Defaults to `true`.',
      ),
      'methods?': type('string[]').describe(
        'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
      ),
      'paths?': type('string[]').describe(
        'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
      ),
      injection: type({
        type: type("'header' | 'basic' | 'cookie' | 'query'").describe(
          'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
        ),
        'name?': type('string').describe(
          'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
        ),
        'template?': type('string').describe(
          'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
        ),
      }).describe('Settings for injecting the secret value into matching outbound HTTPS requests.'),
    }).describe(
      'The credential configuration to create, including request matching and injection settings.',
    ),
  )
  .output(
    type({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: type('string').describe(
        'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
      ),
      'version?':
        Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
      enabled: type('boolean').describe('Whether this credential is enabled for injection.'),
      methods: type('string[]').describe(
        'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
      ),
      paths: type('string[]').describe(
        'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
      ),
      injection:
        Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
    }).describe(
      'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialId = os
  .route({
    method: 'GET',
    path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
    tags: ['Sandboxes'],
    summary: 'Retrieve sandbox group credential',
    description:
      'Retrieve the settings and metadata for a credential in this sandbox group. These endpoints do not return secret values, including to admins.\n',
  })
  .input(
    type({
      credentialId: type('string')
        .and(/^[A-Za-z0-9._~-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
    }),
  )
  .output(
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSandboxGroupsSandboxGroupIdCredentialsCredentialId = os
  .route({
    method: 'DELETE',
    path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
    tags: ['Sandboxes'],
    summary: 'Delete sandbox group credential',
    description:
      'Delete a credential from the sandbox group. Requires an admin. Repeated delete requests are accepted, including if the credential is already absent.\n',
    successStatus: 202,
    successDescription: 'The credential deletion was accepted.',
  })
  .input(
    type({
      credentialId: type('string')
        .and(/^[A-Za-z0-9._~-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSandboxGroupsSandboxGroupIdCredentialsCredentialId = os
  .route({
    method: 'PATCH',
    path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}',
    tags: ['Sandboxes'],
    summary: 'Update sandbox group credential',
    description:
      'Update a credential. Developers can change `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nOmitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. An empty `methods` or `paths` list removes that filter. Providing `value` creates a new version. The combined serialized size of current credential settings and secret values in the group must remain within 200 KiB (204800 bytes).\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n',
    successDescription: 'The credential configuration was saved.',
  })
  .input(
    type({
      credentialId: type('string')
        .and(/^[A-Za-z0-9._~-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
      'value?': type('string')
        .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
        .describe(
          'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
        ),
      'domain?': type('string').describe(
        'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
      ),
      'enabled?': type('boolean').describe(
        'Whether this credential is enabled for injection. Omit to preserve the current setting.',
      ),
      'methods?': type('string[]').describe(
        'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
      ),
      'paths?': type('string[]').describe(
        'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
      ),
      'injection?':
        Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
    }),
  )
  .output(
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions = os
  .route({
    method: 'GET',
    path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}/versions',
    tags: ['Sandboxes'],
    summary: 'List sandbox credential versions',
    description:
      'List retained credential versions, newest version ID first. Versions with identical settings and secret values share a fingerprint.\n\nRender retains the current configuration and the three distinct prior configurations most recently active. When an older configuration is removed, all versions that refer to it are also removed. These endpoints do not return secret values.\n',
  })
  .output(
    type(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
          ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when this credential version was created, in ISO 8601 format.'),
        updatedBy: type('string').describe(
          'The ID of the authenticated identity that created this credential version.',
        ),
        fingerprint: type('string')
          .and(/^[0-9a-f]{64}$/)
          .describe(
            'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
          ),
        'restoredFromVersionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
          ),
      }).describe(
        'Metadata for a credential version. These endpoints do not return secret values.',
      ),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore = os
  .route({
    method: 'POST',
    path: '/sandbox-groups/{sandboxGroupId}/credentials/{credentialId}/restore',
    tags: ['Sandboxes'],
    summary: 'Restore sandbox credential configuration',
    description:
      'Restore a retained credential version, including its routing settings, injection settings, and secret value, as a new current version. Requires an admin.\n\nThe new version has a higher ID, records who restored it and when, and identifies the source in `restoredFromVersionId`. Its fingerprint matches the source version. Render retains the current configuration and the three distinct prior configurations most recently active. Removing an older configuration also removes all versions that refer to it.\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n\nThese endpoints do not return secret values.\n',
    successDescription: 'The credential configuration was saved.',
  })
  .input(
    type({
      versionId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe('The ID of a retained credential version to restore as a new current version.'),
    }).describe('The retained credential version to restore.'),
  )
  .output(
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxGroupsSandboxGroupIdBuilds = os
  .route({
    method: 'GET',
    path: '/sandbox-groups/{sandboxGroupId}/builds',
    tags: ['Sandboxes'],
    summary: 'List sandbox builds',
    description: 'List builds in a sandbox group, newest first.',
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
      'name?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'pending' | 'running' | 'succeeded' | 'failed'").describe(
              "The sandbox build's current status.",
            ),
          ).array(),
        ),
      ),
    }),
  )
  .output(type(SandboxBuildWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxGroupsSandboxGroupIdBuilds = os
  .route({
    method: 'POST',
    path: '/sandbox-groups/{sandboxGroupId}/builds',
    tags: ['Sandboxes'],
    summary: 'Create sandbox build',
    description:
      'Start converting an OCI container image into an image that sandboxes can use. New builds run asynchronously. Retrieve the build until its status is `succeeded` or `failed`. After it succeeds, provide its ID as `buildId` when creating a sandbox.\n\nIf the group already has a pending, running, or succeeded build for the same name and image digest, Render returns that build. Retrying a failed build starts a new build.\n',
    successStatus: 201,
    successDescription:
      'The build was created, or a matching build was returned. Conversion may still be in progress.',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
        ),
      sourceImage: type('string').describe(
        'The container image to convert, specified by tag or digest.',
      ),
      'registryCredential?': type({
        username: type('string').describe(
          'The username used to authenticate with the image registry.',
        ),
        password: type('string').describe(
          'The password used to authenticate with the image registry.',
        ),
      }).describe('Credentials used to pull `sourceImage` from a private registry for this build.'),
    }).describe('The source container image and settings for the sandbox build.'),
  )
  .output(
    type({
      id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      name: type('string').describe(
        'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
      ),
      source: type({
        repository: type('string').describe(
          'The registry and repository path containing the source image.',
        ),
        image: type('string').describe('The name of the source image.'),
        reference: type('string').describe(
          'The tag or digest identifying the source image version.',
        ),
      }).describe('The source container image used for this build.'),
      sourceDigest: type('string').describe(
        'The digest of the source image converted by this build.',
      ),
      status: Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems,
      'failureReason?': type('string | null').describe(
        'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
      ),
      'failureCode?': type('string | null').describe(
        'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the sandbox build was created, in ISO 8601 format.'),
      'finishedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
        ),
    }).describe('A build that converts a container image into an image that sandboxes can use.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxGroupsSandboxGroupIdBuildsBuildId = os
  .route({
    method: 'GET',
    path: '/sandbox-groups/{sandboxGroupId}/builds/{buildId}',
    tags: ['Sandboxes'],
    summary: 'Retrieve sandbox build',
    description: 'Retrieve a build by ID.',
  })
  .input(
    type({
      buildId: type('string')
        .and(/^sbb-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox build.'),
    }),
  )
  .output(Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSandboxGroupsSandboxGroupIdBuildsBuildId = os
  .route({
    method: 'DELETE',
    path: '/sandbox-groups/{sandboxGroupId}/builds/{buildId}',
    tags: ['Sandboxes'],
    summary: 'Delete sandbox build',
    description:
      'Delete a build of a sandbox image. The build no longer appears in lists and cannot be retrieved or used to create sandboxes, including by image name. Repeated requests to delete the build return HTTP 204.\n',
    successStatus: 204,
    successDescription: 'The build was deleted or was already deleted.',
  })
  .input(
    type({
      buildId: type('string')
        .and(/^sbb-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox build.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxGroupsSandboxGroupIdSnapshots = os
  .route({
    method: 'GET',
    path: '/sandbox-groups/{sandboxGroupId}/snapshots',
    tags: ['Sandboxes'],
    summary: 'List sandbox snapshots',
    description:
      'List snapshots in a sandbox group, newest first. Excludes expired and deleted snapshots.\n',
  })
  .input(
    type({
      ownerId: type('string'),
      'name?': type('string'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'creating' | 'available' | 'failed'").describe("The snapshot's current status."),
          ).array(),
        ),
      ),
    }),
  )
  .output(type(SandboxSnapshotWithCursorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/sandbox-groups/{sandboxGroupId}/snapshots/{snapshotId}',
    tags: ['Sandboxes'],
    summary: 'Retrieve sandbox snapshot',
    description: 'Retrieve a snapshot by ID.',
  })
  .input(
    type({
      snapshotId: type('string')
        .and(/^snp-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox snapshot.'),
      'ownerId?': type('string'),
    }),
  )
  .output(Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId = os
  .route({
    method: 'DELETE',
    path: '/sandbox-groups/{sandboxGroupId}/snapshots/{snapshotId}',
    tags: ['Sandboxes'],
    summary: 'Delete sandbox snapshot',
    description:
      'Delete a snapshot. Sandboxes created from it are not affected. Returns HTTP 204 if the snapshot is already deleted or expired.\n',
    successStatus: 204,
    successDescription: 'The snapshot was deleted, was already deleted, or has expired.',
  })
  .input(
    type({
      snapshotId: type('string')
        .and(/^snp-[0-9a-v]{20}$/)
        .describe('The ID of the sandbox snapshot.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
