import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ArnListSchema,
  AssociateApplicationFleetRequestSchema,
  AssociateApplicationFleetResultSchema,
  AssociateApplicationToEntitlementRequestSchema,
  AssociateApplicationToEntitlementResultSchema,
  AssociateFleetRequestSchema,
  AssociateFleetResultSchema,
  AwsAccountIdListSchema,
  BatchAssociateUserStackRequestSchema,
  BatchAssociateUserStackResultSchema,
  BatchDisassociateUserStackRequestSchema,
  BatchDisassociateUserStackResultSchema,
  CopyImageRequestSchema,
  CopyImageResponseSchema,
  CreateAppBlockRequestSchema,
  CreateAppBlockResultSchema,
  CreateApplicationRequestSchema,
  CreateApplicationResultSchema,
  CreateDirectoryConfigRequestSchema,
  CreateDirectoryConfigResultSchema,
  CreateEntitlementRequestSchema,
  CreateEntitlementResultSchema,
  CreateFleetRequestSchema,
  CreateFleetResultSchema,
  CreateImageBuilderRequestSchema,
  CreateImageBuilderResultSchema,
  CreateImageBuilderStreamingURLRequestSchema,
  CreateImageBuilderStreamingURLResultSchema,
  CreateStackRequestSchema,
  CreateStackResultSchema,
  CreateStreamingURLRequestSchema,
  CreateStreamingURLResultSchema,
  CreateUpdatedImageRequestSchema,
  CreateUpdatedImageResultSchema,
  CreateUsageReportSubscriptionRequestSchema,
  CreateUsageReportSubscriptionResultSchema,
  CreateUserRequestSchema,
  CreateUserResultSchema,
  DeleteAppBlockRequestSchema,
  DeleteAppBlockResultSchema,
  DeleteApplicationRequestSchema,
  DeleteApplicationResultSchema,
  DeleteDirectoryConfigRequestSchema,
  DeleteDirectoryConfigResultSchema,
  DeleteEntitlementRequestSchema,
  DeleteEntitlementResultSchema,
  DeleteFleetRequestSchema,
  DeleteFleetResultSchema,
  DeleteImageBuilderRequestSchema,
  DeleteImageBuilderResultSchema,
  DeleteImagePermissionsRequestSchema,
  DeleteImagePermissionsResultSchema,
  DeleteImageRequestSchema,
  DeleteImageResultSchema,
  DeleteStackRequestSchema,
  DeleteStackResultSchema,
  DeleteUsageReportSubscriptionRequestSchema,
  DeleteUsageReportSubscriptionResultSchema,
  DeleteUserRequestSchema,
  DeleteUserResultSchema,
  DescribeAppBlocksRequestSchema,
  DescribeAppBlocksResultSchema,
  DescribeApplicationFleetAssociationsRequestSchema,
  DescribeApplicationFleetAssociationsResultSchema,
  DescribeApplicationsRequestSchema,
  DescribeApplicationsResultSchema,
  DescribeDirectoryConfigsRequestSchema,
  DescribeDirectoryConfigsResultSchema,
  DescribeEntitlementsRequestSchema,
  DescribeEntitlementsResultSchema,
  DescribeFleetsRequestSchema,
  DescribeFleetsResultSchema,
  DescribeImageBuildersRequestSchema,
  DescribeImageBuildersResultSchema,
  DescribeImagePermissionsResultSchema,
  DescribeImagesResultSchema,
  DescribeSessionsRequestSchema,
  DescribeSessionsResultSchema,
  DescribeStacksRequestSchema,
  DescribeStacksResultSchema,
  DescribeUsageReportSubscriptionsRequestSchema,
  DescribeUsageReportSubscriptionsResultSchema,
  DescribeUserStackAssociationsRequestSchema,
  DescribeUserStackAssociationsResultSchema,
  DescribeUsersRequestSchema,
  DescribeUsersResultSchema,
  DisableUserRequestSchema,
  DisableUserResultSchema,
  DisassociateApplicationFleetRequestSchema,
  DisassociateApplicationFleetResultSchema,
  DisassociateApplicationFromEntitlementRequestSchema,
  DisassociateApplicationFromEntitlementResultSchema,
  DisassociateFleetRequestSchema,
  DisassociateFleetResultSchema,
  EnableUserRequestSchema,
  EnableUserResultSchema,
  ExpireSessionRequestSchema,
  ExpireSessionResultSchema,
  ListAssociatedFleetsRequestSchema,
  ListAssociatedFleetsResultSchema,
  ListAssociatedStacksRequestSchema,
  ListAssociatedStacksResultSchema,
  ListEntitledApplicationsRequestSchema,
  ListEntitledApplicationsResultSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NameSchema,
  StartFleetRequestSchema,
  StartFleetResultSchema,
  StartImageBuilderRequestSchema,
  StartImageBuilderResultSchema,
  StopFleetRequestSchema,
  StopFleetResultSchema,
  StopImageBuilderRequestSchema,
  StopImageBuilderResultSchema,
  StringListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateApplicationRequestSchema,
  UpdateApplicationResultSchema,
  UpdateDirectoryConfigRequestSchema,
  UpdateDirectoryConfigResultSchema,
  UpdateEntitlementRequestSchema,
  UpdateEntitlementResultSchema,
  UpdateFleetRequestSchema,
  UpdateFleetResultSchema,
  UpdateImagePermissionsRequestSchema,
  UpdateImagePermissionsResultSchema,
  UpdateStackRequestSchema,
  UpdateStackResultSchema,
  VisibilityTypeSchema,
} from './components'

export const contract = {
  postXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
      description:
        'Associates the specified application with the specified fleet. This is only supported for Elastic fleets.',
      successDescription: 'Success',
    })
    .input(AssociateApplicationFleetRequestSchema)
    .output(AssociateApplicationFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
      description: 'Associates an application to entitle.',
      successDescription: 'Success',
    })
    .input(AssociateApplicationToEntitlementRequestSchema)
    .output(AssociateApplicationToEntitlementResultSchema),
  postXAmzTargetPhotonAdminProxyServiceAssociateFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.AssociateFleet',
      description: 'Associates the specified fleet with the specified stack.',
      successDescription: 'Success',
    })
    .input(AssociateFleetRequestSchema)
    .output(AssociateFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
      description:
        'Associates the specified users with the specified stacks. Users in a user pool cannot be assigned to stacks with fleets that are joined to an Active Directory domain.',
      successDescription: 'Success',
    })
    .input(BatchAssociateUserStackRequestSchema)
    .output(BatchAssociateUserStackResultSchema),
  postXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
      description: 'Disassociates the specified users from the specified stacks.',
      successDescription: 'Success',
    })
    .input(BatchDisassociateUserStackRequestSchema)
    .output(BatchDisassociateUserStackResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCopyImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CopyImage',
      description:
        'Copies the image within the same region or to a new region within the same AWS account. Note that any tags you added to the image will not be copied.',
      successDescription: 'Success',
    })
    .input(CopyImageRequestSchema)
    .output(CopyImageResponseSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateAppBlock: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock',
      description:
        '<p>Creates an app block.</p> <p>App blocks are an Amazon AppStream 2.0 resource that stores the details about the virtual hard disk in an S3 bucket. It also stores the setup script with details about how to mount the virtual hard disk. The virtual hard disk includes the application binaries and other files necessary to launch your applications. Multiple applications can be assigned to a single app block.</p> <p>This is only supported for Elastic fleets.</p>',
      successDescription: 'Success',
    })
    .input(CreateAppBlockRequestSchema)
    .output(CreateAppBlockResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateApplication',
      description:
        '<p>Creates an application.</p> <p>Applications are an Amazon AppStream 2.0 resource that stores the details about how to launch applications on Elastic fleet streaming instances. An application consists of the launch details, icon, and display name. Applications are associated with an app block that contains the application binaries and other files. The applications assigned to an Elastic fleet are the applications users can launch. </p> <p>This is only supported for Elastic fleets.</p>',
      successDescription: 'Success',
    })
    .input(CreateApplicationRequestSchema)
    .output(CreateApplicationResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig',
      description:
        'Creates a Directory Config object in AppStream 2.0. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
      successDescription: 'Success',
    })
    .input(CreateDirectoryConfigRequestSchema)
    .output(CreateDirectoryConfigResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateEntitlement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement',
      description:
        "Creates a new entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. Amazon AppStream 2.0 user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework.",
      successDescription: 'Success',
    })
    .input(CreateEntitlementRequestSchema)
    .output(CreateEntitlementResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
      description:
        'Creates a fleet. A fleet consists of streaming instances that your users access for their applications and desktops.',
      successDescription: 'Success',
    })
    .input(CreateFleetRequestSchema)
    .output(CreateFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateImageBuilder: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
      description:
        '<p>Creates an image builder. An image builder is a virtual machine that is used to create an image.</p> <p>The initial state of the builder is <code>PENDING</code>. When it is ready, the state is <code>RUNNING</code>.</p>',
      successDescription: 'Success',
    })
    .input(CreateImageBuilderRequestSchema)
    .output(CreateImageBuilderResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
      description: 'Creates a URL to start an image builder streaming session.',
      successDescription: 'Success',
    })
    .input(CreateImageBuilderStreamingURLRequestSchema)
    .output(CreateImageBuilderStreamingURLResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateStack',
      description:
        'Creates a stack to start streaming applications to users. A stack consists of an associated fleet, user access policies, and storage configurations. ',
      successDescription: 'Success',
    })
    .input(CreateStackRequestSchema)
    .output(CreateStackResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateStreamingURL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
      description:
        'Creates a temporary URL to start an AppStream 2.0 streaming session for the specified user. A streaming URL enables application streaming to be tested without user setup. ',
      successDescription: 'Success',
    })
    .input(CreateStreamingURLRequestSchema)
    .output(CreateStreamingURLResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateUpdatedImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage',
      description:
        '<p>Creates a new image with the latest Windows operating system updates, driver updates, and AppStream 2.0 agent software.</p> <p>For more information, see the "Update an Image by Using Managed AppStream 2.0 Image Updates" section in <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/administer-images.html">Administer Your AppStream 2.0 Images</a>, in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateUpdatedImageRequestSchema)
    .output(CreateUpdatedImageResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
      description: 'Creates a usage report subscription. Usage reports are generated daily.',
      successDescription: 'Success',
    })
    .input(CreateUsageReportSubscriptionRequestSchema)
    .output(CreateUsageReportSubscriptionResultSchema),
  postXAmzTargetPhotonAdminProxyServiceCreateUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.CreateUser',
      description: 'Creates a new user in the user pool.',
      successDescription: 'Success',
    })
    .input(CreateUserRequestSchema)
    .output(CreateUserResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteAppBlock: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock',
      description: 'Deletes an app block.',
      successDescription: 'Success',
    })
    .input(DeleteAppBlockRequestSchema)
    .output(DeleteAppBlockResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteApplication',
      description: 'Deletes an application.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationRequestSchema)
    .output(DeleteApplicationResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
      description:
        'Deletes the specified Directory Config object from AppStream 2.0. This object includes the information required to join streaming instances to an Active Directory domain.',
      successDescription: 'Success',
    })
    .input(DeleteDirectoryConfigRequestSchema)
    .output(DeleteDirectoryConfigResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteEntitlement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement',
      description: 'Deletes the specified entitlement.',
      successDescription: 'Success',
    })
    .input(DeleteEntitlementRequestSchema)
    .output(DeleteEntitlementResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteFleet',
      description: 'Deletes the specified fleet.',
      successDescription: 'Success',
    })
    .input(DeleteFleetRequestSchema)
    .output(DeleteFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteImage',
      description:
        'Deletes the specified image. You cannot delete an image when it is in use. After you delete an image, you cannot provision new capacity using the image.',
      successDescription: 'Success',
    })
    .input(DeleteImageRequestSchema)
    .output(DeleteImageResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteImageBuilder: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder',
      description: 'Deletes the specified image builder and releases the capacity.',
      successDescription: 'Success',
    })
    .input(DeleteImageBuilderRequestSchema)
    .output(DeleteImageBuilderResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteImagePermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
      description:
        'Deletes permissions for the specified private image. After you delete permissions for an image, AWS accounts to which you previously granted these permissions can no longer use the image.',
      successDescription: 'Success',
    })
    .input(DeleteImagePermissionsRequestSchema)
    .output(DeleteImagePermissionsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteStack',
      description:
        'Deletes the specified stack. After the stack is deleted, the application streaming environment provided by the stack is no longer available to users. Also, any reservations made for application streaming sessions for the stack are released.',
      successDescription: 'Success',
    })
    .input(DeleteStackRequestSchema)
    .output(DeleteStackResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
      description: 'Disables usage report generation.',
      successDescription: 'Success',
    })
    .input(DeleteUsageReportSubscriptionRequestSchema)
    .output(DeleteUsageReportSubscriptionResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDeleteUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteUser',
      description: 'Deletes a user from the user pool.',
      successDescription: 'Success',
    })
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeAppBlocks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
      description: 'Retrieves a list that describes one or more app blocks.',
      successDescription: 'Success',
    })
    .input(DescribeAppBlocksRequestSchema)
    .output(DescribeAppBlocksResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
      description:
        'Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified.',
      successDescription: 'Success',
    })
    .input(DescribeApplicationFleetAssociationsRequestSchema)
    .output(DescribeApplicationFleetAssociationsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeApplications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplications',
      description: 'Retrieves a list that describes one or more applications.',
      successDescription: 'Success',
    })
    .input(DescribeApplicationsRequestSchema)
    .output(DescribeApplicationsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
      description:
        '<p>Retrieves a list that describes one or more specified Directory Config objects for AppStream 2.0, if the names for these objects are provided. Otherwise, all Directory Config objects in the account are described. These objects include the configuration information required to join fleets and image builders to Microsoft Active Directory domains. </p> <p>Although the response syntax in this topic includes the account password, this password is not returned in the actual response.</p>',
      successDescription: 'Success',
    })
    .input(DescribeDirectoryConfigsRequestSchema)
    .output(DescribeDirectoryConfigsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeEntitlements: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
      description: 'Retrieves a list that describes one of more entitlements.',
      successDescription: 'Success',
    })
    .input(DescribeEntitlementsRequestSchema)
    .output(DescribeEntitlementsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeFleets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeFleets',
      description:
        'Retrieves a list that describes one or more specified fleets, if the fleet names are provided. Otherwise, all fleets in the account are described.',
      successDescription: 'Success',
    })
    .input(DescribeFleetsRequestSchema)
    .output(DescribeFleetsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeImageBuilders: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
      description:
        'Retrieves a list that describes one or more specified image builders, if the image builder names are provided. Otherwise, all image builders in the account are described.',
      successDescription: 'Success',
    })
    .input(DescribeImageBuildersRequestSchema)
    .output(DescribeImageBuildersResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeImagePermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
      description:
        'Retrieves a list that describes the permissions for shared AWS account IDs on a private image that you own. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Name: z.intersection(
          NameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the private image for which to describe permissions. The image must be one that you own. ',
            }),
        ),
        SharedAwsAccountIds: z
          .intersection(
            AwsAccountIdListSchema,
            z
              .any()
              .meta({
                description:
                  'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeImagePermissionsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeImages',
      description:
        'Retrieves a list that describes one or more specified images, if the image names or image ARNs are provided. Otherwise, all images in the account are described.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Names: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'The names of the public or private images to describe.' }),
          )
          .exactOptional(),
        Arns: z
          .intersection(
            ArnListSchema,
            z
              .any()
              .meta({
                description: 'The ARNs of the public, private, and shared images to describe.',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            VisibilityTypeSchema,
            z
              .any()
              .meta({
                description: 'The type of image (public, private, or shared) to describe. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeImagesResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeSessions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
      description:
        'Retrieves a list that describes the streaming sessions for a specified stack and fleet. If a UserId is provided for the stack and fleet, only streaming sessions for that user are described. If an authentication type is not provided, the default is to authenticate users using a streaming URL.',
      successDescription: 'Success',
    })
    .input(DescribeSessionsRequestSchema)
    .output(DescribeSessionsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeStacks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
      description:
        'Retrieves a list that describes one or more specified stacks, if the stack names are provided. Otherwise, all stacks in the account are described.',
      successDescription: 'Success',
    })
    .input(DescribeStacksRequestSchema)
    .output(DescribeStacksResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
      description: 'Retrieves a list that describes one or more usage report subscriptions.',
      successDescription: 'Success',
    })
    .input(DescribeUsageReportSubscriptionsRequestSchema)
    .output(DescribeUsageReportSubscriptionsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
      description:
        '<p>Retrieves a list that describes the UserStackAssociation objects. You must specify either or both of the following:</p> <ul> <li> <p>The stack name</p> </li> <li> <p>The user name (email address of the user associated with the stack) and the authentication type for the user</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(DescribeUserStackAssociationsRequestSchema)
    .output(DescribeUserStackAssociationsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDescribeUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsers',
      description: 'Retrieves a list that describes one or more specified users in the user pool.',
      successDescription: 'Success',
    })
    .input(DescribeUsersRequestSchema)
    .output(DescribeUsersResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDisableUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DisableUser',
      description:
        "Disables the specified user in the user pool. Users can't sign in to AppStream 2.0 until they are re-enabled. This action does not delete the user. ",
      successDescription: 'Success',
    })
    .input(DisableUserRequestSchema)
    .output(DisableUserResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet',
      description: 'Disassociates the specified application from the fleet.',
      successDescription: 'Success',
    })
    .input(DisassociateApplicationFleetRequestSchema)
    .output(DisassociateApplicationFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
      description: 'Deletes the specified application from the specified entitlement.',
      successDescription: 'Success',
    })
    .input(DisassociateApplicationFromEntitlementRequestSchema)
    .output(DisassociateApplicationFromEntitlementResultSchema),
  postXAmzTargetPhotonAdminProxyServiceDisassociateFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet',
      description: 'Disassociates the specified fleet from the specified stack.',
      successDescription: 'Success',
    })
    .input(DisassociateFleetRequestSchema)
    .output(DisassociateFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceEnableUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.EnableUser',
      description:
        'Enables a user in the user pool. After being enabled, users can sign in to AppStream 2.0 and open applications from the stacks to which they are assigned.',
      successDescription: 'Success',
    })
    .input(EnableUserRequestSchema)
    .output(EnableUserResultSchema),
  postXAmzTargetPhotonAdminProxyServiceExpireSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.ExpireSession',
      description: 'Immediately stops the specified streaming session.',
      successDescription: 'Success',
    })
    .input(ExpireSessionRequestSchema)
    .output(ExpireSessionResultSchema),
  postXAmzTargetPhotonAdminProxyServiceListAssociatedFleets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets',
      description: 'Retrieves the name of the fleet that is associated with the specified stack.',
      successDescription: 'Success',
    })
    .input(ListAssociatedFleetsRequestSchema)
    .output(ListAssociatedFleetsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceListAssociatedStacks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
      description: 'Retrieves the name of the stack with which the specified fleet is associated.',
      successDescription: 'Success',
    })
    .input(ListAssociatedStacksRequestSchema)
    .output(ListAssociatedStacksResultSchema),
  postXAmzTargetPhotonAdminProxyServiceListEntitledApplications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
      description: 'Retrieves a list of entitled applications.',
      successDescription: 'Success',
    })
    .input(ListEntitledApplicationsRequestSchema)
    .output(ListEntitledApplicationsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource',
      description:
        '<p>Retrieves a list of all tags for the specified AppStream 2.0 resource. You can tag AppStream 2.0 image builders, images, fleets, and stacks.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetPhotonAdminProxyServiceStartFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.StartFleet',
      description: 'Starts the specified fleet.',
      successDescription: 'Success',
    })
    .input(StartFleetRequestSchema)
    .output(StartFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceStartImageBuilder: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
      description: 'Starts the specified image builder.',
      successDescription: 'Success',
    })
    .input(StartImageBuilderRequestSchema)
    .output(StartImageBuilderResultSchema),
  postXAmzTargetPhotonAdminProxyServiceStopFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.StopFleet',
      description: 'Stops the specified fleet.',
      successDescription: 'Success',
    })
    .input(StopFleetRequestSchema)
    .output(StopFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceStopImageBuilder: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
      description: 'Stops the specified image builder.',
      successDescription: 'Success',
    })
    .input(StopImageBuilderRequestSchema)
    .output(StopImageBuilderResultSchema),
  postXAmzTargetPhotonAdminProxyServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.TagResource',
      description:
        '<p>Adds or overwrites one or more tags for the specified AppStream 2.0 resource. You can tag AppStream 2.0 image builders, images, fleets, and stacks.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, this operation updates its value.</p> <p>To list the current tags for your resources, use <a>ListTagsForResource</a>. To disassociate tags from your resources, use <a>UntagResource</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetPhotonAdminProxyServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.UntagResource',
      description:
        '<p>Disassociates one or more specified tags from the specified AppStream 2.0 resource.</p> <p>To list the current tags for your resources, use <a>ListTagsForResource</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetPhotonAdminProxyServiceUpdateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateApplication',
      description: 'Updates the specified application.',
      successDescription: 'Success',
    })
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResultSchema),
  postXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig',
      description:
        'Updates the specified Directory Config object in AppStream 2.0. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
      successDescription: 'Success',
    })
    .input(UpdateDirectoryConfigRequestSchema)
    .output(UpdateDirectoryConfigResultSchema),
  postXAmzTargetPhotonAdminProxyServiceUpdateEntitlement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
      description: 'Updates the specified entitlement.',
      successDescription: 'Success',
    })
    .input(UpdateEntitlementRequestSchema)
    .output(UpdateEntitlementResultSchema),
  postXAmzTargetPhotonAdminProxyServiceUpdateFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateFleet',
      description:
        "<p>Updates the specified fleet.</p> <p>If the fleet is in the <code>STOPPED</code> state, you can update any attribute except the fleet name.</p> <p>If the fleet is in the <code>RUNNING</code> state, you can update the following based on the fleet type:</p> <ul> <li> <p>Always-On and On-Demand fleet types</p> <p>You can update the <code>DisplayName</code>, <code>ComputeCapacity</code>, <code>ImageARN</code>, <code>ImageName</code>, <code>IdleDisconnectTimeoutInSeconds</code>, and <code>DisconnectTimeoutInSeconds</code> attributes.</p> </li> <li> <p>Elastic fleet type</p> <p>You can update the <code>DisplayName</code>, <code>IdleDisconnectTimeoutInSeconds</code>, <code>DisconnectTimeoutInSeconds</code>, <code>MaxConcurrentSessions</code>, <code>SessionScriptS3Location</code> and <code>UsbDeviceFilterStrings</code> attributes.</p> </li> </ul> <p>If the fleet is in the <code>STARTING</code> or <code>STOPPED</code> state, you can't update it.</p>",
      successDescription: 'Success',
    })
    .input(UpdateFleetRequestSchema)
    .output(UpdateFleetResultSchema),
  postXAmzTargetPhotonAdminProxyServiceUpdateImagePermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
      description: 'Adds or updates permissions for the specified private image. ',
      successDescription: 'Success',
    })
    .input(UpdateImagePermissionsRequestSchema)
    .output(UpdateImagePermissionsResultSchema),
  postXAmzTargetPhotonAdminProxyServiceUpdateStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateStack',
      description: 'Updates the specified fields for the specified stack.',
      successDescription: 'Success',
    })
    .input(UpdateStackRequestSchema)
    .output(UpdateStackResultSchema),
}
