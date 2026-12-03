import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AnalysisTypesSchema,
  CreateCodeReviewResponseSchema,
  DescribeCodeReviewResponseSchema,
  ListRecommendationsResponseSchema,
  RepositoryAnalysisSchema,
} from '../components'

export const postCodereviews = os
  .route({
    method: 'POST',
    path: '/codereviews',
    description:
      'Use to create a code review with a <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReviewType.html">CodeReviewType</a> of <code>RepositoryAnalysis</code>. This type of code review analyzes all code under a specified branch in an associated repository. <code>PullRequest</code> code reviews are automatically triggered by a pull request.',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/[a-zA-Z0-9-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
        ),
      RepositoryAssociationArn: type('string')
        .and(
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
        ),
      Type: type({
        'RepositoryAnalysis?': type(RepositoryAnalysisSchema).and(
          type('unknown').describe(
            'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
          ),
        ),
        'AnalysisTypes?': type(AnalysisTypesSchema).and(
          type('unknown').describe(
            'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
          ),
        ),
      }).describe(
        '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
      ),
      'ClientRequestToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
        ),
    }),
  )
  .output(CreateCodeReviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCodereviewsCodeReviewArn = os
  .route({
    method: 'GET',
    path: '/codereviews/{CodeReviewArn}',
    description: 'Returns the metadata associated with the code review along with its status.',
    successDescription: 'Success',
  })
  .input(
    type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    }),
  )
  .output(DescribeCodeReviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCodereviewsCodeReviewArnRecommendations = os
  .route({
    method: 'GET',
    path: '/codereviews/{CodeReviewArn}/Recommendations',
    description: 'Returns the list of all recommendations for a completed code review.',
    successDescription: 'Success',
  })
  .input(
    type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 300'),
    }),
  )
  .output(ListRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
