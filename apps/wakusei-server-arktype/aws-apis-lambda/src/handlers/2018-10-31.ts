import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'RevisionId?': type('string'),
      StatementId: type('string')
        .and(/([a-zA-Z0-9-_]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'An identifier that distinguishes the policy from others on the same layer version.',
        ),
      Action: type('string')
        .and(/lambda:GetLayerVersion/)
        .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
        .describe(
          'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
        ),
      Principal: type('string')
        .and(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/)
        .describe(
          'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
        ),
      'OrganizationId?': type('string')
        .and(/o-[a-z0-9]{10,32}/)
        .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
        .describe(
          'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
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
    type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      Arn: type('string')
        .and(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      find: type("'LayerVersion'"),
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
    type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      'CompatibleRuntime?': type.enumerated(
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
      ),
      'Marker?': type('string'),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'CompatibleArchitecture?': type("'x86_64' | 'arm64'"),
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
    type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the version.'),
      Content: type({
        'S3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The Amazon S3 bucket of the layer archive.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('The Amazon S3 key of the layer archive.'),
        ),
        'S3ObjectVersion?': type(S3ObjectVersionSchema).and(
          type('unknown').describe(
            'For versioned objects, the version of the layer archive object to use.',
          ),
        ),
        'ZipFile?': type(BlobSchema).and(
          type('unknown').describe(
            'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
          ),
        ),
      }).describe(
        'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
      ),
      'CompatibleRuntimes?': type(type(RuntimeSchema).array())
        .and(type('unknown[] <= 15'))
        .describe(
          '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        ),
      'LicenseInfo?': type('string')
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
        ),
      'CompatibleArchitectures?': type(type(ArchitectureSchema).array())
        .and(type('unknown[] <= 2'))
        .describe(
          'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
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
    type({
      'CompatibleRuntime?': type.enumerated(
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
      ),
      'Marker?': type('string'),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'CompatibleArchitecture?': type("'x86_64' | 'arm64'"),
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
    type({
      LayerName: type('string')
        .and(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      VersionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      StatementId: type('string')
        .and(/([a-zA-Z0-9-_]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'RevisionId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
