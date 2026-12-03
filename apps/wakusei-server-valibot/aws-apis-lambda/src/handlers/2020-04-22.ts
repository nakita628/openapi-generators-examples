import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CodeSigningPolicySchema,
  CreateCodeSigningConfigResponseSchema,
  DeleteCodeSigningConfigResponseSchema,
  GetCodeSigningConfigResponseSchema,
  ListCodeSigningConfigsResponseSchema,
  ListFunctionsByCodeSigningConfigResponseSchema,
  SigningProfileVersionArnsSchema,
  UpdateCodeSigningConfigResponseSchema,
} from '../components'

export const get20200422CodeSigningConfigs = os
  .route({
    method: 'GET',
    path: '/2020-04-22/code-signing-configs/',
    description:
      'Returns a list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuring-codesigning.html">code signing configurations</a>. A request returns up to 10,000 configurations per call. You can use the <code>MaxItems</code> parameter to return fewer configurations per call. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Marker: v.optional(v.string()),
      MaxItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
      ),
    }),
  )
  .output(ListCodeSigningConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200422CodeSigningConfigs = os
  .route({
    method: 'POST',
    path: '/2020-04-22/code-signing-configs/',
    description:
      'Creates a code signing configuration. A <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">code signing configuration</a> defines a list of allowed signing profiles and defines the code-signing validation policy (action to be taken if deployment validation checks fail). ',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('Descriptive name for this code signing configuration.'),
        ),
      ),
      AllowedPublishers: v.pipe(
        v.partial(
          v.object({
            SigningProfileVersionArns: v.intersect([
              SigningProfileVersionArnsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
                ),
              ),
            ]),
          }),
        ),
        v.description('List of signing profiles that can sign a code package. '),
      ),
      CodeSigningPolicies: v.optional(
        v.pipe(
          v.partial(
            v.object({
              UntrustedArtifactOnDeployment: v.intersect([
                CodeSigningPolicySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
          ),
        ),
      ),
    }),
  )
  .output(CreateCodeSigningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200422CodeSigningConfigsCodeSigningConfigArn = os
  .route({
    method: 'GET',
    path: '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}',
    description: 'Returns information about the specified code signing configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CodeSigningConfigArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        ),
        v.maxCodePoints(200),
      ),
    }),
  )
  .output(GetCodeSigningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put20200422CodeSigningConfigsCodeSigningConfigArn = os
  .route({
    method: 'PUT',
    path: '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}',
    description:
      'Update the code signing configuration. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CodeSigningConfigArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        ),
        v.maxCodePoints(200),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('Descriptive name for this code signing configuration.'),
        ),
      ),
      AllowedPublishers: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SigningProfileVersionArns: v.intersect([
                SigningProfileVersionArnsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description('List of signing profiles that can sign a code package. '),
        ),
      ),
      CodeSigningPolicies: v.optional(
        v.pipe(
          v.partial(
            v.object({
              UntrustedArtifactOnDeployment: v.intersect([
                CodeSigningPolicySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateCodeSigningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200422CodeSigningConfigsCodeSigningConfigArn = os
  .route({
    method: 'DELETE',
    path: '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}',
    description:
      'Deletes the code signing configuration. You can delete the code signing configuration only if no function is using it. ',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      CodeSigningConfigArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        ),
        v.maxCodePoints(200),
      ),
    }),
  )
  .output(DeleteCodeSigningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200422CodeSigningConfigsCodeSigningConfigArnFunctions = os
  .route({
    method: 'GET',
    path: '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}/functions',
    description:
      'List the functions that use the specified code signing configuration. You can use this method prior to deleting a code signing configuration, to verify that no functions are using it.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CodeSigningConfigArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        ),
        v.maxCodePoints(200),
      ),
      Marker: v.optional(v.string()),
      MaxItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
      ),
    }),
  )
  .output(ListFunctionsByCodeSigningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
