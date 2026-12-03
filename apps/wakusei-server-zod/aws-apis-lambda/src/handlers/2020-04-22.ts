import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Marker: z.string().exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .exactOptional(),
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
    z.object({
      Description: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'Descriptive name for this code signing configuration.' })
        .exactOptional(),
      AllowedPublishers: z
        .object({
          SigningProfileVersionArns: z
            .intersection(
              SigningProfileVersionArnsSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'List of signing profiles that can sign a code package. ' }),
      CodeSigningPolicies: z
        .object({
          UntrustedArtifactOnDeployment: z
            .intersection(
              CodeSigningPolicySchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
        })
        .exactOptional(),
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
    z.object({
      CodeSigningConfigArn: z
        .string()
        .regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .max(200),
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
    z.object({
      CodeSigningConfigArn: z
        .string()
        .regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .max(200),
      Description: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'Descriptive name for this code signing configuration.' })
        .exactOptional(),
      AllowedPublishers: z
        .object({
          SigningProfileVersionArns: z
            .intersection(
              SigningProfileVersionArnsSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'List of signing profiles that can sign a code package. ' })
        .exactOptional(),
      CodeSigningPolicies: z
        .object({
          UntrustedArtifactOnDeployment: z
            .intersection(
              CodeSigningPolicySchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
        })
        .exactOptional(),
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
    z.object({
      CodeSigningConfigArn: z
        .string()
        .regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .max(200),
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
    z.object({
      CodeSigningConfigArn: z
        .string()
        .regex(
          /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
        )
        .max(200),
      Marker: z.string().exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .exactOptional(),
    }),
  )
  .output(ListFunctionsByCodeSigningConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
