import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AnalysisTypesSchema,
  CreateCodeReviewResponseSchema,
  DescribeCodeReviewResponseSchema,
  ListRecommendationsResponseSchema,
  RepositoryAnalysisSchema,
} from '../components'

const t = initTRPC.create()

export const codereviewsRouter = t.router({
  postCodereviews: t.procedure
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
    .output(CreateCodeReviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCodereviewsCodeReviewArn: t.procedure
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
    .output(DescribeCodeReviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCodereviewsCodeReviewArnRecommendations: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300))),
        CodeReviewArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(ListRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
