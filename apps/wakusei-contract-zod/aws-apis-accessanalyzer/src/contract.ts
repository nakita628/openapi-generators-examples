import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CancelPolicyGenerationResponseSchema,
  ConfigurationSchema,
  CreateAccessPreviewResponseSchema,
  CreateAnalyzerResponseSchema,
  CriterionSchema,
  FindingIdSchema,
  GetAccessPreviewResponseSchema,
  GetAnalyzedResourceResponseSchema,
  GetAnalyzerResponseSchema,
  GetArchiveRuleResponseSchema,
  GetFindingResponseSchema,
  GetGeneratedPolicyResponseSchema,
  InlineArchiveRuleSchema,
  ListAccessPreviewFindingsResponseSchema,
  ListAccessPreviewsResponseSchema,
  ListAnalyzedResourcesResponseSchema,
  ListAnalyzersResponseSchema,
  ListArchiveRulesResponseSchema,
  ListFindingsResponseSchema,
  ListPolicyGenerationsResponseSchema,
  ListTagsForResourceResponseSchema,
  OrderBySchema,
  PrincipalArnSchema,
  RoleArnSchema,
  StartPolicyGenerationResponseSchema,
  StringSchema,
  TagResourceResponseSchema,
  TimestampSchema,
  TrailListSchema,
  UntagResourceResponseSchema,
  ValidatePolicyResponseSchema,
} from './components'

export const contract = {
  putArchiveRule: oc
    .route({
      method: 'PUT',
      path: '/archive-rule',
      description:
        'Retroactively applies the archive rule to existing findings that meet the archive rule criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({ description: 'The Amazon resource name (ARN) of the analyzer.' }),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the rule to apply.' }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    ),
  getPolicyGenerationJobId: oc
    .route({
      method: 'GET',
      path: '/policy/generation/{jobId}',
      description:
        'Retrieves the policy that was generated using <code>StartPolicyGeneration</code>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        jobId: z.string(),
        includeResourcePlaceholders: z.stringbool().exactOptional(),
        includeServiceLevelTemplate: z.stringbool().exactOptional(),
      }),
    )
    .output(GetGeneratedPolicyResponseSchema),
  putPolicyGenerationJobId: oc
    .route({
      method: 'PUT',
      path: '/policy/generation/{jobId}',
      description: 'Cancels the requested policy generation.',
      successDescription: 'Success',
    })
    .input(z.object({ jobId: z.string() }))
    .output(CancelPolicyGenerationResponseSchema),
  putAccessPreview: oc
    .route({
      method: 'PUT',
      path: '/access-preview',
      description:
        'Creates an access preview that allows you to preview IAM Access Analyzer findings for your resource before deploying resource permissions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
          }),
        configurations: z
          .record(z.string(), ConfigurationSchema)
          .meta({
            description:
              'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
          }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    )
    .output(CreateAccessPreviewResponseSchema),
  getAnalyzer: oc
    .route({
      method: 'GET',
      path: '/analyzer',
      description: 'Retrieves a list of analyzers.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['ACCOUNT', 'ORGANIZATION']).exactOptional(),
      }),
    )
    .output(ListAnalyzersResponseSchema),
  putAnalyzer: oc
    .route({
      method: 'PUT',
      path: '/analyzer',
      description: 'Creates an analyzer for your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the analyzer to create.' }),
        type: z
          .enum(['ACCOUNT', 'ORGANIZATION'])
          .meta({
            description:
              'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
          }),
        archiveRules: z
          .array(InlineArchiveRuleSchema)
          .meta({
            description:
              'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The tags to apply to the analyzer.' })
          .exactOptional(),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    )
    .output(CreateAnalyzerResponseSchema),
  getAnalyzerAnalyzerNameArchiveRule: oc
    .route({
      method: 'GET',
      path: '/analyzer/{analyzerName}/archive-rule',
      description: 'Retrieves a list of archive rules created for the specified analyzer.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(ListArchiveRulesResponseSchema),
  putAnalyzerAnalyzerNameArchiveRule: oc
    .route({
      method: 'PUT',
      path: '/analyzer/{analyzerName}/archive-rule',
      description:
        '<p>Creates an archive rule for the specified analyzer. Archive rules automatically archive new findings that meet the criteria you define when you create the rule.</p> <p>To learn about filter keys that you can use to create an archive rule, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a> in the <b>IAM User Guide</b>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the rule to create.' }),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({ description: 'The criteria for the rule.' }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    ),
  getAnalyzerAnalyzerName: oc
    .route({
      method: 'GET',
      path: '/analyzer/{analyzerName}',
      description: 'Retrieves information about the specified analyzer.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetAnalyzerResponseSchema),
  deleteAnalyzerAnalyzerName: oc
    .route({
      method: 'DELETE',
      path: '/analyzer/{analyzerName}',
      description:
        'Deletes the specified analyzer. When you delete an analyzer, IAM Access Analyzer is disabled for the account or organization in the current or specific Region. All findings that were generated by the analyzer are deleted. You cannot undo this action.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        clientToken: z.string().exactOptional(),
      }),
    ),
  getAnalyzerAnalyzerNameArchiveRuleRuleName: oc
    .route({
      method: 'GET',
      path: '/analyzer/{analyzerName}/archive-rule/{ruleName}',
      description:
        '<p>Retrieves information about an archive rule.</p> <p>To learn about filter keys that you can use to create an archive rule, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a> in the <b>IAM User Guide</b>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetArchiveRuleResponseSchema),
  putAnalyzerAnalyzerNameArchiveRuleRuleName: oc
    .route({
      method: 'PUT',
      path: '/analyzer/{analyzerName}/archive-rule/{ruleName}',
      description: 'Updates the criteria and values for the specified archive rule.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({
            description:
              'A filter to match for the rules to update. Only rules that match the filter are updated.',
          }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    ),
  deleteAnalyzerAnalyzerNameArchiveRuleRuleName: oc
    .route({
      method: 'DELETE',
      path: '/analyzer/{analyzerName}/archive-rule/{ruleName}',
      description: 'Deletes the specified archive rule.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        clientToken: z.string().exactOptional(),
      }),
    ),
  getAccessPreviewAccessPreviewIdAnalyzerArn: oc
    .route({
      method: 'GET',
      path: '/access-preview/{accessPreviewId}#analyzerArn',
      description: 'Retrieves information about an access preview for the specified analyzer.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        accessPreviewId: z
          .string()
          .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      }),
    )
    .output(GetAccessPreviewResponseSchema),
  getAnalyzedResourceAnalyzerArnResourceArn: oc
    .route({
      method: 'GET',
      path: '/analyzed-resource#analyzerArn&resourceArn',
      description: 'Retrieves information about a resource that was analyzed.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        resourceArn: z.string().regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
      }),
    )
    .output(GetAnalyzedResourceResponseSchema),
  getFindingIdAnalyzerArn: oc
    .route({
      method: 'GET',
      path: '/finding/{id}#analyzerArn',
      description: 'Retrieves information about the specified finding.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      }),
    )
    .output(GetFindingResponseSchema),
  postAccessPreviewAccessPreviewId: oc
    .route({
      method: 'POST',
      path: '/access-preview/{accessPreviewId}',
      description:
        'Retrieves a list of access preview findings generated by the specified access preview.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        accessPreviewId: z
          .string()
          .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
          }),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({ description: 'Criteria to filter the returned findings.' })
          .exactOptional(),
      }),
    )
    .output(ListAccessPreviewFindingsResponseSchema),
  getAccessPreviewAnalyzerArn: oc
    .route({
      method: 'GET',
      path: '/access-preview#analyzerArn',
      description: 'Retrieves a list of access previews for the specified analyzer.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(ListAccessPreviewsResponseSchema),
  postAnalyzedResource: oc
    .route({
      method: 'POST',
      path: '/analyzed-resource',
      description:
        'Retrieves a list of resources of the specified type that have been analyzed by the specified analyzer..',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
          }),
        resourceType: z
          .enum([
            'AWS::S3::Bucket',
            'AWS::IAM::Role',
            'AWS::SQS::Queue',
            'AWS::Lambda::Function',
            'AWS::Lambda::LayerVersion',
            'AWS::KMS::Key',
            'AWS::SecretsManager::Secret',
            'AWS::EFS::FileSystem',
            'AWS::EC2::Snapshot',
            'AWS::ECR::Repository',
            'AWS::RDS::DBSnapshot',
            'AWS::RDS::DBClusterSnapshot',
            'AWS::SNS::Topic',
          ])
          .meta({ description: 'The type of resource.' })
          .exactOptional(),
      }),
    )
    .output(ListAnalyzedResourcesResponseSchema),
  postFinding: oc
    .route({
      method: 'POST',
      path: '/finding',
      description:
        '<p>Retrieves a list of findings generated by the specified analyzer.</p> <p>To learn about filter keys that you can use to retrieve a list of findings, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a> in the <b>IAM User Guide</b>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
          }),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({ description: 'A filter to match for the findings to return.' })
          .exactOptional(),
        sort: z
          .object({
            attributeName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the attribute to sort on.' }),
              )
              .exactOptional(),
            orderBy: z
              .intersection(
                OrderBySchema,
                z.any().meta({ description: 'The sort order, ascending or descending.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The criteria used to sort.' })
          .exactOptional(),
      }),
    )
    .output(ListFindingsResponseSchema),
  putFinding: oc
    .route({
      method: 'PUT',
      path: '/finding',
      description: 'Updates the status for the specified findings.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
          }),
        status: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({
            description:
              'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
          }),
        ids: z
          .array(FindingIdSchema)
          .meta({ description: 'The IDs of the findings to update.' })
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .meta({ description: 'The ARN of the resource identified in the finding.' })
          .exactOptional(),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    ),
  getPolicyGeneration: oc
    .route({
      method: 'GET',
      path: '/policy/generation',
      description: 'Lists all of the policy generations requested in the last seven days.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        principalArn: z
          .string()
          .regex(/arn:[^:]*:iam::[^:]*:(role|user)\/.{1,576}/)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPolicyGenerationsResponseSchema),
  putPolicyGeneration: oc
    .route({
      method: 'PUT',
      path: '/policy/generation',
      description: 'Starts the policy generation request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        policyGenerationDetails: z
          .object({
            principalArn: z
              .intersection(
                PrincipalArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the IAM entity (user or role) for which you are generating a policy.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains the ARN details about the IAM entity for which the policy is generated.',
          }),
        cloudTrailDetails: z
          .object({
            trails: z
              .intersection(
                TrailListSchema,
                z
                  .any()
                  .meta({
                    description: 'A <code>Trail</code> object that contains settings for a trail.',
                  }),
              )
              .exactOptional(),
            accessRole: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
                  }),
              )
              .exactOptional(),
            startTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
                  }),
              )
              .exactOptional(),
            endTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about CloudTrail access.' })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(StartPolicyGenerationResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Retrieves a list of tags applied to the specified resource.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds a tag to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The tags to add to the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  postResourceScan: oc
    .route({
      method: 'POST',
      path: '/resource/scan',
      description: 'Immediately starts a scan of the policies applied to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
          }),
        resourceArn: z
          .string()
          .regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .meta({ description: 'The ARN of the resource to scan.' }),
        resourceOwnerAccount: z
          .string()
          .meta({
            description:
              'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
          })
          .exactOptional(),
      }),
    ),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes a tag from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postPolicyValidation: oc
    .route({
      method: 'POST',
      path: '/policy/validation',
      description:
        'Requests the validation of a policy and returns a list of findings. The findings help you identify issues and provide actionable recommendations to resolve the issue and enable you to author functional policies that meet security best practices. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        locale: z
          .enum(['DE', 'EN', 'ES', 'FR', 'IT', 'JA', 'KO', 'PT_BR', 'ZH_CN', 'ZH_TW'])
          .meta({ description: 'The locale to use for localizing the findings.' })
          .exactOptional(),
        policyDocument: z
          .string()
          .meta({ description: 'The JSON policy document to use as the content for the policy.' }),
        policyType: z
          .enum(['IDENTITY_POLICY', 'RESOURCE_POLICY', 'SERVICE_CONTROL_POLICY'])
          .meta({
            description:
              '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
          }),
        validatePolicyResourceType: z
          .enum([
            'AWS::S3::Bucket',
            'AWS::S3::AccessPoint',
            'AWS::S3::MultiRegionAccessPoint',
            'AWS::S3ObjectLambda::AccessPoint',
            'AWS::IAM::AssumeRolePolicyDocument',
          ])
          .meta({
            description:
              '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ValidatePolicyResponseSchema),
}
