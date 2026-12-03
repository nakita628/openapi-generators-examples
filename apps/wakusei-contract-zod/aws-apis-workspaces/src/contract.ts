import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociateConnectionAliasRequestSchema,
  AssociateConnectionAliasResultSchema,
  AssociateIpGroupsRequestSchema,
  AssociateIpGroupsResultSchema,
  AuthorizeIpRulesRequestSchema,
  AuthorizeIpRulesResultSchema,
  BundleIdListSchema,
  BundleIdSchema,
  BundleOwnerSchema,
  CopyWorkspaceImageRequestSchema,
  CopyWorkspaceImageResultSchema,
  CreateConnectClientAddInRequestSchema,
  CreateConnectClientAddInResultSchema,
  CreateConnectionAliasRequestSchema,
  CreateConnectionAliasResultSchema,
  CreateIpGroupRequestSchema,
  CreateIpGroupResultSchema,
  CreateStandbyWorkspacesRequestSchema,
  CreateStandbyWorkspacesResultSchema,
  CreateTagsRequestSchema,
  CreateTagsResultSchema,
  CreateUpdatedWorkspaceImageRequestSchema,
  CreateUpdatedWorkspaceImageResultSchema,
  CreateWorkspaceBundleRequestSchema,
  CreateWorkspaceBundleResultSchema,
  CreateWorkspaceImageRequestSchema,
  CreateWorkspaceImageResultSchema,
  CreateWorkspacesRequestSchema,
  CreateWorkspacesResultSchema,
  DeleteClientBrandingRequestSchema,
  DeleteClientBrandingResultSchema,
  DeleteConnectClientAddInRequestSchema,
  DeleteConnectClientAddInResultSchema,
  DeleteConnectionAliasRequestSchema,
  DeleteConnectionAliasResultSchema,
  DeleteIpGroupRequestSchema,
  DeleteIpGroupResultSchema,
  DeleteTagsRequestSchema,
  DeleteTagsResultSchema,
  DeleteWorkspaceBundleRequestSchema,
  DeleteWorkspaceBundleResultSchema,
  DeleteWorkspaceImageRequestSchema,
  DeleteWorkspaceImageResultSchema,
  DeregisterWorkspaceDirectoryRequestSchema,
  DeregisterWorkspaceDirectoryResultSchema,
  DescribeAccountModificationsRequestSchema,
  DescribeAccountModificationsResultSchema,
  DescribeAccountRequestSchema,
  DescribeAccountResultSchema,
  DescribeClientBrandingRequestSchema,
  DescribeClientBrandingResultSchema,
  DescribeClientPropertiesRequestSchema,
  DescribeClientPropertiesResultSchema,
  DescribeConnectClientAddInsRequestSchema,
  DescribeConnectClientAddInsResultSchema,
  DescribeConnectionAliasPermissionsRequestSchema,
  DescribeConnectionAliasPermissionsResultSchema,
  DescribeConnectionAliasesRequestSchema,
  DescribeConnectionAliasesResultSchema,
  DescribeIpGroupsRequestSchema,
  DescribeIpGroupsResultSchema,
  DescribeTagsRequestSchema,
  DescribeTagsResultSchema,
  DescribeWorkspaceBundlesResultSchema,
  DescribeWorkspaceDirectoriesResultSchema,
  DescribeWorkspaceImagePermissionsRequestSchema,
  DescribeWorkspaceImagePermissionsResultSchema,
  DescribeWorkspaceImagesRequestSchema,
  DescribeWorkspaceImagesResultSchema,
  DescribeWorkspaceSnapshotsRequestSchema,
  DescribeWorkspaceSnapshotsResultSchema,
  DescribeWorkspacesConnectionStatusRequestSchema,
  DescribeWorkspacesConnectionStatusResultSchema,
  DescribeWorkspacesResultSchema,
  DirectoryIdListSchema,
  DirectoryIdSchema,
  DisassociateConnectionAliasRequestSchema,
  DisassociateConnectionAliasResultSchema,
  DisassociateIpGroupsRequestSchema,
  DisassociateIpGroupsResultSchema,
  ImportClientBrandingRequestSchema,
  ImportClientBrandingResultSchema,
  ImportWorkspaceImageRequestSchema,
  ImportWorkspaceImageResultSchema,
  LimitSchema,
  ListAvailableManagementCidrRangesRequestSchema,
  ListAvailableManagementCidrRangesResultSchema,
  MigrateWorkspaceRequestSchema,
  MigrateWorkspaceResultSchema,
  ModifyAccountRequestSchema,
  ModifyAccountResultSchema,
  ModifyCertificateBasedAuthPropertiesRequestSchema,
  ModifyCertificateBasedAuthPropertiesResultSchema,
  ModifyClientPropertiesRequestSchema,
  ModifyClientPropertiesResultSchema,
  ModifySamlPropertiesRequestSchema,
  ModifySamlPropertiesResultSchema,
  ModifySelfservicePermissionsRequestSchema,
  ModifySelfservicePermissionsResultSchema,
  ModifyWorkspaceAccessPropertiesRequestSchema,
  ModifyWorkspaceAccessPropertiesResultSchema,
  ModifyWorkspaceCreationPropertiesRequestSchema,
  ModifyWorkspaceCreationPropertiesResultSchema,
  ModifyWorkspacePropertiesRequestSchema,
  ModifyWorkspacePropertiesResultSchema,
  ModifyWorkspaceStateRequestSchema,
  ModifyWorkspaceStateResultSchema,
  RebootWorkspacesRequestSchema,
  RebootWorkspacesResultSchema,
  RebuildWorkspacesRequestSchema,
  RebuildWorkspacesResultSchema,
  RegisterWorkspaceDirectoryRequestSchema,
  RegisterWorkspaceDirectoryResultSchema,
  RestoreWorkspaceRequestSchema,
  RestoreWorkspaceResultSchema,
  RevokeIpRulesRequestSchema,
  RevokeIpRulesResultSchema,
  StartWorkspacesRequestSchema,
  StartWorkspacesResultSchema,
  StopWorkspacesRequestSchema,
  StopWorkspacesResultSchema,
  TerminateWorkspacesRequestSchema,
  TerminateWorkspacesResultSchema,
  UpdateConnectClientAddInRequestSchema,
  UpdateConnectClientAddInResultSchema,
  UpdateConnectionAliasPermissionRequestSchema,
  UpdateConnectionAliasPermissionResultSchema,
  UpdateRulesOfIpGroupRequestSchema,
  UpdateRulesOfIpGroupResultSchema,
  UpdateWorkspaceBundleRequestSchema,
  UpdateWorkspaceBundleResultSchema,
  UpdateWorkspaceImagePermissionRequestSchema,
  UpdateWorkspaceImagePermissionResultSchema,
  UserNameSchema,
  WorkspaceIdListSchema,
} from './components'

export const contract = {
  postXAmzTargetWorkspacesServiceAssociateConnectionAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
      description:
        '<p>Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(AssociateConnectionAliasRequestSchema)
    .output(AssociateConnectionAliasResultSchema),
  postXAmzTargetWorkspacesServiceAssociateIpGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.AssociateIpGroups',
      description: 'Associates the specified IP access control group with the specified directory.',
      successDescription: 'Success',
    })
    .input(AssociateIpGroupsRequestSchema)
    .output(AssociateIpGroupsResultSchema),
  postXAmzTargetWorkspacesServiceAuthorizeIpRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.AuthorizeIpRules',
      description:
        '<p>Adds one or more rules to the specified IP access control group.</p> <p>This action gives users permission to access their WorkSpaces from the CIDR address ranges specified in the rules.</p>',
      successDescription: 'Success',
    })
    .input(AuthorizeIpRulesRequestSchema)
    .output(AuthorizeIpRulesResultSchema),
  postXAmzTargetWorkspacesServiceCopyWorkspaceImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CopyWorkspaceImage',
      description:
        '<p>Copies the specified image from the specified Region to the current Region. For more information about copying images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/copy-custom-image.html"> Copy a Custom WorkSpaces Image</a>.</p> <p>In the China (Ningxia) Region, you can copy images only within the same Region.</p> <p>In Amazon Web Services GovCloud (US), to copy images to and from other Regions, contact Amazon Web Services Support.</p> <important> <p>Before copying a shared image, be sure to verify that it has been shared from the correct Amazon Web Services account. To determine if an image has been shared and to see the ID of the Amazon Web Services account that owns an image, use the <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html">DescribeWorkSpaceImages</a> and <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImagePermissions.html">DescribeWorkspaceImagePermissions</a> API operations. </p> </important>',
      successDescription: 'Success',
    })
    .input(CopyWorkspaceImageRequestSchema)
    .output(CopyWorkspaceImageResultSchema),
  postXAmzTargetWorkspacesServiceCreateConnectClientAddIn: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn',
      description:
        '<p>Creates a client-add-in for Amazon Connect within a directory. You can create only one Amazon Connect client add-in within a directory.</p> <p>This client add-in allows WorkSpaces users to seamlessly connect to Amazon Connect.</p>',
      successDescription: 'Success',
    })
    .input(CreateConnectClientAddInRequestSchema)
    .output(CreateConnectClientAddInResultSchema),
  postXAmzTargetWorkspacesServiceCreateConnectionAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateConnectionAlias',
      description:
        'Creates the specified connection alias for use with cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
      successDescription: 'Success',
    })
    .input(CreateConnectionAliasRequestSchema)
    .output(CreateConnectionAliasResultSchema),
  postXAmzTargetWorkspacesServiceCreateIpGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateIpGroup',
      description:
        "<p>Creates an IP access control group.</p> <p>An IP access control group provides you with the ability to control the IP addresses from which users are allowed to access their WorkSpaces. To specify the CIDR address ranges, add rules to your IP access control group and then associate the group with your directory. You can add rules when you create the group or at any time using <a>AuthorizeIpRules</a>.</p> <p>There is a default IP access control group associated with your directory. If you don't associate an IP access control group with your directory, the default group is used. The default group includes a default rule that allows users to access their WorkSpaces from anywhere. You cannot modify the default IP access control group for your directory.</p>",
      successDescription: 'Success',
    })
    .input(CreateIpGroupRequestSchema)
    .output(CreateIpGroupResultSchema),
  postXAmzTargetWorkspacesServiceCreateStandbyWorkspaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces',
      description: 'Creates a standby WorkSpace in a secondary Region.',
      successDescription: 'Success',
    })
    .input(CreateStandbyWorkspacesRequestSchema)
    .output(CreateStandbyWorkspacesResultSchema),
  postXAmzTargetWorkspacesServiceCreateTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateTags',
      description: 'Creates the specified tags for the specified WorkSpaces resource.',
      successDescription: 'Success',
    })
    .input(CreateTagsRequestSchema)
    .output(CreateTagsResultSchema),
  postXAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
      description:
        '<p>Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components.</p> <p>To determine which WorkSpace images need to be updated with the latest Amazon WorkSpaces requirements, use <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html"> DescribeWorkspaceImages</a>.</p> <note> <ul> <li> <p>Only Windows 10, Windows Server 2016, and Windows Server 2019 WorkSpace images can be programmatically updated at this time.</p> </li> <li> <p>Microsoft Windows updates and other application updates are not included in the update process.</p> </li> <li> <p>The source WorkSpace image is not deleted. You can delete the source image after you\'ve verified your new updated image and created a new bundle. </p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(CreateUpdatedWorkspaceImageRequestSchema)
    .output(CreateUpdatedWorkspaceImageResultSchema),
  postXAmzTargetWorkspacesServiceCreateWorkspaceBundle: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle',
      description:
        'Creates the specified WorkSpace bundle. For more information about creating WorkSpace bundles, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/create-custom-bundle.html"> Create a Custom WorkSpaces Image and Bundle</a>.',
      successDescription: 'Success',
    })
    .input(CreateWorkspaceBundleRequestSchema)
    .output(CreateWorkspaceBundleResultSchema),
  postXAmzTargetWorkspacesServiceCreateWorkspaceImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateWorkspaceImage',
      description: 'Creates a new WorkSpace image from an existing WorkSpace.',
      successDescription: 'Success',
    })
    .input(CreateWorkspaceImageRequestSchema)
    .output(CreateWorkspaceImageResultSchema),
  postXAmzTargetWorkspacesServiceCreateWorkspaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.CreateWorkspaces',
      description:
        '<p>Creates one or more WorkSpaces.</p> <p>This operation is asynchronous and returns before the WorkSpaces are created.</p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateWorkspacesRequestSchema)
    .output(CreateWorkspacesResultSchema),
  postXAmzTargetWorkspacesServiceDeleteClientBranding: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DeleteClientBranding',
      description:
        "<p>Deletes customized client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <p>After you delete your customized client branding, your login portal reverts to the default client branding.</p>",
      successDescription: 'Success',
    })
    .input(DeleteClientBrandingRequestSchema)
    .output(DeleteClientBrandingResultSchema),
  postXAmzTargetWorkspacesServiceDeleteConnectClientAddIn: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
      description:
        'Deletes a client-add-in for Amazon Connect that is configured within a directory.',
      successDescription: 'Success',
    })
    .input(DeleteConnectClientAddInRequestSchema)
    .output(DeleteConnectClientAddInResultSchema),
  postXAmzTargetWorkspacesServiceDeleteConnectionAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DeleteConnectionAlias',
      description:
        '<p>Deletes the specified connection alias. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <important> <p> <b>If you will no longer be using a fully qualified domain name (FQDN) as the registration code for your WorkSpaces users, you must take certain precautions to prevent potential security issues.</b> For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html#cross-region-redirection-security-considerations"> Security Considerations if You Stop Using Cross-Region Redirection</a>.</p> </important> <note> <p>To delete a connection alias that has been shared, the shared account must first disassociate the connection alias from any directories it has been associated with. Then you must unshare the connection alias from the account it has been shared with. You can delete a connection alias only after it is no longer shared with any accounts or associated with any directories.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteConnectionAliasRequestSchema)
    .output(DeleteConnectionAliasResultSchema),
  postXAmzTargetWorkspacesServiceDeleteIpGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DeleteIpGroup',
      description:
        '<p>Deletes the specified IP access control group.</p> <p>You cannot delete an IP access control group that is associated with a directory.</p>',
      successDescription: 'Success',
    })
    .input(DeleteIpGroupRequestSchema)
    .output(DeleteIpGroupResultSchema),
  postXAmzTargetWorkspacesServiceDeleteTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DeleteTags',
      description: 'Deletes the specified tags from the specified WorkSpaces resource.',
      successDescription: 'Success',
    })
    .input(DeleteTagsRequestSchema)
    .output(DeleteTagsResultSchema),
  postXAmzTargetWorkspacesServiceDeleteWorkspaceBundle: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle',
      description:
        'Deletes the specified WorkSpace bundle. For more information about deleting WorkSpace bundles, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/delete_bundle.html"> Delete a Custom WorkSpaces Bundle or Image</a>.',
      successDescription: 'Success',
    })
    .input(DeleteWorkspaceBundleRequestSchema)
    .output(DeleteWorkspaceBundleResultSchema),
  postXAmzTargetWorkspacesServiceDeleteWorkspaceImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage',
      description:
        'Deletes the specified image from your account. To delete an image, you must first delete any bundles that are associated with the image and unshare the image if it is shared with other accounts. ',
      successDescription: 'Success',
    })
    .input(DeleteWorkspaceImageRequestSchema)
    .output(DeleteWorkspaceImageResultSchema),
  postXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory',
      description:
        '<p>Deregisters the specified directory. This operation is asynchronous and returns before the WorkSpace directory is deregistered. If any WorkSpaces are registered to this directory, you must remove them before you can deregister the directory.</p> <note> <p>Simple AD and AD Connector are made available to you free of charge to use with WorkSpaces. If there are no WorkSpaces being used with your Simple AD or AD Connector directory for 30 consecutive days, this directory will be automatically deregistered for use with Amazon WorkSpaces, and you will be charged for this directory as per the <a href="http://aws.amazon.com/directoryservice/pricing/">Directory Service pricing terms</a>.</p> <p>To delete empty directories, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/delete-workspaces-directory.html"> Delete the Directory for Your WorkSpaces</a>. If you delete your Simple AD or AD Connector directory, you can always create a new one when you want to start using WorkSpaces again.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeregisterWorkspaceDirectoryRequestSchema)
    .output(DeregisterWorkspaceDirectoryResultSchema),
  postXAmzTargetWorkspacesServiceDescribeAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeAccount',
      description:
        'Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account.',
      successDescription: 'Success',
    })
    .input(DescribeAccountRequestSchema)
    .output(DescribeAccountResultSchema),
  postXAmzTargetWorkspacesServiceDescribeAccountModifications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
      description:
        'Retrieves a list that describes modifications to the configuration of Bring Your Own License (BYOL) for the specified account.',
      successDescription: 'Success',
    })
    .input(DescribeAccountModificationsRequestSchema)
    .output(DescribeAccountModificationsResultSchema),
  postXAmzTargetWorkspacesServiceDescribeClientBranding: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeClientBranding',
      description:
        '<p>Describes the specified client branding. Client branding allows you to customize the log in page of various device types for your users. You can add your company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <note> <p>Only device types that have branding information configured will be shown in the response.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeClientBrandingRequestSchema)
    .output(DescribeClientBrandingResultSchema),
  postXAmzTargetWorkspacesServiceDescribeClientProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeClientProperties',
      description:
        'Retrieves a list that describes one or more specified Amazon WorkSpaces clients.',
      successDescription: 'Success',
    })
    .input(DescribeClientPropertiesRequestSchema)
    .output(DescribeClientPropertiesResultSchema),
  postXAmzTargetWorkspacesServiceDescribeConnectClientAddIns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns',
      description: 'Retrieves a list of Amazon Connect client add-ins that have been created.',
      successDescription: 'Success',
    })
    .input(DescribeConnectClientAddInsRequestSchema)
    .output(DescribeConnectClientAddInsResultSchema),
  postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions',
      description:
        'Describes the permissions that the owner of a connection alias has granted to another Amazon Web Services account for the specified connection alias. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
      successDescription: 'Success',
    })
    .input(DescribeConnectionAliasPermissionsRequestSchema)
    .output(DescribeConnectionAliasPermissionsResultSchema),
  postXAmzTargetWorkspacesServiceDescribeConnectionAliases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliases',
      description:
        'Retrieves a list that describes the connection aliases used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
      successDescription: 'Success',
    })
    .input(DescribeConnectionAliasesRequestSchema)
    .output(DescribeConnectionAliasesResultSchema),
  postXAmzTargetWorkspacesServiceDescribeIpGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeIpGroups',
      description: 'Describes one or more of your IP access control groups.',
      successDescription: 'Success',
    })
    .input(DescribeIpGroupsRequestSchema)
    .output(DescribeIpGroupsResultSchema),
  postXAmzTargetWorkspacesServiceDescribeTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeTags',
      description: 'Describes the specified tags for the specified WorkSpaces resource.',
      successDescription: 'Success',
    })
    .input(DescribeTagsRequestSchema)
    .output(DescribeTagsResultSchema),
  postXAmzTargetWorkspacesServiceDescribeWorkspaceBundles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
      description:
        '<p>Retrieves a list that describes the available WorkSpace bundles.</p> <p>You can filter the results using either bundle ID or owner, but not both.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        BundleIds: z
          .intersection(
            BundleIdListSchema,
            z
              .any()
              .meta({
                description:
                  'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
              }),
          )
          .exactOptional(),
        Owner: z
          .intersection(
            BundleOwnerSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeWorkspaceBundlesResultSchema),
  postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
      description:
        'Describes the available directories that are registered with Amazon WorkSpaces.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        DirectoryIds: z
          .intersection(
            DirectoryIdListSchema,
            z
              .any()
              .meta({
                description:
                  'The identifiers of the directories. If the value is null, all directories are retrieved.',
              }),
          )
          .exactOptional(),
        Limit: z
          .intersection(
            LimitSchema,
            z.any().meta({ description: 'The maximum number of directories to return.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeWorkspaceDirectoriesResultSchema),
  postXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
      description:
        'Describes the permissions that the owner of an image has granted to other Amazon Web Services accounts for an image.',
      successDescription: 'Success',
    })
    .input(DescribeWorkspaceImagePermissionsRequestSchema)
    .output(DescribeWorkspaceImagePermissionsResultSchema),
  postXAmzTargetWorkspacesServiceDescribeWorkspaceImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages',
      description:
        'Retrieves a list that describes one or more specified images, if the image identifiers are provided. Otherwise, all images in the account are described. ',
      successDescription: 'Success',
    })
    .input(DescribeWorkspaceImagesRequestSchema)
    .output(DescribeWorkspaceImagesResultSchema),
  postXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshots: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
      description: 'Describes the snapshots for the specified WorkSpace.',
      successDescription: 'Success',
    })
    .input(DescribeWorkspaceSnapshotsRequestSchema)
    .output(DescribeWorkspaceSnapshotsResultSchema),
  postXAmzTargetWorkspacesServiceDescribeWorkspaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaces',
      description:
        '<p>Describes the specified WorkSpaces.</p> <p>You can filter the results by using the bundle identifier, directory identifier, or owner, but you can specify only one filter at a time.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkspaceIds: z
          .intersection(
            WorkspaceIdListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other filter.</p> <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>',
              }),
          )
          .exactOptional(),
        DirectoryId: z
          .intersection(
            DirectoryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier of the directory. In addition, you can optionally specify a specific directory user (see <code>UserName</code>). You cannot combine this parameter with any other filter.',
              }),
          )
          .exactOptional(),
        UserName: z
          .intersection(
            UserNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the directory user. You must specify this parameter with <code>DirectoryId</code>.',
              }),
          )
          .exactOptional(),
        BundleId: z
          .intersection(
            BundleIdSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier of the bundle. All WorkSpaces that are created from this bundle are retrieved. You cannot combine this parameter with any other filter.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeWorkspacesResultSchema),
  postXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
      description: 'Describes the connection status of the specified WorkSpaces.',
      successDescription: 'Success',
    })
    .input(DescribeWorkspacesConnectionStatusRequestSchema)
    .output(DescribeWorkspacesConnectionStatusResultSchema),
  postXAmzTargetWorkspacesServiceDisassociateConnectionAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
      description:
        '<p>Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(DisassociateConnectionAliasRequestSchema)
    .output(DisassociateConnectionAliasResultSchema),
  postXAmzTargetWorkspacesServiceDisassociateIpGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.DisassociateIpGroups',
      description:
        'Disassociates the specified IP access control group from the specified directory.',
      successDescription: 'Success',
    })
    .input(DisassociateIpGroupsRequestSchema)
    .output(DisassociateIpGroupsResultSchema),
  postXAmzTargetWorkspacesServiceImportClientBranding: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ImportClientBranding',
      description:
        "<p>Imports client branding. Client branding allows you to customize your WorkSpace's client login portal. You can tailor your login portal company logo, the support email address, support link, link to reset password, and a custom message for users trying to sign in.</p> <p>After you import client branding, the default branding experience for the specified platform type is replaced with the imported experience</p> <note> <ul> <li> <p>You must specify at least one platform type when importing client branding.</p> </li> <li> <p>You can import up to 6 MB of data with each request. If your request exceeds this limit, you can import client branding for different platform types using separate requests.</p> </li> <li> <p>In each platform type, the <code>SupportEmail</code> and <code>SupportLink</code> parameters are mutually exclusive. You can specify only one parameter for each platform type, but not both.</p> </li> <li> <p>Imported data can take up to a minute to appear in the WorkSpaces client.</p> </li> </ul> </note>",
      successDescription: 'Success',
    })
    .input(ImportClientBrandingRequestSchema)
    .output(ImportClientBrandingResultSchema),
  postXAmzTargetWorkspacesServiceImportWorkspaceImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ImportWorkspaceImage',
      description:
        'Imports the specified Windows 10 Bring Your Own License (BYOL) image into Amazon WorkSpaces. The image must be an already licensed Amazon EC2 image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring Your Own Windows Desktop Licenses</a>.',
      successDescription: 'Success',
    })
    .input(ImportWorkspaceImageRequestSchema)
    .output(ImportWorkspaceImageResultSchema),
  postXAmzTargetWorkspacesServiceListAvailableManagementCidrRanges: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
      description:
        "<p>Retrieves a list of IP address ranges, specified as IPv4 CIDR blocks, that you can use for the network management interface when you enable Bring Your Own License (BYOL). </p> <p>This operation can be run only by Amazon Web Services accounts that are enabled for BYOL. If your account isn't enabled for BYOL, you'll receive an <code>AccessDeniedException</code> error.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>",
      successDescription: 'Success',
    })
    .input(ListAvailableManagementCidrRangesRequestSchema)
    .output(ListAvailableManagementCidrRangesResultSchema),
  postXAmzTargetWorkspacesServiceMigrateWorkspace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.MigrateWorkspace',
      description:
        '<p>Migrates a WorkSpace from one operating system or bundle type to another, while retaining the data on the user volume.</p> <p>The migration process recreates the WorkSpace by using a new root volume from the target bundle image and the user volume from the last available snapshot of the original WorkSpace. During migration, the original <code>D:\\Users\\%USERNAME%</code> user profile folder is renamed to <code>D:\\Users\\%USERNAME%MMddyyTHHmmss%.NotMigrated</code>. A new <code>D:\\Users\\%USERNAME%\\</code> folder is generated by the new OS. Certain files in the old user profile are moved to the new user profile.</p> <p>For available migration scenarios, details about what happens during migration, and best practices, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/migrate-workspaces.html">Migrate a WorkSpace</a>.</p>',
      successDescription: 'Success',
    })
    .input(MigrateWorkspaceRequestSchema)
    .output(MigrateWorkspaceResultSchema),
  postXAmzTargetWorkspacesServiceModifyAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifyAccount',
      description:
        'Modifies the configuration of Bring Your Own License (BYOL) for the specified account.',
      successDescription: 'Success',
    })
    .input(ModifyAccountRequestSchema)
    .output(ModifyAccountResultSchema),
  postXAmzTargetWorkspacesServiceModifyCertificateBasedAuthProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
      description:
        'Modifies the properties of the certificate-based authentication you want to use with your WorkSpaces.',
      successDescription: 'Success',
    })
    .input(ModifyCertificateBasedAuthPropertiesRequestSchema)
    .output(ModifyCertificateBasedAuthPropertiesResultSchema),
  postXAmzTargetWorkspacesServiceModifyClientProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifyClientProperties',
      description: 'Modifies the properties of the specified Amazon WorkSpaces clients.',
      successDescription: 'Success',
    })
    .input(ModifyClientPropertiesRequestSchema)
    .output(ModifyClientPropertiesResultSchema),
  postXAmzTargetWorkspacesServiceModifySamlProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifySamlProperties',
      description:
        'Modifies multiple properties related to SAML 2.0 authentication, including the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
      successDescription: 'Success',
    })
    .input(ModifySamlPropertiesRequestSchema)
    .output(ModifySamlPropertiesResultSchema),
  postXAmzTargetWorkspacesServiceModifySelfservicePermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions',
      description:
        'Modifies the self-service WorkSpace management capabilities for your users. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
      successDescription: 'Success',
    })
    .input(ModifySelfservicePermissionsRequestSchema)
    .output(ModifySelfservicePermissionsResultSchema),
  postXAmzTargetWorkspacesServiceModifyWorkspaceAccessProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
      description:
        'Specifies which devices and operating systems users can use to access their WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html#control-device-access"> Control Device Access</a>.',
      successDescription: 'Success',
    })
    .input(ModifyWorkspaceAccessPropertiesRequestSchema)
    .output(ModifyWorkspaceAccessPropertiesResultSchema),
  postXAmzTargetWorkspacesServiceModifyWorkspaceCreationProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
      description: 'Modify the default properties used to create WorkSpaces.',
      successDescription: 'Success',
    })
    .input(ModifyWorkspaceCreationPropertiesRequestSchema)
    .output(ModifyWorkspaceCreationPropertiesResultSchema),
  postXAmzTargetWorkspacesServiceModifyWorkspaceProperties: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties',
      description:
        '<p>Modifies the specified WorkSpace properties. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html"> Modify a WorkSpace</a>. </p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(ModifyWorkspacePropertiesRequestSchema)
    .output(ModifyWorkspacePropertiesResultSchema),
  postXAmzTargetWorkspacesServiceModifyWorkspaceState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceState',
      description:
        '<p>Sets the state of the specified WorkSpace.</p> <p>To maintain a WorkSpace without being interrupted, set the WorkSpace state to <code>ADMIN_MAINTENANCE</code>. WorkSpaces in this state do not respond to requests to reboot, stop, start, rebuild, or restore. An AutoStop WorkSpace in this state is not stopped. Users cannot log into a WorkSpace in the <code>ADMIN_MAINTENANCE</code> state.</p>',
      successDescription: 'Success',
    })
    .input(ModifyWorkspaceStateRequestSchema)
    .output(ModifyWorkspaceStateResultSchema),
  postXAmzTargetWorkspacesServiceRebootWorkspaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.RebootWorkspaces',
      description:
        '<p>Reboots the specified WorkSpaces.</p> <p>You cannot reboot a WorkSpace unless its state is <code>AVAILABLE</code> or <code>UNHEALTHY</code>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have rebooted.</p>',
      successDescription: 'Success',
    })
    .input(RebootWorkspacesRequestSchema)
    .output(RebootWorkspacesResultSchema),
  postXAmzTargetWorkspacesServiceRebuildWorkspaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.RebuildWorkspaces',
      description:
        '<p>Rebuilds the specified WorkSpace.</p> <p>You cannot rebuild a WorkSpace unless its state is <code>AVAILABLE</code>, <code>ERROR</code>, <code>UNHEALTHY</code>, <code>STOPPED</code>, or <code>REBOOTING</code>.</p> <p>Rebuilding a WorkSpace is a potentially destructive action that can result in the loss of data. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/reset-workspace.html">Rebuild a WorkSpace</a>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have been completely rebuilt.</p>',
      successDescription: 'Success',
    })
    .input(RebuildWorkspacesRequestSchema)
    .output(RebuildWorkspacesResultSchema),
  postXAmzTargetWorkspacesServiceRegisterWorkspaceDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory',
      description:
        'Registers the specified directory. This operation is asynchronous and returns before the WorkSpace directory is registered. If this is the first time you are registering a directory, you will need to create the workspaces_DefaultRole role before you can register a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-access-control.html#create-default-role"> Creating the workspaces_DefaultRole Role</a>.',
      successDescription: 'Success',
    })
    .input(RegisterWorkspaceDirectoryRequestSchema)
    .output(RegisterWorkspaceDirectoryResultSchema),
  postXAmzTargetWorkspacesServiceRestoreWorkspace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.RestoreWorkspace',
      description:
        '<p>Restores the specified WorkSpace to its last known healthy state.</p> <p>You cannot restore a WorkSpace unless its state is <code> AVAILABLE</code>, <code>ERROR</code>, <code>UNHEALTHY</code>, or <code>STOPPED</code>.</p> <p>Restoring a WorkSpace is a potentially destructive action that can result in the loss of data. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/restore-workspace.html">Restore a WorkSpace</a>.</p> <p>This operation is asynchronous and returns before the WorkSpace is completely restored.</p>',
      successDescription: 'Success',
    })
    .input(RestoreWorkspaceRequestSchema)
    .output(RestoreWorkspaceResultSchema),
  postXAmzTargetWorkspacesServiceRevokeIpRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.RevokeIpRules',
      description: 'Removes one or more rules from the specified IP access control group.',
      successDescription: 'Success',
    })
    .input(RevokeIpRulesRequestSchema)
    .output(RevokeIpRulesResultSchema),
  postXAmzTargetWorkspacesServiceStartWorkspaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.StartWorkspaces',
      description:
        '<p>Starts the specified WorkSpaces.</p> <p>You cannot start a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>STOPPED</code>.</p>',
      successDescription: 'Success',
    })
    .input(StartWorkspacesRequestSchema)
    .output(StartWorkspacesResultSchema),
  postXAmzTargetWorkspacesServiceStopWorkspaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.StopWorkspaces',
      description:
        '<p> Stops the specified WorkSpaces.</p> <p>You cannot stop a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>AVAILABLE</code>, <code>IMPAIRED</code>, <code>UNHEALTHY</code>, or <code>ERROR</code>.</p>',
      successDescription: 'Success',
    })
    .input(StopWorkspacesRequestSchema)
    .output(StopWorkspacesResultSchema),
  postXAmzTargetWorkspacesServiceTerminateWorkspaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.TerminateWorkspaces',
      description:
        '<p>Terminates the specified WorkSpaces.</p> <important> <p>Terminating a WorkSpace is a permanent action and cannot be undone. The user\'s data is destroyed. If you need to archive any user data, contact Amazon Web Services Support before terminating the WorkSpace.</p> </important> <p>You can terminate a WorkSpace that is in any state except <code>SUSPENDED</code>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have been completely terminated. After a WorkSpace is terminated, the <code>TERMINATED</code> state is returned only briefly before the WorkSpace directory metadata is cleaned up, so this state is rarely returned. To confirm that a WorkSpace is terminated, check for the WorkSpace ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html"> DescribeWorkSpaces</a>. If the WorkSpace ID isn\'t returned, then the WorkSpace has been successfully terminated.</p> <note> <p>Simple AD and AD Connector are made available to you free of charge to use with WorkSpaces. If there are no WorkSpaces being used with your Simple AD or AD Connector directory for 30 consecutive days, this directory will be automatically deregistered for use with Amazon WorkSpaces, and you will be charged for this directory as per the <a href="http://aws.amazon.com/directoryservice/pricing/">Directory Service pricing terms</a>.</p> <p>To delete empty directories, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/delete-workspaces-directory.html"> Delete the Directory for Your WorkSpaces</a>. If you delete your Simple AD or AD Connector directory, you can always create a new one when you want to start using WorkSpaces again.</p> </note>',
      successDescription: 'Success',
    })
    .input(TerminateWorkspacesRequestSchema)
    .output(TerminateWorkspacesResultSchema),
  postXAmzTargetWorkspacesServiceUpdateConnectClientAddIn: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn',
      description:
        'Updates a Amazon Connect client add-in. Use this action to update the name and endpoint URL of a Amazon Connect client add-in.',
      successDescription: 'Success',
    })
    .input(UpdateConnectClientAddInRequestSchema)
    .output(UpdateConnectClientAddInResultSchema),
  postXAmzTargetWorkspacesServiceUpdateConnectionAliasPermission: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission',
      description:
        '<p>Shares or unshares a connection alias with one account by specifying whether that account has permission to associate the connection alias with a directory. If the association permission is granted, the connection alias is shared with that account. If the association permission is revoked, the connection alias is unshared with the account. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </li> <li> <p>To delete a connection alias that has been shared, the shared account must first disassociate the connection alias from any directories it has been associated with. Then you must unshare the connection alias from the account it has been shared with. You can delete a connection alias only after it is no longer shared with any accounts or associated with any directories.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(UpdateConnectionAliasPermissionRequestSchema)
    .output(UpdateConnectionAliasPermissionResultSchema),
  postXAmzTargetWorkspacesServiceUpdateRulesOfIpGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup',
      description:
        'Replaces the current rules of the specified IP access control group with the specified rules.',
      successDescription: 'Success',
    })
    .input(UpdateRulesOfIpGroupRequestSchema)
    .output(UpdateRulesOfIpGroupResultSchema),
  postXAmzTargetWorkspacesServiceUpdateWorkspaceBundle: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle',
      description:
        "<p>Updates a WorkSpace bundle with a new image. For more information about updating WorkSpace bundles, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/update-custom-bundle.html\"> Update a Custom WorkSpaces Bundle</a>.</p> <important> <p>Existing WorkSpaces aren't automatically updated when you update the bundle that they're based on. To update existing WorkSpaces that are based on a bundle that you've updated, you must either rebuild the WorkSpaces or delete and recreate them.</p> </important>",
      successDescription: 'Success',
    })
    .input(UpdateWorkspaceBundleRequestSchema)
    .output(UpdateWorkspaceBundleResultSchema),
  postXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermission: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission',
      description:
        '<p>Shares or unshares an image with one account in the same Amazon Web Services Region by specifying whether that account has permission to copy the image. If the copy image permission is granted, the image is shared with that account. If the copy image permission is revoked, the image is unshared with the account.</p> <p>After an image has been shared, the recipient account can copy the image to other Regions as needed.</p> <p>In the China (Ningxia) Region, you can copy images only within the same Region.</p> <p>In Amazon Web Services GovCloud (US), to copy images to and from other Regions, contact Amazon Web Services Support.</p> <p>For more information about sharing images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html"> Share or Unshare a Custom WorkSpaces Image</a>.</p> <note> <ul> <li> <p>To delete an image that has been shared, you must unshare the image before you delete it.</p> </li> <li> <p>Sharing Bring Your Own License (BYOL) images across Amazon Web Services accounts isn\'t supported at this time in Amazon Web Services GovCloud (US). To share BYOL images across accounts in Amazon Web Services GovCloud (US), contact Amazon Web Services Support.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(UpdateWorkspaceImagePermissionRequestSchema)
    .output(UpdateWorkspaceImagePermissionResultSchema),
}
