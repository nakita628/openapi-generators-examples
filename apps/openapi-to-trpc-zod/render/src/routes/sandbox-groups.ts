import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  SandboxSnapshotWithCursorSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxGroupsRouter = t.router({
  getSandboxGroups: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(z.array(SandboxGroupWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroups: t.procedure
    .input(
      z
        .object({
          ownerId: z
            .string()
            .meta({
              description: 'The ID of the workspace to create the sandbox group in.',
              examples: ['tea-cph1rs3idesc73a2b2mg'],
            }),
          name: z
            .string()
            .meta({
              description: "The sandbox group's name. Must be unique within the workspace.",
              examples: ['CI agents'],
            }),
          region: z
            .string()
            .default('oregon')
            .meta({
              description:
                "The Render region where the group's sandboxes run. Defaults to `oregon`.",
              examples: ['oregon'],
            })
            .exactOptional(),
          environmentId: z
            .string()
            .meta({
              description:
                "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
              examples: ['evm-cph1rs3idesc73a2b2mg'],
            })
            .exactOptional(),
        })
        .meta({ description: 'The sandbox group to create.' }),
    )
    .output(
      z
        .object({
          id: Paths1sandboxesGetParameters1Schema,
          ownerId: z
            .string()
            .meta({
              description: 'The ID of the workspace this group belongs to.',
              examples: ['tea-cph1rs3idesc73a2b2mg'],
            }),
          name: z
            .string()
            .meta({ description: "The sandbox group's name.", examples: ['Default'] }),
          region: z
            .string()
            .meta({
              description: "The Render region where the group's sandboxes run.",
              examples: ['oregon'],
            }),
          isDefault: z
            .boolean()
            .meta({
              description:
                "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
            }),
          environmentId: z
            .string()
            .nullable()
            .meta({
              description:
                "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
            })
            .exactOptional(),
          concurrencyLimit: z
            .int()
            .min(1)
            .meta({
              description:
                "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
            }),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The timestamp when the sandbox group was created, in ISO 8601 format.',
              examples: ['2026-07-02T18:30:00Z'],
            }),
          updatedAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp when the sandbox group was last updated, in ISO 8601 format.',
              examples: ['2026-07-02T18:30:00Z'],
            }),
        })
        .meta({
          description:
            'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupId: t.procedure
    .input(z.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }))
    .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSandboxGroupsSandboxGroupId: t.procedure
    .input(
      z.object({
        sandboxGroupId: Paths1sandboxesGetParameters1Schema,
        concurrencyLimit: z
          .int()
          .min(1)
          .meta({
            description:
              "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
            examples: [10],
          }),
      }),
    )
    .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentials: t.procedure
    .output(
      z
        .array(
          Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
        )
        .max(25),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdCredentials: t.procedure
    .input(
      z
        .object({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: z
            .string()
            .meta({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
            }),
          value: z
            .string()
            .max(5120)
            .meta({ description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).' }),
          enabled: z
            .boolean()
            .default(true)
            .meta({
              description: 'Whether this credential is enabled for injection. Defaults to `true`.',
            })
            .exactOptional(),
          methods: z
            .array(z.string())
            .meta({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
            })
            .exactOptional(),
          paths: z
            .array(z.string())
            .meta({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
            })
            .exactOptional(),
          injection: z
            .object({
              type: z
                .enum(['header', 'basic', 'cookie', 'query'])
                .meta({
                  description:
                    'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
                }),
              name: z
                .string()
                .meta({
                  description:
                    'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
                })
                .exactOptional(),
              template: z
                .string()
                .meta({
                  description:
                    'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
                  examples: ['Bearer ${SECRET}'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Settings for injecting the secret value into matching outbound HTTPS requests.',
            }),
        })
        .meta({
          description:
            'The credential configuration to create, including request matching and injection settings.',
        }),
    )
    .output(
      z
        .object({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: z
            .string()
            .meta({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
              examples: ['api.render.com'],
            }),
          version: z
            .lazy(
              () =>
                Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
            )
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Whether this credential is enabled for injection.' }),
          methods: z
            .array(z.string())
            .meta({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
            }),
          paths: z
            .array(z.string())
            .meta({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
            }),
          injection: z.lazy(
            () =>
              Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
          ),
        })
        .meta({
          description:
            'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
    .input(
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            examples: ['my-inference-key'],
          }),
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
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            examples: ['my-inference-key'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
    .input(
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            examples: ['my-inference-key'],
          }),
        value: z
          .string()
          .max(5120)
          .meta({
            description:
              'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({
            description:
              'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether this credential is enabled for injection. Omit to preserve the current setting.',
          })
          .exactOptional(),
        methods: z
          .array(z.string())
          .meta({
            description:
              'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
          })
          .exactOptional(),
        paths: z
          .array(z.string())
          .meta({
            description:
              'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
          })
          .exactOptional(),
        injection: z
          .lazy(
            () =>
              Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
          )
          .exactOptional(),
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
      z.array(
        z
          .object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n))
              .meta({
                description:
                  'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
              }),
            updatedAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp when this credential version was created, in ISO 8601 format.',
              }),
            updatedBy: z
              .string()
              .meta({
                description:
                  'The ID of the authenticated identity that created this credential version.',
              }),
            fingerprint: z
              .string()
              .regex(/^[0-9a-f]{64}$/)
              .meta({
                description:
                  'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
              }),
            restoredFromVersionId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n))
              .meta({
                description:
                  'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata for a credential version. These endpoints do not return secret values.',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore: t.procedure
    .input(
      z
        .object({
          versionId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({
              description:
                'The ID of a retained credential version to restore as a new current version.',
            }),
        })
        .meta({ description: 'The retained credential version to restore.' }),
    )
    .output(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdBuilds: t.procedure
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
        name: z.string().exactOptional(),
        status: z
          .array(
            z
              .enum(['pending', 'running', 'succeeded', 'failed'])
              .meta({ description: "The sandbox build's current status." }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxBuildWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdBuilds: t.procedure
    .input(
      z
        .object({
          name: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
            }),
          sourceImage: z
            .string()
            .meta({
              description: 'The container image to convert, specified by tag or digest.',
              examples: ['python:3.13'],
            }),
          registryCredential: z
            .object({
              username: z
                .string()
                .meta({
                  description: 'The username used to authenticate with the image registry.',
                }),
              password: z
                .string()
                .meta({
                  description: 'The password used to authenticate with the image registry.',
                }),
            })
            .meta({
              description:
                'Credentials used to pull `sourceImage` from a private registry for this build.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The source container image and settings for the sandbox build.' }),
    )
    .output(
      z
        .object({
          id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
          sandboxGroupId: Paths1sandboxesGetParameters1Schema,
          name: z
            .string()
            .meta({
              description:
                'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
            }),
          source: z
            .object({
              repository: z
                .string()
                .meta({
                  description: 'The registry and repository path containing the source image.',
                  examples: ['docker.io/library'],
                }),
              image: z
                .string()
                .meta({ description: 'The name of the source image.', examples: ['python'] }),
              reference: z
                .string()
                .meta({
                  description: 'The tag or digest identifying the source image version.',
                  examples: ['3.13'],
                }),
            })
            .meta({ description: 'The source container image used for this build.' }),
          sourceDigest: z
            .string()
            .meta({
              description: 'The digest of the source image converted by this build.',
              examples: ['sha256:c19d4a1...'],
            }),
          status: z.lazy(() => Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems),
          failureReason: z
            .string()
            .nullable()
            .meta({
              description:
                'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
            })
            .exactOptional(),
          failureCode: z
            .string()
            .nullable()
            .meta({
              description:
                'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
              examples: ['image_pull_failed'],
            })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The timestamp when the sandbox build was created, in ISO 8601 format.',
            }),
          finishedAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A build that converts a container image into an image that sandboxes can use.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdBuildsBuildId: t.procedure
    .input(
      z.object({
        buildId: z
          .string()
          .regex(/^sbb-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox build.',
            examples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
      }),
    )
    .output(Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdBuildsBuildId: t.procedure
    .input(
      z.object({
        buildId: z
          .string()
          .regex(/^sbb-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox build.',
            examples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdSnapshots: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        name: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        status: z
          .array(
            z
              .enum(['creating', 'available', 'failed'])
              .meta({ description: "The snapshot's current status." }),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxSnapshotWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: t.procedure
    .input(
      z.object({
        snapshotId: z
          .string()
          .regex(/^snp-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox snapshot.',
            examples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
        ownerId: z.string().exactOptional(),
      }),
    )
    .output(Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: t.procedure
    .input(
      z.object({
        snapshotId: z
          .string()
          .regex(/^snp-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox snapshot.',
            examples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
