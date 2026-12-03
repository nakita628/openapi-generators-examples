import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ownerId: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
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
      ),
    }),
  )
  .output(v.array(SandboxGroupWithCursorSchema))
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
    v.pipe(
      v.object({
        ownerId: v.pipe(
          v.string(),
          v.description('The ID of the workspace to create the sandbox group in.'),
          v.metadata({ examples: ['tea-cph1rs3idesc73a2b2mg'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description("The sandbox group's name. Must be unique within the workspace."),
          v.metadata({ examples: ['CI agents'] }),
        ),
        region: v.pipe(
          v.optional(v.string(), 'oregon'),
          v.description("The Render region where the group's sandboxes run. Defaults to `oregon`."),
          v.metadata({ examples: ['oregon'] }),
        ),
        environmentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
            ),
            v.metadata({ examples: ['evm-cph1rs3idesc73a2b2mg'] }),
          ),
        ),
      }),
      v.description('The sandbox group to create.'),
    ),
  )
  .output(
    v.pipe(
      v.object({
        id: Paths1sandboxesGetParameters1Schema,
        ownerId: v.pipe(
          v.string(),
          v.description('The ID of the workspace this group belongs to.'),
          v.metadata({ examples: ['tea-cph1rs3idesc73a2b2mg'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description("The sandbox group's name."),
          v.metadata({ examples: ['Default'] }),
        ),
        region: v.pipe(
          v.string(),
          v.description("The Render region where the group's sandboxes run."),
          v.metadata({ examples: ['oregon'] }),
        ),
        isDefault: v.pipe(
          v.boolean(),
          v.description(
            "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
            ),
          ),
        ),
        concurrencyLimit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
          ),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp when the sandbox group was created, in ISO 8601 format.'),
          v.metadata({ examples: ['2026-07-02T18:30:00Z'] }),
        ),
        updatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The timestamp when the sandbox group was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: ['2026-07-02T18:30:00Z'] }),
        ),
      }),
      v.description(
        'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
      ),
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
  .input(v.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }))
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
    v.object({
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      concurrencyLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
        ),
        v.metadata({ examples: [10] }),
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
    v.pipe(
      v.array(
        Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
      ),
      v.maxLength(25),
    ),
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
    v.pipe(
      v.object({
        id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
        domain: v.pipe(
          v.string(),
          v.description(
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
          ),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(5120)),
          v.description('The secret value to store, up to 5 KiB (5120 UTF-8 bytes).'),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether this credential is enabled for injection. Defaults to `true`.'),
        ),
        methods: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
            ),
          ),
        ),
        paths: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
            ),
          ),
        ),
        injection: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['header', 'basic', 'cookie', 'query']),
              v.description(
                'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
              ),
            ),
            name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
                ),
              ),
            ),
            template: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
                ),
                v.metadata({ examples: ['Bearer ${SECRET}'] }),
              ),
            ),
          }),
          v.description(
            'Settings for injecting the secret value into matching outbound HTTPS requests.',
          ),
        ),
      }),
      v.description(
        'The credential configuration to create, including request matching and injection settings.',
      ),
    ),
  )
  .output(
    v.pipe(
      v.object({
        id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
        domain: v.pipe(
          v.string(),
          v.description(
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
          ),
          v.metadata({ examples: ['api.render.com'] }),
        ),
        version: v.optional(
          v.lazy(
            () =>
              Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
          ),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether this credential is enabled for injection.'),
        ),
        methods: v.pipe(
          v.array(v.string()),
          v.description(
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
          ),
        ),
        paths: v.pipe(
          v.array(v.string()),
          v.description(
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
          ),
        ),
        injection: v.lazy(
          () =>
            Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
        ),
      }),
      v.description(
        'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
      ),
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
    v.object({
      credentialId: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
        v.description(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
        v.metadata({ examples: ['my-inference-key'] }),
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
    v.object({
      credentialId: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
        v.description(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
        v.metadata({ examples: ['my-inference-key'] }),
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
    v.object({
      credentialId: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
        v.description(
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        ),
        v.metadata({ examples: ['my-inference-key'] }),
      ),
      value: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(5120)),
          v.description(
            'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
          ),
        ),
      ),
      domain: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
          ),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether this credential is enabled for injection. Omit to preserve the current setting.',
          ),
        ),
      ),
      methods: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
          ),
        ),
      ),
      paths: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
          ),
        ),
      ),
      injection: v.optional(
        v.lazy(
          () =>
            Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
        ),
      ),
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
    v.array(
      v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description(
              'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
            ),
          ),
          updatedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp when this credential version was created, in ISO 8601 format.',
            ),
          ),
          updatedBy: v.pipe(
            v.string(),
            v.description(
              'The ID of the authenticated identity that created this credential version.',
            ),
          ),
          fingerprint: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/)),
            v.description(
              'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
            ),
          ),
          restoredFromVersionId: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
              v.description(
                'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
              ),
            ),
          ),
        }),
        v.description(
          'Metadata for a credential version. These endpoints do not return secret values.',
        ),
      ),
    ),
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
    v.pipe(
      v.object({
        versionId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description(
            'The ID of a retained credential version to restore as a new current version.',
          ),
        ),
      }),
      v.description('The retained credential version to restore.'),
    ),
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
    v.object({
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
      name: v.optional(v.string()),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.picklist(['pending', 'running', 'succeeded', 'failed']),
              v.description("The sandbox build's current status."),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.array(SandboxBuildWithCursorSchema))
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
    v.pipe(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
          ),
        ),
        sourceImage: v.pipe(
          v.string(),
          v.description('The container image to convert, specified by tag or digest.'),
          v.metadata({ examples: ['python:3.13'] }),
        ),
        registryCredential: v.optional(
          v.pipe(
            v.object({
              username: v.pipe(
                v.string(),
                v.description('The username used to authenticate with the image registry.'),
              ),
              password: v.pipe(
                v.string(),
                v.description('The password used to authenticate with the image registry.'),
              ),
            }),
            v.description(
              'Credentials used to pull `sourceImage` from a private registry for this build.',
            ),
          ),
        ),
      }),
      v.description('The source container image and settings for the sandbox build.'),
    ),
  )
  .output(
    v.pipe(
      v.object({
        id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
        sandboxGroupId: Paths1sandboxesGetParameters1Schema,
        name: v.pipe(
          v.string(),
          v.description(
            'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
          ),
        ),
        source: v.pipe(
          v.object({
            repository: v.pipe(
              v.string(),
              v.description('The registry and repository path containing the source image.'),
              v.metadata({ examples: ['docker.io/library'] }),
            ),
            image: v.pipe(
              v.string(),
              v.description('The name of the source image.'),
              v.metadata({ examples: ['python'] }),
            ),
            reference: v.pipe(
              v.string(),
              v.description('The tag or digest identifying the source image version.'),
              v.metadata({ examples: ['3.13'] }),
            ),
          }),
          v.description('The source container image used for this build.'),
        ),
        sourceDigest: v.pipe(
          v.string(),
          v.description('The digest of the source image converted by this build.'),
          v.metadata({ examples: ['sha256:c19d4a1...'] }),
        ),
        status: v.lazy(() => Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems),
        failureReason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
            ),
          ),
        ),
        failureCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
            ),
            v.metadata({ examples: ['image_pull_failed'] }),
          ),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp when the sandbox build was created, in ISO 8601 format.'),
        ),
        finishedAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
            ),
          ),
        ),
      }),
      v.description(
        'A build that converts a container image into an image that sandboxes can use.',
      ),
    ),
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
    v.object({
      buildId: v.pipe(
        v.pipe(v.string(), v.regex(/^sbb-[0-9a-v]{20}$/)),
        v.description('The ID of the sandbox build.'),
        v.metadata({ examples: ['sbb-cph1rs3idesc73a2b2mg'] }),
      ),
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
    v.object({
      buildId: v.pipe(
        v.pipe(v.string(), v.regex(/^sbb-[0-9a-v]{20}$/)),
        v.description('The ID of the sandbox build.'),
        v.metadata({ examples: ['sbb-cph1rs3idesc73a2b2mg'] }),
      ),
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
    v.object({
      ownerId: v.string(),
      name: v.optional(v.string()),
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
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.picklist(['creating', 'available', 'failed']),
              v.description("The snapshot's current status."),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.array(SandboxSnapshotWithCursorSchema))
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
    v.object({
      snapshotId: v.pipe(
        v.pipe(v.string(), v.regex(/^snp-[0-9a-v]{20}$/)),
        v.description('The ID of the sandbox snapshot.'),
        v.metadata({ examples: ['snp-cph1rs3idesc73a2b2mg'] }),
      ),
      ownerId: v.optional(v.string()),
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
    v.object({
      snapshotId: v.pipe(
        v.pipe(v.string(), v.regex(/^snp-[0-9a-v]{20}$/)),
        v.description('The ID of the sandbox snapshot.'),
        v.metadata({ examples: ['snp-cph1rs3idesc73a2b2mg'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
