import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const _20200422Router = t.router({
  get20200422CodeSigningConfigs: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z.int().min(1).max(10000).exactOptional(),
      }),
    )
    .output(ListCodeSigningConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200422CodeSigningConfigs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200422CodeSigningConfigsCodeSigningConfigArnFunctions: t.procedure
    .input(
      z.object({
        CodeSigningConfigArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .max(200),
        Marker: z.string().exactOptional(),
        MaxItems: z.int().min(1).max(10000).exactOptional(),
      }),
    )
    .output(ListFunctionsByCodeSigningConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
