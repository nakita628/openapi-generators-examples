import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddLayerVersionPermissionResponseSchema,
  ArchitectureSchema,
  BlobSchema,
  GetLayerVersionPolicyResponseSchema,
  GetLayerVersionResponseSchema,
  ListLayerVersionsResponseSchema,
  ListLayersResponseSchema,
  PublishLayerVersionResponseSchema,
  RuntimeSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
} from '../components'

const t = initTRPC.create()

export const _20181031Router = t.router({
  get20181031LayersLayerNameVersionsVersionNumberPolicy: t.procedure
    .input(
      z.object({
        LayerName: z
          .string()
          .regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .min(1)
          .max(140),
        VersionNumber: z.int(),
      }),
    )
    .output(GetLayerVersionPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20181031LayersLayerNameVersionsVersionNumberPolicy: t.procedure
    .input(
      z.object({
        LayerName: z
          .string()
          .regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .min(1)
          .max(140),
        VersionNumber: z.int(),
        RevisionId: z.string().exactOptional(),
        StatementId: z
          .string()
          .regex(/([a-zA-Z0-9-_]+)/)
          .min(1)
          .max(100)
          .meta({
            description:
              'An identifier that distinguishes the policy from others on the same layer version.',
          }),
        Action: z
          .string()
          .regex(/lambda:GetLayerVersion/)
          .max(22)
          .meta({
            description:
              'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
          }),
        Principal: z
          .string()
          .regex(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/)
          .meta({
            description:
              'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
          }),
        OrganizationId: z
          .string()
          .regex(/o-[a-z0-9]{10,32}/)
          .max(34)
          .meta({
            description:
              'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
          })
          .exactOptional(),
      }),
    )
    .output(AddLayerVersionPermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersLayerNameVersionsVersionNumber: t.procedure
    .input(
      z.object({
        LayerName: z
          .string()
          .regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .min(1)
          .max(140),
        VersionNumber: z.int(),
      }),
    )
    .output(GetLayerVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20181031LayersLayerNameVersionsVersionNumber: t.procedure
    .input(
      z.object({
        LayerName: z
          .string()
          .regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .min(1)
          .max(140),
        VersionNumber: z.int(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersFindLayerVersionArn: t.procedure
    .input(
      z.object({
        Arn: z
          .string()
          .regex(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/)
          .min(1)
          .max(140),
        find: z.literal('LayerVersion'),
      }),
    )
    .output(GetLayerVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersLayerNameVersions: t.procedure
    .input(
      z.object({
        CompatibleRuntime: z
          .enum([
            'nodejs',
            'nodejs4.3',
            'nodejs6.10',
            'nodejs8.10',
            'nodejs10.x',
            'nodejs12.x',
            'nodejs14.x',
            'nodejs16.x',
            'java8',
            'java8.al2',
            'java11',
            'python2.7',
            'python3.6',
            'python3.7',
            'python3.8',
            'python3.9',
            'dotnetcore1.0',
            'dotnetcore2.0',
            'dotnetcore2.1',
            'dotnetcore3.1',
            'dotnet6',
            'nodejs4.3-edge',
            'go1.x',
            'ruby2.5',
            'ruby2.7',
            'provided',
            'provided.al2',
            'nodejs18.x',
            'python3.10',
            'java17',
            'ruby3.2',
            'python3.11',
          ])
          .exactOptional(),
        LayerName: z
          .string()
          .regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .min(1)
          .max(140),
        Marker: z.string().exactOptional(),
        MaxItems: z.int().min(1).max(50).exactOptional(),
        CompatibleArchitecture: z.enum(['x86_64', 'arm64']).exactOptional(),
      }),
    )
    .output(ListLayerVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20181031LayersLayerNameVersions: t.procedure
    .input(
      z.object({
        LayerName: z
          .string()
          .regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .min(1)
          .max(140),
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'The description of the version.' })
          .exactOptional(),
        Content: z
          .object({
            S3Bucket: z
              .intersection(
                S3BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket of the layer archive.' }),
              )
              .exactOptional(),
            S3Key: z
              .intersection(
                S3KeySchema,
                z.any().meta({ description: 'The Amazon S3 key of the layer archive.' }),
              )
              .exactOptional(),
            S3ObjectVersion: z
              .intersection(
                S3ObjectVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'For versioned objects, the version of the layer archive object to use.',
                  }),
              )
              .exactOptional(),
            ZipFile: z
              .intersection(
                BlobSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
          }),
        CompatibleRuntimes: z
          .array(RuntimeSchema)
          .max(15)
          .meta({
            description:
              '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          })
          .exactOptional(),
        LicenseInfo: z
          .string()
          .max(512)
          .meta({
            description:
              '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
          })
          .exactOptional(),
        CompatibleArchitectures: z
          .array(ArchitectureSchema)
          .max(2)
          .meta({
            description:
              'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(PublishLayerVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031Layers: t.procedure
    .input(
      z.object({
        CompatibleRuntime: z
          .enum([
            'nodejs',
            'nodejs4.3',
            'nodejs6.10',
            'nodejs8.10',
            'nodejs10.x',
            'nodejs12.x',
            'nodejs14.x',
            'nodejs16.x',
            'java8',
            'java8.al2',
            'java11',
            'python2.7',
            'python3.6',
            'python3.7',
            'python3.8',
            'python3.9',
            'dotnetcore1.0',
            'dotnetcore2.0',
            'dotnetcore2.1',
            'dotnetcore3.1',
            'dotnet6',
            'nodejs4.3-edge',
            'go1.x',
            'ruby2.5',
            'ruby2.7',
            'provided',
            'provided.al2',
            'nodejs18.x',
            'python3.10',
            'java17',
            'ruby3.2',
            'python3.11',
          ])
          .exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z.int().min(1).max(50).exactOptional(),
        CompatibleArchitecture: z.enum(['x86_64', 'arm64']).exactOptional(),
      }),
    )
    .output(ListLayersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20181031LayersLayerNameVersionsVersionNumberPolicyStatementId: t.procedure
    .input(
      z.object({
        LayerName: z
          .string()
          .regex(
            /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
          )
          .min(1)
          .max(140),
        VersionNumber: z.int(),
        StatementId: z
          .string()
          .regex(/([a-zA-Z0-9-_]+)/)
          .min(1)
          .max(100),
        RevisionId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
