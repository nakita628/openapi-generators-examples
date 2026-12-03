import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AnalysisTypesSchema,
  AssociateRepositoryResponseSchema,
  CodeCommitRepositorySchema,
  CreateCodeReviewResponseSchema,
  DescribeCodeReviewResponseSchema,
  DescribeRecommendationFeedbackResponseSchema,
  DescribeRepositoryAssociationResponseSchema,
  DisassociateRepositoryResponseSchema,
  EncryptionOptionSchema,
  JobStateSchema,
  KMSKeyIdSchema,
  ListCodeReviewsResponseSchema,
  ListRecommendationFeedbackResponseSchema,
  ListRecommendationsResponseSchema,
  ListRepositoryAssociationsResponseSchema,
  ListTagsForResourceResponseSchema,
  NameSchema,
  OwnerSchema,
  ProviderTypeSchema,
  PutRecommendationFeedbackResponseSchema,
  ReactionSchema,
  RecommendationIdSchema,
  RepositoryAnalysisSchema,
  RepositoryAssociationStateSchema,
  S3RepositorySchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  ThirdPartySourceRepositorySchema,
  UntagResourceResponseSchema,
  UserIdSchema,
} from './components'

export const contract = {
  getAssociations: oc
    .route({
      method: 'GET',
      path: '/associations',
      description:
        'Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html">RepositoryAssociationSummary</a> objects that contain summary information about a repository association. You can filter the returned list by <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html#reviewer-Type-RepositoryAssociationSummary-ProviderType">ProviderType</a>, <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html#reviewer-Type-RepositoryAssociationSummary-Name">Name</a>, <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html#reviewer-Type-RepositoryAssociationSummary-State">State</a>, and <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html#reviewer-Type-RepositoryAssociationSummary-Owner">Owner</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ProviderType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ProviderTypeSchema),
            v.minLength(1),
            v.maxLength(3),
          ),
        ),
        State: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RepositoryAssociationStateSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NameSchema),
            v.minLength(1),
            v.maxLength(3),
          ),
        ),
        Owner: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OwnerSchema),
            v.minLength(1),
            v.maxLength(3),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      }),
    )
    .output(ListRepositoryAssociationsResponseSchema),
  postAssociations: oc
    .route({
      method: 'POST',
      path: '/associations',
      description:
        '<p>Use to associate an Amazon Web Services CodeCommit repository or a repository managed by Amazon Web Services CodeStar Connections with Amazon CodeGuru Reviewer. When you associate a repository, CodeGuru Reviewer reviews source code changes in the repository\'s pull requests and provides automatic recommendations. You can view recommendations using the CodeGuru Reviewer console. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/recommendations.html">Recommendations in Amazon CodeGuru Reviewer</a> in the <i>Amazon CodeGuru Reviewer User Guide.</i> </p> <p>If you associate a CodeCommit or S3 repository, it must be in the same Amazon Web Services Region and Amazon Web Services account where its CodeGuru Reviewer code reviews are configured.</p> <p>Bitbucket and GitHub Enterprise Server repositories are managed by Amazon Web Services CodeStar Connections to connect to CodeGuru Reviewer. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/getting-started-associate-repository.html">Associate a repository</a> in the <i>Amazon CodeGuru Reviewer User Guide.</i> </p> <note> <p>You cannot use the CodeGuru Reviewer SDK or the Amazon Web Services CLI to associate a GitHub repository with Amazon CodeGuru Reviewer. To associate a GitHub repository, use the console. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/getting-started-with-guru.html">Getting started with CodeGuru Reviewer</a> in the <i>CodeGuru Reviewer User Guide.</i> </p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Repository: v.pipe(
          v.partial(
            v.object({
              CodeCommit: v.intersect([
                CodeCommitRepositorySchema,
                v.pipe(
                  v.any(),
                  v.description('Information about an Amazon Web Services CodeCommit repository.'),
                ),
              ]),
              Bitbucket: v.intersect([
                ThirdPartySourceRepositorySchema,
                v.pipe(v.any(), v.description(' Information about a Bitbucket repository. ')),
              ]),
              GitHubEnterpriseServer: v.intersect([
                ThirdPartySourceRepositorySchema,
                v.pipe(
                  v.any(),
                  v.description('Information about a GitHub Enterprise Server repository.'),
                ),
              ]),
              S3Bucket: S3RepositorySchema,
            }),
          ),
          v.description(
            'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
            ),
          ),
        ),
        KMSKeyDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                KMSKeyId: v.intersect([
                  KMSKeyIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
                    ),
                  ),
                ]),
                EncryptionOption: v.intersect([
                  EncryptionOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(AssociateRepositoryResponseSchema),
  postCodereviews: oc
    .route({
      method: 'POST',
      path: '/codereviews',
      description:
        'Use to create a code review with a <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReviewType.html">CodeReviewType</a> of <code>RepositoryAnalysis</code>. This type of code review analyzes all code under a specified branch in an associated repository. <code>PullRequest</code> code reviews are automatically triggered by a pull request.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]*/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
          ),
        ),
        RepositoryAssociationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
          ),
        ),
        Type: v.pipe(
          v.partial(
            v.object({
              RepositoryAnalysis: v.intersect([
                RepositoryAnalysisSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
                  ),
                ),
              ]),
              AnalysisTypes: v.intersect([
                AnalysisTypesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCodeReviewResponseSchema),
  getCodereviewsCodeReviewArn: oc
    .route({
      method: 'GET',
      path: '/codereviews/{CodeReviewArn}',
      description: 'Returns the metadata associated with the code review along with its status.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CodeReviewArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeCodeReviewResponseSchema),
  getFeedbackCodeReviewArnRecommendationId: oc
    .route({
      method: 'GET',
      path: '/feedback/{CodeReviewArn}#RecommendationId',
      description: 'Describes the customer feedback for a CodeGuru Reviewer recommendation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CodeReviewArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        RecommendationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        UserId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
      }),
    )
    .output(DescribeRecommendationFeedbackResponseSchema),
  getAssociationsAssociationArn: oc
    .route({
      method: 'GET',
      path: '/associations/{AssociationArn}',
      description:
        'Returns a <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object that contains information about the requested repository association.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AssociationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DescribeRepositoryAssociationResponseSchema),
  deleteAssociationsAssociationArn: oc
    .route({
      method: 'DELETE',
      path: '/associations/{AssociationArn}',
      description: 'Removes the association between Amazon CodeGuru Reviewer and a repository.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AssociationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(DisassociateRepositoryResponseSchema),
  getCodereviewsType: oc
    .route({
      method: 'GET',
      path: '/codereviews#Type',
      description: 'Lists all the code reviews that the customer has created in the past 90 days.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ProviderTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ProviderTypeSchema),
            v.minLength(1),
            v.maxLength(3),
          ),
        ),
        States: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(JobStateSchema),
            v.minLength(1),
            v.maxLength(3),
          ),
        ),
        RepositoryNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NameSchema),
            v.minLength(1),
            v.maxLength(100),
          ),
        ),
        Type: v.picklist(['PullRequest', 'RepositoryAnalysis']),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      }),
    )
    .output(ListCodeReviewsResponseSchema),
  getFeedbackCodeReviewArnRecommendationFeedback: oc
    .route({
      method: 'GET',
      path: '/feedback/{CodeReviewArn}/RecommendationFeedback',
      description:
        'Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RecommendationFeedbackSummary.html">RecommendationFeedbackSummary</a> objects that contain customer recommendation feedback for all CodeGuru Reviewer users.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CodeReviewArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        UserIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(UserIdSchema),
            v.minLength(1),
            v.maxLength(100),
          ),
        ),
        RecommendationIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RecommendationIdSchema),
            v.minLength(1),
            v.maxLength(100),
          ),
        ),
      }),
    )
    .output(ListRecommendationFeedbackResponseSchema),
  getCodereviewsCodeReviewArnRecommendations: oc
    .route({
      method: 'GET',
      path: '/codereviews/{CodeReviewArn}/Recommendations',
      description: 'Returns the list of all recommendations for a completed code review.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CodeReviewArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 300 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(300),
          ),
        ),
      }),
    )
    .output(ListRecommendationsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Returns the list of tags associated with an associated repository resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds one or more tags to an associated repository.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  putFeedback: oc
    .route({
      method: 'PUT',
      path: '/feedback',
      description:
        'Stores customer feedback for a CodeGuru Reviewer recommendation. When this API is called again with different reactions the previous feedback is overwritten.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CodeReviewArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
          ),
        ),
        RecommendationId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
          ),
        ),
        Reactions: v.pipe(
          v.pipe(v.array(ReactionSchema), v.minLength(0), v.maxLength(1)),
          v.description(
            'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
          ),
        ),
      }),
    )
    .output(PutRecommendationFeedbackResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes a tag from an associated repository.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
