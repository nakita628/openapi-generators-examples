import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssociateRepositoryResponseSchema,
  CodeCommitRepositorySchema,
  DescribeRepositoryAssociationResponseSchema,
  DisassociateRepositoryResponseSchema,
  EncryptionOptionSchema,
  KMSKeyIdSchema,
  ListRepositoryAssociationsResponseSchema,
  NameSchema,
  OwnerSchema,
  ProviderTypeSchema,
  RepositoryAssociationStateSchema,
  S3RepositorySchema,
  TagValueSchema,
  ThirdPartySourceRepositorySchema,
} from '../components'

export const getAssociations = os
  .route({
    method: 'GET',
    path: '/associations',
    description:
      'Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html">RepositoryAssociationSummary</a> objects that contain summary information about a repository association. You can filter the returned list by <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html#reviewer-Type-RepositoryAssociationSummary-ProviderType">ProviderType</a>, <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html#reviewer-Type-RepositoryAssociationSummary-Name">Name</a>, <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html#reviewer-Type-RepositoryAssociationSummary-State">State</a>, and <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociationSummary.html#reviewer-Type-RepositoryAssociationSummary-Owner">Owner</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ProviderType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ProviderTypeSchema).min(1).max(3),
        )
        .exactOptional(),
      State: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RepositoryAssociationStateSchema).min(1).max(5),
        )
        .exactOptional(),
      Name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NameSchema).min(1).max(3),
        )
        .exactOptional(),
      Owner: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(OwnerSchema).min(1).max(3),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().min(1).max(2048).exactOptional(),
    }),
  )
  .output(ListRepositoryAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssociations = os
  .route({
    method: 'POST',
    path: '/associations',
    description:
      '<p>Use to associate an Amazon Web Services CodeCommit repository or a repository managed by Amazon Web Services CodeStar Connections with Amazon CodeGuru Reviewer. When you associate a repository, CodeGuru Reviewer reviews source code changes in the repository\'s pull requests and provides automatic recommendations. You can view recommendations using the CodeGuru Reviewer console. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/recommendations.html">Recommendations in Amazon CodeGuru Reviewer</a> in the <i>Amazon CodeGuru Reviewer User Guide.</i> </p> <p>If you associate a CodeCommit or S3 repository, it must be in the same Amazon Web Services Region and Amazon Web Services account where its CodeGuru Reviewer code reviews are configured.</p> <p>Bitbucket and GitHub Enterprise Server repositories are managed by Amazon Web Services CodeStar Connections to connect to CodeGuru Reviewer. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/getting-started-associate-repository.html">Associate a repository</a> in the <i>Amazon CodeGuru Reviewer User Guide.</i> </p> <note> <p>You cannot use the CodeGuru Reviewer SDK or the Amazon Web Services CLI to associate a GitHub repository with Amazon CodeGuru Reviewer. To associate a GitHub repository, use the console. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/getting-started-with-guru.html">Getting started with CodeGuru Reviewer</a> in the <i>CodeGuru Reviewer User Guide.</i> </p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Repository: z
        .object({
          CodeCommit: z
            .intersection(
              CodeCommitRepositorySchema,
              z
                .any()
                .meta({
                  description: 'Information about an Amazon Web Services CodeCommit repository.',
                }),
            )
            .exactOptional(),
          Bitbucket: z
            .intersection(
              ThirdPartySourceRepositorySchema,
              z.any().meta({ description: ' Information about a Bitbucket repository. ' }),
            )
            .exactOptional(),
          GitHubEnterpriseServer: z
            .intersection(
              ThirdPartySourceRepositorySchema,
              z
                .any()
                .meta({ description: 'Information about a GitHub Enterprise Server repository.' }),
            )
            .exactOptional(),
          S3Bucket: S3RepositorySchema.exactOptional(),
        })
        .meta({
          description:
            'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
        }),
      ClientRequestToken: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
        })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        })
        .exactOptional(),
      KMSKeyDetails: z
        .object({
          KMSKeyId: z
            .intersection(
              KMSKeyIdSchema,
              z
                .any()
                .meta({
                  description:
                    'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
                }),
            )
            .exactOptional(),
          EncryptionOption: z
            .intersection(
              EncryptionOptionSchema,
              z
                .any()
                .meta({
                  description:
                    'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
        })
        .exactOptional(),
    }),
  )
  .output(AssociateRepositoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsAssociationArn = os
  .route({
    method: 'GET',
    path: '/associations/{AssociationArn}',
    description:
      'Returns a <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object that contains information about the requested repository association.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AssociationArn: z
        .string()
        .regex(
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .min(1)
        .max(1600),
    }),
  )
  .output(DescribeRepositoryAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssociationsAssociationArn = os
  .route({
    method: 'DELETE',
    path: '/associations/{AssociationArn}',
    description: 'Removes the association between Amazon CodeGuru Reviewer and a repository.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AssociationArn: z
        .string()
        .regex(
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .min(1)
        .max(1600),
    }),
  )
  .output(DisassociateRepositoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
