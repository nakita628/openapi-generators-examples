import { os } from '@orpc/server'
import { AssociateS3ResourcesRequestSchema, AssociateS3ResourcesResultSchema } from '../components'

export const postXAmzTargetMacieServiceAssociateS3Resources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.AssociateS3Resources',
    description:
      "(Discontinued) Associates specified S3 resources with Amazon Macie Classic for monitoring and data classification. If <code>memberAccountId</code> isn't specified, the action associates specified S3 resources with Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action associates specified S3 resources with Macie Classic for the specified member account.",
    successDescription: 'Success',
  })
  .input(AssociateS3ResourcesRequestSchema)
  .output(AssociateS3ResourcesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
