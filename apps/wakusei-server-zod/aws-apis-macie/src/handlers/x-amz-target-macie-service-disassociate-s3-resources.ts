import { os } from '@orpc/server'
import {
  DisassociateS3ResourcesRequestSchema,
  DisassociateS3ResourcesResultSchema,
} from '../components'

export const postXAmzTargetMacieServiceDisassociateS3Resources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.DisassociateS3Resources',
    description:
      "(Discontinued) Removes specified S3 resources from being monitored by Amazon Macie Classic. If <code>memberAccountId</code> isn't specified, the action removes specified S3 resources from Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action removes specified S3 resources from Macie Classic for the specified member account.",
    successDescription: 'Success',
  })
  .input(DisassociateS3ResourcesRequestSchema)
  .output(DisassociateS3ResourcesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
