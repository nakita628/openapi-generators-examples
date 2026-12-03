import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  SandboxSnapshotWithCursorSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxGroupsRouter = t.router({
  getSandboxGroups: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(v.array(SandboxGroupWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroups: t.procedure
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
            v.description(
              "The Render region where the group's sandboxes run. Defaults to `oregon`.",
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupId: t.procedure
    .input(v.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }))
    .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSandboxGroupsSandboxGroupId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentials: t.procedure
    .output(
      v.pipe(
        v.array(
          Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
        ),
        v.maxLength(25),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdCredentials: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdBuilds: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
        name: v.optional(v.string()),
        status: v.optional(
          v.array(
            v.pipe(
              v.picklist(['pending', 'running', 'succeeded', 'failed']),
              v.description("The sandbox build's current status."),
            ),
          ),
        ),
      }),
    )
    .output(v.array(SandboxBuildWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdBuilds: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdBuildsBuildId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdBuildsBuildId: t.procedure
    .input(
      v.object({
        buildId: v.pipe(
          v.pipe(v.string(), v.regex(/^sbb-[0-9a-v]{20}$/)),
          v.description('The ID of the sandbox build.'),
          v.metadata({ examples: ['sbb-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdSnapshots: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        name: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
        status: v.optional(
          v.array(
            v.pipe(
              v.picklist(['creating', 'available', 'failed']),
              v.description("The snapshot's current status."),
            ),
          ),
        ),
      }),
    )
    .output(v.array(SandboxSnapshotWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        snapshotId: v.pipe(
          v.pipe(v.string(), v.regex(/^snp-[0-9a-v]{20}$/)),
          v.description('The ID of the sandbox snapshot.'),
          v.metadata({ examples: ['snp-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
