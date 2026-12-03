import { os } from '@orpc/server'
import { CopyWorkspaceImageRequestSchema, CopyWorkspaceImageResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceCopyWorkspaceImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CopyWorkspaceImage',
    description:
      '<p>Copies the specified image from the specified Region to the current Region. For more information about copying images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/copy-custom-image.html"> Copy a Custom WorkSpaces Image</a>.</p> <p>In the China (Ningxia) Region, you can copy images only within the same Region.</p> <p>In Amazon Web Services GovCloud (US), to copy images to and from other Regions, contact Amazon Web Services Support.</p> <important> <p>Before copying a shared image, be sure to verify that it has been shared from the correct Amazon Web Services account. To determine if an image has been shared and to see the ID of the Amazon Web Services account that owns an image, use the <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html">DescribeWorkSpaceImages</a> and <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImagePermissions.html">DescribeWorkspaceImagePermissions</a> API operations. </p> </important>',
    successDescription: 'Success',
  })
  .input(CopyWorkspaceImageRequestSchema)
  .output(CopyWorkspaceImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
