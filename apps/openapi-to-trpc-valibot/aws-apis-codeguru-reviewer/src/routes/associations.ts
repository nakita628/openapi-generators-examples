import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          ProviderType: v.pipe(v.array(ProviderTypeSchema), v.minLength(1), v.maxLength(3)),
          State: v.pipe(v.array(RepositoryAssociationStateSchema), v.minLength(1), v.maxLength(5)),
          Name: v.pipe(v.array(NameSchema), v.minLength(1), v.maxLength(3)),
          Owner: v.pipe(v.array(OwnerSchema), v.minLength(1), v.maxLength(3)),
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          NextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        }),
      ),
    )
    .output(ListRepositoryAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssociations: t.procedure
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
    .output(AssociateRepositoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsAssociationArn: t.procedure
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
    .output(DescribeRepositoryAssociationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssociationsAssociationArn: t.procedure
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
    .output(DisassociateRepositoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
