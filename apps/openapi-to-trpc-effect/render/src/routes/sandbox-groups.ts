import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  SandboxSnapshotWithCursorSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxGroupsRouter = t.router({
  getSandboxGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxGroupWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String.annotate({
            description: 'The ID of the workspace to create the sandbox group in.',
            jsonSchemaExamples: ['tea-cph1rs3idesc73a2b2mg'],
          }),
          name: Schema.String.annotate({
            description: "The sandbox group's name. Must be unique within the workspace.",
            jsonSchemaExamples: ['CI agents'],
          }),
          region: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('oregon'))).annotate(
            {
              description:
                "The Render region where the group's sandboxes run. Defaults to `oregon`.",
              jsonSchemaExamples: ['oregon'],
            },
          ),
          environmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
              jsonSchemaExamples: ['evm-cph1rs3idesc73a2b2mg'],
            }),
          ),
        }).annotate({ description: 'The sandbox group to create.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1sandboxesGetParameters1Schema,
          ownerId: Schema.String.annotate({
            description: 'The ID of the workspace this group belongs to.',
            jsonSchemaExamples: ['tea-cph1rs3idesc73a2b2mg'],
          }),
          name: Schema.String.annotate({
            description: "The sandbox group's name.",
            jsonSchemaExamples: ['Default'],
          }),
          region: Schema.String.annotate({
            description: "The Render region where the group's sandboxes run.",
            jsonSchemaExamples: ['oregon'],
          }),
          isDefault: Schema.Boolean.annotate({
            description:
              "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
          }),
          environmentId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
            }),
          ),
          concurrencyLimit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({
            description:
              "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
          }),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp when the sandbox group was created, in ISO 8601 format.',
            jsonSchemaExamples: ['2026-07-02T18:30:00Z'],
          }),
          updatedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The timestamp when the sandbox group was last updated, in ISO 8601 format.',
            jsonSchemaExamples: ['2026-07-02T18:30:00Z'],
          }),
        }).annotate({
          description:
            'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSandboxGroupsSandboxGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxGroupId: Paths1sandboxesGetParameters1Schema,
          concurrencyLimit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({
            description:
              "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
            jsonSchemaExamples: [10],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentials: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
        ).check(Schema.isMaxLength(25)),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: Schema.String.annotate({
            description:
              'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
          }),
          value: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 5120, {
              expected: 'a string of at most 5120 characters',
            }),
          ).annotate({ description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).' }),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether this credential is enabled for injection. Defaults to `true`.',
          }),
          methods: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
            }),
          ),
          paths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
            }),
          ),
          injection: Schema.Struct({
            type: Schema.Literals(['header', 'basic', 'cookie', 'query']).annotate({
              description:
                'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
              }),
            ),
            template: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
                jsonSchemaExamples: ['Bearer ${SECRET}'],
              }),
            ),
          }).annotate({
            description:
              'Settings for injecting the secret value into matching outbound HTTPS requests.',
          }),
        }).annotate({
          description:
            'The credential configuration to create, including request matching and injection settings.',
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: Schema.String.annotate({
            description:
              'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
            jsonSchemaExamples: ['api.render.com'],
          }),
          version: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
            ),
          ),
          enabled: Schema.Boolean.annotate({
            description: 'Whether this credential is enabled for injection.',
          }),
          methods: Schema.Array(Schema.String).annotate({
            description:
              'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
          }),
          paths: Schema.Array(Schema.String).annotate({
            description:
              'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
          }),
          injection: Schema.suspend(
            () =>
              Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
          ),
        }).annotate({
          description:
            'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentialId: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            jsonSchemaExamples: ['my-inference-key'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentialId: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            jsonSchemaExamples: ['my-inference-key'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentialId: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            jsonSchemaExamples: ['my-inference-key'],
          }),
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5120, {
                expected: 'a string of at most 5120 characters',
              }),
            ).annotate({
              description:
                'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this credential is enabled for injection. Omit to preserve the current setting.',
            }),
          ),
          methods: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
            }),
          ),
          paths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
            }),
          ),
          injection: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
              }),
            updatedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The timestamp when this credential version was created, in ISO 8601 format.',
            }),
            updatedBy: Schema.String.annotate({
              description:
                'The ID of the authenticated identity that created this credential version.',
            }),
            fingerprint: Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/)).annotate({
              description:
                'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
            }),
            restoredFromVersionId: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                )
                .annotate({
                  description:
                    'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
                }),
            ),
          }).annotate({
            description:
              'Metadata for a credential version. These endpoints do not return secret values.',
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({
              description:
                'The ID of a retained credential version to restore as a new current version.',
            }),
        }).annotate({ description: 'The retained credential version to restore.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdBuilds: t.procedure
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
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['pending', 'running', 'succeeded', 'failed']).annotate({
                description: "The sandbox build's current status.",
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxBuildWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
          }),
          sourceImage: Schema.String.annotate({
            description: 'The container image to convert, specified by tag or digest.',
            jsonSchemaExamples: ['python:3.13'],
          }),
          registryCredential: Schema.optionalKey(
            Schema.Struct({
              username: Schema.String.annotate({
                description: 'The username used to authenticate with the image registry.',
              }),
              password: Schema.String.annotate({
                description: 'The password used to authenticate with the image registry.',
              }),
            }).annotate({
              description:
                'Credentials used to pull `sourceImage` from a private registry for this build.',
            }),
          ),
        }).annotate({
          description: 'The source container image and settings for the sandbox build.',
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
          sandboxGroupId: Paths1sandboxesGetParameters1Schema,
          name: Schema.String.annotate({
            description:
              'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
          }),
          source: Schema.Struct({
            repository: Schema.String.annotate({
              description: 'The registry and repository path containing the source image.',
              jsonSchemaExamples: ['docker.io/library'],
            }),
            image: Schema.String.annotate({
              description: 'The name of the source image.',
              jsonSchemaExamples: ['python'],
            }),
            reference: Schema.String.annotate({
              description: 'The tag or digest identifying the source image version.',
              jsonSchemaExamples: ['3.13'],
            }),
          }).annotate({ description: 'The source container image used for this build.' }),
          sourceDigest: Schema.String.annotate({
            description: 'The digest of the source image converted by this build.',
            jsonSchemaExamples: ['sha256:c19d4a1...'],
          }),
          status: Schema.suspend(
            () => Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems,
          ),
          failureReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
            }),
          ),
          failureCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
              jsonSchemaExamples: ['image_pull_failed'],
            }),
          ),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp when the sandbox build was created, in ISO 8601 format.',
          }),
          finishedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
            }),
          ),
        }).annotate({
          description:
            'A build that converts a container image into an image that sandboxes can use.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdBuildsBuildId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildId: Schema.String.check(Schema.isPattern(/^sbb-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox build.',
            jsonSchemaExamples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdBuildsBuildId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildId: Schema.String.check(Schema.isPattern(/^sbb-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox build.',
            jsonSchemaExamples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['creating', 'available', 'failed']).annotate({
                description: "The snapshot's current status.",
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxSnapshotWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snapshotId: Schema.String.check(Schema.isPattern(/^snp-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox snapshot.',
            jsonSchemaExamples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
          ownerId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snapshotId: Schema.String.check(Schema.isPattern(/^snp-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox snapshot.',
            jsonSchemaExamples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
