import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AWSAccountIdSchema,
  AssociateMemberAccountRequestSchema,
  AssociateS3ResourcesRequestSchema,
  AssociateS3ResourcesResultSchema,
  DisassociateMemberAccountRequestSchema,
  DisassociateS3ResourcesRequestSchema,
  DisassociateS3ResourcesResultSchema,
  ListMemberAccountsResultSchema,
  ListS3ResourcesResultSchema,
  UpdateS3ResourcesRequestSchema,
  UpdateS3ResourcesResultSchema,
} from './components'

export const contract = {
  postXAmzTargetMacieServiceAssociateMemberAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MacieService.AssociateMemberAccount',
      description:
        '(Discontinued) Associates a specified Amazon Web Services account with Amazon Macie Classic as a member account.',
      successDescription: 'Success',
    })
    .input(AssociateMemberAccountRequestSchema),
  postXAmzTargetMacieServiceAssociateS3Resources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MacieService.AssociateS3Resources',
      description:
        "(Discontinued) Associates specified S3 resources with Amazon Macie Classic for monitoring and data classification. If <code>memberAccountId</code> isn't specified, the action associates specified S3 resources with Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action associates specified S3 resources with Macie Classic for the specified member account.",
      successDescription: 'Success',
    })
    .input(AssociateS3ResourcesRequestSchema)
    .output(AssociateS3ResourcesResultSchema),
  postXAmzTargetMacieServiceDisassociateMemberAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MacieService.DisassociateMemberAccount',
      description: '(Discontinued) Removes the specified member account from Amazon Macie Classic.',
      successDescription: 'Success',
    })
    .input(DisassociateMemberAccountRequestSchema),
  postXAmzTargetMacieServiceDisassociateS3Resources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MacieService.DisassociateS3Resources',
      description:
        "(Discontinued) Removes specified S3 resources from being monitored by Amazon Macie Classic. If <code>memberAccountId</code> isn't specified, the action removes specified S3 resources from Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action removes specified S3 resources from Macie Classic for the specified member account.",
      successDescription: 'Success',
    })
    .input(DisassociateS3ResourcesRequestSchema)
    .output(DisassociateS3ResourcesResultSchema),
  postXAmzTargetMacieServiceListMemberAccounts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MacieService.ListMemberAccounts',
      description:
        '(Discontinued) Lists all Amazon Macie Classic member accounts for the current Macie Classic administrator account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListMemberAccountsResultSchema),
  postXAmzTargetMacieServiceListS3Resources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MacieService.ListS3Resources',
      description:
        "(Discontinued) Lists all the S3 resources associated with Amazon Macie Classic. If <code>memberAccountId</code> isn't specified, the action lists the S3 resources associated with Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action lists the S3 resources associated with Macie Classic for the specified member account. ",
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        memberAccountId: z
          .intersection(
            AWSAccountIdSchema,
            z
              .any()
              .meta({
                description:
                  '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListS3ResourcesResultSchema),
  postXAmzTargetMacieServiceUpdateS3Resources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MacieService.UpdateS3Resources',
      description:
        "(Discontinued) Updates the classification types for the specified S3 resources. If <code>memberAccountId</code> isn't specified, the action updates the classification types of the S3 resources associated with Amazon Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action updates the classification types of the S3 resources associated with Macie Classic for the specified member account.",
      successDescription: 'Success',
    })
    .input(UpdateS3ResourcesRequestSchema)
    .output(UpdateS3ResourcesResultSchema),
}
