import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const get20181031LayersLayerNameVersionsVersionNumberPolicy = os
  .route({
    method: 'GET',
    path: '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy',
    description:
      'Returns the permission policy for a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. For more information, see <a>AddLayerVersionPermission</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LayerName: v.pipe(
        v.string(),
        v.regex(
          /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      VersionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GetLayerVersionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20181031LayersLayerNameVersionsVersionNumberPolicy = os
  .route({
    method: 'POST',
    path: '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy',
    description:
      '<p>Adds permissions to the resource-based policy of a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. Use this action to grant layer usage permission to other accounts. You can grant permission to a single account, all accounts in an organization, or all Amazon Web Services accounts. </p> <p>To revoke permission, call <a>RemoveLayerVersionPermission</a> with the statement ID that you specified when you added it.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      LayerName: v.pipe(
        v.string(),
        v.regex(
          /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      VersionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      RevisionId: v.optional(v.string()),
      StatementId: v.pipe(
        v.pipe(v.string(), v.regex(/([a-zA-Z0-9-_]+)/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          'An identifier that distinguishes the policy from others on the same layer version.',
        ),
      ),
      Action: v.pipe(
        v.pipe(v.string(), v.regex(/lambda:GetLayerVersion/), v.maxCodePoints(22)),
        v.description(
          'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
        ),
      ),
      Principal: v.pipe(
        v.pipe(v.string(), v.regex(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/)),
        v.description(
          'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
        ),
      ),
      OrganizationId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/o-[a-z0-9]{10,32}/), v.maxCodePoints(34)),
          v.description(
            'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
          ),
        ),
      ),
    }),
  )
  .output(AddLayerVersionPermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20181031LayersLayerNameVersionsVersionNumber = os
  .route({
    method: 'GET',
    path: '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}',
    description:
      'Returns information about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>, with a link to download the layer archive that\'s valid for 10 minutes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LayerName: v.pipe(
        v.string(),
        v.regex(
          /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      VersionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GetLayerVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20181031LayersLayerNameVersionsVersionNumber = os
  .route({
    method: 'DELETE',
    path: '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}',
    description:
      'Deletes a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. Deleted versions can no longer be viewed or added to functions. To avoid breaking functions, a copy of the version remains in Lambda until no functions refer to it.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      LayerName: v.pipe(
        v.string(),
        v.regex(
          /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      VersionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20181031LayersFindLayerVersionArn = os
  .route({
    method: 'GET',
    path: '/2018-10-31/layers#find=LayerVersion&Arn',
    description:
      'Returns information about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>, with a link to download the layer archive that\'s valid for 10 minutes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Arn: v.pipe(
        v.string(),
        v.regex(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      find: v.literal('LayerVersion'),
    }),
  )
  .output(GetLayerVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20181031LayersLayerNameVersions = os
  .route({
    method: 'GET',
    path: '/2018-10-31/layers/{LayerName}/versions',
    description:
      'Lists the versions of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. Versions that have been deleted aren\'t listed. Specify a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime identifier</a> to list only versions that indicate that they\'re compatible with that runtime. Specify a compatible architecture to include only layer versions that are compatible with that architecture.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LayerName: v.pipe(
        v.string(),
        v.regex(
          /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      CompatibleRuntime: v.optional(
        v.picklist([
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
        ]),
      ),
      Marker: v.optional(v.string()),
      MaxItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      CompatibleArchitecture: v.optional(v.picklist(['x86_64', 'arm64'])),
    }),
  )
  .output(ListLayerVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20181031LayersLayerNameVersions = os
  .route({
    method: 'POST',
    path: '/2018-10-31/layers/{LayerName}/versions',
    description:
      '<p>Creates an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a> from a ZIP archive. Each time you call <code>PublishLayerVersion</code> with the same layer name, a new version is created.</p> <p>Add layers to your function with <a>CreateFunction</a> or <a>UpdateFunctionConfiguration</a>.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      LayerName: v.pipe(
        v.string(),
        v.regex(
          /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The description of the version.'),
        ),
      ),
      Content: v.pipe(
        v.partial(
          v.object({
            S3Bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('The Amazon S3 bucket of the layer archive.')),
            ]),
            S3Key: v.intersect([
              S3KeySchema,
              v.pipe(v.any(), v.description('The Amazon S3 key of the layer archive.')),
            ]),
            S3ObjectVersion: v.intersect([
              S3ObjectVersionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'For versioned objects, the version of the layer archive object to use.',
                ),
              ),
            ]),
            ZipFile: v.intersect([
              BlobSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
        ),
      ),
      CompatibleRuntimes: v.optional(
        v.pipe(
          v.pipe(v.array(RuntimeSchema), v.maxLength(15)),
          v.description(
            '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          ),
        ),
      ),
      LicenseInfo: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(512)),
          v.description(
            '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
          ),
        ),
      ),
      CompatibleArchitectures: v.optional(
        v.pipe(
          v.pipe(v.array(ArchitectureSchema), v.maxLength(2)),
          v.description(
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
          ),
        ),
      ),
    }),
  )
  .output(PublishLayerVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20181031Layers = os
  .route({
    method: 'GET',
    path: '/2018-10-31/layers',
    description:
      'Lists <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-layers.html">Lambda layers</a> and shows information about the latest version of each. Specify a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime identifier</a> to list only layers that indicate that they\'re compatible with that runtime. Specify a compatible architecture to include only layers that are compatible with that <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architecture</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CompatibleRuntime: v.optional(
        v.picklist([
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
        ]),
      ),
      Marker: v.optional(v.string()),
      MaxItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      CompatibleArchitecture: v.optional(v.picklist(['x86_64', 'arm64'])),
    }),
  )
  .output(ListLayersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20181031LayersLayerNameVersionsVersionNumberPolicyStatementId = os
  .route({
    method: 'DELETE',
    path: '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy/{StatementId}',
    description:
      'Removes a statement from the permissions policy for a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. For more information, see <a>AddLayerVersionPermission</a>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      LayerName: v.pipe(
        v.string(),
        v.regex(
          /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(140),
      ),
      VersionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      StatementId: v.pipe(
        v.string(),
        v.regex(/([a-zA-Z0-9-_]+)/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      RevisionId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
