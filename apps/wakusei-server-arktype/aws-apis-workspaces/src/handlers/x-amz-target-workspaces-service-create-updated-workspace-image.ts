import { os } from '@orpc/server'
import {
  CreateUpdatedWorkspaceImageRequestSchema,
  CreateUpdatedWorkspaceImageResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
    description:
      '<p>Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components.</p> <p>To determine which WorkSpace images need to be updated with the latest Amazon WorkSpaces requirements, use <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html"> DescribeWorkspaceImages</a>.</p> <note> <ul> <li> <p>Only Windows 10, Windows Server 2016, and Windows Server 2019 WorkSpace images can be programmatically updated at this time.</p> </li> <li> <p>Microsoft Windows updates and other application updates are not included in the update process.</p> </li> <li> <p>The source WorkSpace image is not deleted. You can delete the source image after you\'ve verified your new updated image and created a new bundle. </p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(CreateUpdatedWorkspaceImageRequestSchema)
  .output(CreateUpdatedWorkspaceImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
