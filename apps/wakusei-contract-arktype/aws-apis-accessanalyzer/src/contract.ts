import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe('The Amazon resource name (ARN) of the analyzer.'),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the rule to apply.'),
        'clientToken?': type('string').describe('A client token.'),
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
      type({
        jobId: type('string'),
        'includeResourcePlaceholders?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeServiceLevelTemplate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ jobId: type('string') }))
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
      type({
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
          ),
        configurations: type({ '[string]': ConfigurationSchema }).describe(
          'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
        ),
        'clientToken?': type('string').describe('A client token.'),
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
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type("'ACCOUNT' | 'ORGANIZATION'"),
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
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the analyzer to create.'),
        type: type("'ACCOUNT' | 'ORGANIZATION'").describe(
          'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
        ),
        'archiveRules?': type(InlineArchiveRuleSchema)
          .array()
          .describe(
            'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
          ),
        'tags?': type({ '[string]': StringSchema }).describe('The tags to apply to the analyzer.'),
        'clientToken?': type('string').describe('A client token.'),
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
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'nextToken?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the rule to create.'),
        filter: type({ '[string]': CriterionSchema }).describe('The criteria for the rule.'),
        'clientToken?': type('string').describe('A client token.'),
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
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string'),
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
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        filter: type({ '[string]': CriterionSchema }).describe(
          'A filter to match for the rules to update. Only rules that match the filter are updated.',
        ),
        'clientToken?': type('string').describe('A client token.'),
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
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string'),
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
      type({
        accessPreviewId: type('string').and(
          /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
        ),
        analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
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
      type({
        analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        resourceArn: type('string').and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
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
      type({
        id: type('string'),
        analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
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
      type({
        accessPreviewId: type('string').and(
          /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
        ),
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
          ),
        'filter?': type({ '[string]': CriterionSchema }).describe(
          'Criteria to filter the returned findings.',
        ),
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
      type({
        analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        'nextToken?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
          ),
        'resourceType?': type(
          "'AWS::S3::Bucket' | 'AWS::IAM::Role' | 'AWS::SQS::Queue' | 'AWS::Lambda::Function' | 'AWS::Lambda::LayerVersion' | 'AWS::KMS::Key' | 'AWS::SecretsManager::Secret' | 'AWS::EFS::FileSystem' | 'AWS::EC2::Snapshot' | 'AWS::ECR::Repository' | 'AWS::RDS::DBSnapshot' | 'AWS::RDS::DBClusterSnapshot' | 'AWS::SNS::Topic'",
        ).describe('The type of resource.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
          ),
        'filter?': type({ '[string]': CriterionSchema }).describe(
          'A filter to match for the findings to return.',
        ),
        'sort?': type({
          'attributeName?': type(StringSchema).and(
            type('unknown').describe('The name of the attribute to sort on.'),
          ),
          'orderBy?': type(OrderBySchema).and(
            type('unknown').describe('The sort order, ascending or descending.'),
          ),
        }).describe('The criteria used to sort.'),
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
      type({
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
          ),
        status: type("'ACTIVE' | 'ARCHIVED'").describe(
          'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
        ),
        'ids?': type(FindingIdSchema).array().describe('The IDs of the findings to update.'),
        'resourceArn?': type('string')
          .and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .describe('The ARN of the resource identified in the finding.'),
        'clientToken?': type('string').describe('A client token.'),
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
      type({
        'principalArn?': type('string').and(/arn:[^:]*:iam::[^:]*:(role|user)\/.{1,576}/),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'nextToken?': type('string'),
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
      type({
        policyGenerationDetails: type({
          'principalArn?': type(PrincipalArnSchema).and(
            type('unknown').describe(
              'The ARN of the IAM entity (user or role) for which you are generating a policy.',
            ),
          ),
        }).describe(
          'Contains the ARN details about the IAM entity for which the policy is generated.',
        ),
        'cloudTrailDetails?': type({
          'trails?': type(TrailListSchema).and(
            type('unknown').describe(
              'A <code>Trail</code> object that contains settings for a trail.',
            ),
          ),
          'accessRole?': type(RoleArnSchema).and(
            type('unknown').describe(
              'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
            ),
          ),
          'startTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
            ),
          ),
          'endTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
            ),
          ),
        }).describe('Contains information about CloudTrail access.'),
        'clientToken?': type('string').describe(
          '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
        ),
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
    .input(type({ resourceArn: type('string') }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds a tag to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string'),
        tags: type({ '[string]': StringSchema }).describe('The tags to add to the resource.'),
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
      type({
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
          ),
        resourceArn: type('string')
          .and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .describe('The ARN of the resource to scan.'),
        'resourceOwnerAccount?': type('string').describe(
          'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
        ),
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
      type({
        resourceArn: type('string'),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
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
      type({
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'nextToken?': type('string'),
        'locale?': type(
          "'DE' | 'EN' | 'ES' | 'FR' | 'IT' | 'JA' | 'KO' | 'PT_BR' | 'ZH_CN' | 'ZH_TW'",
        ).describe('The locale to use for localizing the findings.'),
        policyDocument: type('string').describe(
          'The JSON policy document to use as the content for the policy.',
        ),
        policyType: type(
          "'IDENTITY_POLICY' | 'RESOURCE_POLICY' | 'SERVICE_CONTROL_POLICY'",
        ).describe(
          '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
        ),
        'validatePolicyResourceType?': type(
          "'AWS::S3::Bucket' | 'AWS::S3::AccessPoint' | 'AWS::S3::MultiRegionAccessPoint' | 'AWS::S3ObjectLambda::AccessPoint' | 'AWS::IAM::AssumeRolePolicyDocument'",
        ).describe(
          '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
        ),
      }),
    )
    .output(ValidatePolicyResponseSchema),
}
