import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const _20200422Router = t.router({
  get20200422CodeSigningConfigs: t.procedure
    .input(
      v.partial(
        v.object({
          Marker: v.string(),
          MaxItems: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
        }),
      ),
    )
    .output(ListCodeSigningConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200422CodeSigningConfigs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200422CodeSigningConfigsCodeSigningConfigArnFunctions: t.procedure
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
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000))),
      }),
    )
    .output(ListFunctionsByCodeSigningConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
