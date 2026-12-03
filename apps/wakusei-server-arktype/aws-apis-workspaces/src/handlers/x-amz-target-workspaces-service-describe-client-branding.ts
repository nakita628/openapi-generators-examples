import { os } from '@orpc/server'
import {
  DescribeClientBrandingRequestSchema,
  DescribeClientBrandingResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeClientBranding = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeClientBranding',
    description:
      '<p>Describes the specified client branding. Client branding allows you to customize the log in page of various device types for your users. You can add your company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <note> <p>Only device types that have branding information configured will be shown in the response.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeClientBrandingRequestSchema)
  .output(DescribeClientBrandingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
