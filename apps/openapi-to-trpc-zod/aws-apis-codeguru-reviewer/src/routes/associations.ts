import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const associationsRouter = t.router({
  getAssociations: t.procedure
    .input(
      z.object({
        ProviderType: z.array(ProviderTypeSchema).min(1).max(3).exactOptional(),
        State: z.array(RepositoryAssociationStateSchema).min(1).max(5).exactOptional(),
        Name: z.array(NameSchema).min(1).max(3).exactOptional(),
        Owner: z.array(OwnerSchema).min(1).max(3).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        NextToken: z.string().min(1).max(2048).exactOptional(),
      }),
    )
    .output(ListRepositoryAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssociations: t.procedure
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
                  .meta({
                    description: 'Information about a GitHub Enterprise Server repository.',
                  }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsAssociationArn: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssociationsAssociationArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
