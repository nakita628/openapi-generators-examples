import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptSharedDirectoryRequestSchema,
  AcceptSharedDirectoryResultSchema,
  AddIpRoutesRequestSchema,
  AddIpRoutesResultSchema,
  AddRegionRequestSchema,
  AddRegionResultSchema,
  AddTagsToResourceRequestSchema,
  AddTagsToResourceResultSchema,
  CancelSchemaExtensionRequestSchema,
  CancelSchemaExtensionResultSchema,
  ClientAuthenticationTypeSchema,
  ConnectDirectoryRequestSchema,
  ConnectDirectoryResultSchema,
  CreateAliasRequestSchema,
  CreateAliasResultSchema,
  CreateComputerRequestSchema,
  CreateComputerResultSchema,
  CreateConditionalForwarderRequestSchema,
  CreateConditionalForwarderResultSchema,
  CreateDirectoryRequestSchema,
  CreateDirectoryResultSchema,
  CreateLogSubscriptionRequestSchema,
  CreateLogSubscriptionResultSchema,
  CreateMicrosoftADRequestSchema,
  CreateMicrosoftADResultSchema,
  CreateSnapshotRequestSchema,
  CreateSnapshotResultSchema,
  CreateTrustRequestSchema,
  CreateTrustResultSchema,
  DeleteConditionalForwarderRequestSchema,
  DeleteConditionalForwarderResultSchema,
  DeleteDirectoryRequestSchema,
  DeleteDirectoryResultSchema,
  DeleteLogSubscriptionRequestSchema,
  DeleteLogSubscriptionResultSchema,
  DeleteSnapshotRequestSchema,
  DeleteSnapshotResultSchema,
  DeleteTrustRequestSchema,
  DeleteTrustResultSchema,
  DeregisterCertificateRequestSchema,
  DeregisterCertificateResultSchema,
  DeregisterEventTopicRequestSchema,
  DeregisterEventTopicResultSchema,
  DescribeCertificateRequestSchema,
  DescribeCertificateResultSchema,
  DescribeClientAuthenticationSettingsResultSchema,
  DescribeConditionalForwardersRequestSchema,
  DescribeConditionalForwardersResultSchema,
  DescribeDirectoriesResultSchema,
  DescribeDomainControllersResultSchema,
  DescribeEventTopicsRequestSchema,
  DescribeEventTopicsResultSchema,
  DescribeLDAPSSettingsResultSchema,
  DescribeRegionsResultSchema,
  DescribeSettingsRequestSchema,
  DescribeSettingsResultSchema,
  DescribeSharedDirectoriesResultSchema,
  DescribeSnapshotsResultSchema,
  DescribeTrustsResultSchema,
  DescribeUpdateDirectoryResultSchema,
  DirectoryIdSchema,
  DirectoryIdsSchema,
  DisableClientAuthenticationRequestSchema,
  DisableClientAuthenticationResultSchema,
  DisableLDAPSRequestSchema,
  DisableLDAPSResultSchema,
  DisableRadiusRequestSchema,
  DisableRadiusResultSchema,
  DisableSsoRequestSchema,
  DisableSsoResultSchema,
  DomainControllerIdsSchema,
  EnableClientAuthenticationRequestSchema,
  EnableClientAuthenticationResultSchema,
  EnableLDAPSRequestSchema,
  EnableLDAPSResultSchema,
  EnableRadiusRequestSchema,
  EnableRadiusResultSchema,
  EnableSsoRequestSchema,
  EnableSsoResultSchema,
  GetDirectoryLimitsRequestSchema,
  GetDirectoryLimitsResultSchema,
  GetSnapshotLimitsRequestSchema,
  GetSnapshotLimitsResultSchema,
  LDAPSTypeSchema,
  ListCertificatesResultSchema,
  ListIpRoutesResultSchema,
  ListLogSubscriptionsResultSchema,
  ListSchemaExtensionsResultSchema,
  ListTagsForResourceResultSchema,
  RegionNameSchema,
  RegisterCertificateRequestSchema,
  RegisterCertificateResultSchema,
  RegisterEventTopicRequestSchema,
  RegisterEventTopicResultSchema,
  RejectSharedDirectoryRequestSchema,
  RejectSharedDirectoryResultSchema,
  RemoveIpRoutesRequestSchema,
  RemoveIpRoutesResultSchema,
  RemoveRegionRequestSchema,
  RemoveRegionResultSchema,
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
  ResetUserPasswordRequestSchema,
  ResetUserPasswordResultSchema,
  ResourceIdSchema,
  RestoreFromSnapshotRequestSchema,
  RestoreFromSnapshotResultSchema,
  ShareDirectoryRequestSchema,
  ShareDirectoryResultSchema,
  SnapshotIdsSchema,
  StartSchemaExtensionRequestSchema,
  StartSchemaExtensionResultSchema,
  TrustIdsSchema,
  UnshareDirectoryRequestSchema,
  UnshareDirectoryResultSchema,
  UpdateConditionalForwarderRequestSchema,
  UpdateConditionalForwarderResultSchema,
  UpdateDirectorySetupRequestSchema,
  UpdateDirectorySetupResultSchema,
  UpdateNumberOfDomainControllersRequestSchema,
  UpdateNumberOfDomainControllersResultSchema,
  UpdateRadiusRequestSchema,
  UpdateRadiusResultSchema,
  UpdateSettingsRequestSchema,
  UpdateSettingsResultSchema,
  UpdateTrustRequestSchema,
  UpdateTrustResultSchema,
  UpdateTypeSchema,
  VerifyTrustRequestSchema,
  VerifyTrustResultSchema,
} from './components'

export const contract = {
  postXAmzTargetDirectoryService20150416AcceptSharedDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory',
      description:
        'Accepts a directory sharing request that was sent from the directory owner account.',
      successDescription: 'Success',
    })
    .input(AcceptSharedDirectoryRequestSchema)
    .output(AcceptSharedDirectoryResultSchema),
  postXAmzTargetDirectoryService20150416AddIpRoutes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.AddIpRoutes',
      description:
        '<p>If the DNS server for your self-managed domain uses a publicly addressable IP address, you must add a CIDR address block to correctly route traffic to and from your Microsoft AD on Amazon Web Services. <i>AddIpRoutes</i> adds this address block. You can also use <i>AddIpRoutes</i> to facilitate routing traffic that uses public IP ranges from your Microsoft AD on Amazon Web Services to a peer VPC. </p> <p>Before you call <i>AddIpRoutes</i>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <i>AddIpRoutes</i> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      successDescription: 'Success',
    })
    .input(AddIpRoutesRequestSchema)
    .output(AddIpRoutesResultSchema),
  postXAmzTargetDirectoryService20150416AddRegion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.AddRegion',
      description:
        'Adds two domain controllers in the specified Region for the specified directory.',
      successDescription: 'Success',
    })
    .input(AddRegionRequestSchema)
    .output(AddRegionResultSchema),
  postXAmzTargetDirectoryService20150416AddTagsToResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.AddTagsToResource',
      description:
        'Adds or overwrites one or more tags for the specified directory. Each directory can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique to each resource.',
      successDescription: 'Success',
    })
    .input(AddTagsToResourceRequestSchema)
    .output(AddTagsToResourceResultSchema),
  postXAmzTargetDirectoryService20150416CancelSchemaExtension: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension',
      description:
        'Cancels an in-progress schema extension to a Microsoft AD directory. Once a schema extension has started replicating to all domain controllers, the task can no longer be canceled. A schema extension can be canceled during any of the following states; <code>Initializing</code>, <code>CreatingSnapshot</code>, and <code>UpdatingSchema</code>.',
      successDescription: 'Success',
    })
    .input(CancelSchemaExtensionRequestSchema)
    .output(CancelSchemaExtensionResultSchema),
  postXAmzTargetDirectoryService20150416ConnectDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.ConnectDirectory',
      description:
        '<p>Creates an AD Connector to connect to a self-managed directory.</p> <p>Before you call <code>ConnectDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>ConnectDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      successDescription: 'Success',
    })
    .input(ConnectDirectoryRequestSchema)
    .output(ConnectDirectoryResultSchema),
  postXAmzTargetDirectoryService20150416CreateAlias: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CreateAlias',
      description:
        '<p>Creates an alias for a directory and assigns the alias to the directory. The alias is used to construct the access URL for the directory, such as <code>http://&lt;alias&gt;.awsapps.com</code>.</p> <important> <p>After an alias has been created, it cannot be deleted or reused, so this operation should only be used when absolutely necessary.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateAliasRequestSchema)
    .output(CreateAliasResultSchema),
  postXAmzTargetDirectoryService20150416CreateComputer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CreateComputer',
      description: 'Creates an Active Directory computer object in the specified directory.',
      successDescription: 'Success',
    })
    .input(CreateComputerRequestSchema)
    .output(CreateComputerResultSchema),
  postXAmzTargetDirectoryService20150416CreateConditionalForwarder: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder',
      description:
        'Creates a conditional forwarder associated with your Amazon Web Services directory. Conditional forwarders are required in order to set up a trust relationship with another domain. The conditional forwarder points to the trusted domain.',
      successDescription: 'Success',
    })
    .input(CreateConditionalForwarderRequestSchema)
    .output(CreateConditionalForwarderResultSchema),
  postXAmzTargetDirectoryService20150416CreateDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CreateDirectory',
      description:
        '<p>Creates a Simple AD directory. For more information, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_simple_ad.html">Simple Active Directory</a> in the <i>Directory Service Admin Guide</i>.</p> <p>Before you call <code>CreateDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>CreateDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDirectoryRequestSchema)
    .output(CreateDirectoryResultSchema),
  postXAmzTargetDirectoryService20150416CreateLogSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription',
      description:
        'Creates a subscription to forward real-time Directory Service domain controller security logs to the specified Amazon CloudWatch log group in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(CreateLogSubscriptionRequestSchema)
    .output(CreateLogSubscriptionResultSchema),
  postXAmzTargetDirectoryService20150416CreateMicrosoftAD: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD',
      description:
        '<p>Creates a Microsoft AD directory in the Amazon Web Services Cloud. For more information, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_microsoft_ad.html">Managed Microsoft AD</a> in the <i>Directory Service Admin Guide</i>.</p> <p>Before you call <i>CreateMicrosoftAD</i>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <i>CreateMicrosoftAD</i> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateMicrosoftADRequestSchema)
    .output(CreateMicrosoftADResultSchema),
  postXAmzTargetDirectoryService20150416CreateSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CreateSnapshot',
      description:
        '<p>Creates a snapshot of a Simple AD or Microsoft AD directory in the Amazon Web Services cloud.</p> <note> <p>You cannot take snapshots of AD Connector directories.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateSnapshotRequestSchema)
    .output(CreateSnapshotResultSchema),
  postXAmzTargetDirectoryService20150416CreateTrust: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.CreateTrust',
      description:
        '<p>Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials.</p> <p>This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain. You can create either a forest trust or an external trust.</p>',
      successDescription: 'Success',
    })
    .input(CreateTrustRequestSchema)
    .output(CreateTrustResultSchema),
  postXAmzTargetDirectoryService20150416DeleteConditionalForwarder: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder',
      description:
        'Deletes a conditional forwarder that has been set up for your Amazon Web Services directory.',
      successDescription: 'Success',
    })
    .input(DeleteConditionalForwarderRequestSchema)
    .output(DeleteConditionalForwarderResultSchema),
  postXAmzTargetDirectoryService20150416DeleteDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DeleteDirectory',
      description:
        '<p>Deletes an Directory Service directory.</p> <p>Before you call <code>DeleteDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>DeleteDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDirectoryRequestSchema)
    .output(DeleteDirectoryResultSchema),
  postXAmzTargetDirectoryService20150416DeleteLogSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription',
      description: 'Deletes the specified log subscription.',
      successDescription: 'Success',
    })
    .input(DeleteLogSubscriptionRequestSchema)
    .output(DeleteLogSubscriptionResultSchema),
  postXAmzTargetDirectoryService20150416DeleteSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot',
      description: 'Deletes a directory snapshot.',
      successDescription: 'Success',
    })
    .input(DeleteSnapshotRequestSchema)
    .output(DeleteSnapshotResultSchema),
  postXAmzTargetDirectoryService20150416DeleteTrust: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DeleteTrust',
      description:
        'Deletes an existing trust relationship between your Managed Microsoft AD directory and an external domain.',
      successDescription: 'Success',
    })
    .input(DeleteTrustRequestSchema)
    .output(DeleteTrustResultSchema),
  postXAmzTargetDirectoryService20150416DeregisterCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate',
      description:
        'Deletes from the system the certificate that was registered for secure LDAP or client certificate authentication.',
      successDescription: 'Success',
    })
    .input(DeregisterCertificateRequestSchema)
    .output(DeregisterCertificateResultSchema),
  postXAmzTargetDirectoryService20150416DeregisterEventTopic: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic',
      description:
        'Removes the specified directory as a publisher to the specified Amazon SNS topic.',
      successDescription: 'Success',
    })
    .input(DeregisterEventTopicRequestSchema)
    .output(DeregisterEventTopicResultSchema),
  postXAmzTargetDirectoryService20150416DescribeCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeCertificate',
      description:
        'Displays information about the certificate registered for secure LDAP or client certificate authentication.',
      successDescription: 'Success',
    })
    .input(DescribeCertificateRequestSchema)
    .output(DescribeCertificateResultSchema),
  postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings',
      description:
        'Retrieves information about the type of client authentication for the specified directory, if the type is specified. If no type is specified, information about all client authentication types that are supported for the specified directory is retrieved. Currently, only <code>SmartCard</code> is supported. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the directory for which to retrieve information.',
            }),
        ),
        Type: z
          .intersection(
            ClientAuthenticationTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeClientAuthenticationSettingsResultSchema),
  postXAmzTargetDirectoryService20150416DescribeConditionalForwarders: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders',
      description:
        '<p>Obtains information about the conditional forwarders for this account.</p> <p>If no input parameters are provided for RemoteDomainNames, this request describes all conditional forwarders for the specified directory ID.</p>',
      successDescription: 'Success',
    })
    .input(DescribeConditionalForwardersRequestSchema)
    .output(DescribeConditionalForwardersResultSchema),
  postXAmzTargetDirectoryService20150416DescribeDirectories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeDirectories',
      description:
        '<p>Obtains information about the directories that belong to this account.</p> <p>You can retrieve information about specific directories by passing the directory identifiers in the <code>DirectoryIds</code> parameter. Otherwise, all directories that belong to the current account are returned.</p> <p>This operation supports pagination with the use of the <code>NextToken</code> request and response parameters. If more results are available, the <code>DescribeDirectoriesResult.NextToken</code> member contains a token that you pass in the next call to <a>DescribeDirectories</a> to retrieve the next set of items.</p> <p>You can also specify a maximum number of return results with the <code>Limit</code> parameter.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryIds: z
          .intersection(
            DirectoryIdsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeDirectoriesResultSchema),
  postXAmzTargetDirectoryService20150416DescribeDomainControllers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers',
      description: 'Provides information about any domain controllers in your directory.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'Identifier of the directory for which to retrieve the domain controller information.',
            }),
        ),
        DomainControllerIds: z
          .intersection(
            DomainControllerIdsSchema,
            z
              .any()
              .meta({
                description:
                  'A list of identifiers for the domain controllers whose information will be provided.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeDomainControllersResultSchema),
  postXAmzTargetDirectoryService20150416DescribeEventTopics: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics',
      description:
        '<p>Obtains information about which Amazon SNS topics receive status messages from the specified directory.</p> <p>If no input parameters are provided, such as DirectoryId or TopicName, this request describes all of the associations in the account.</p>',
      successDescription: 'Success',
    })
    .input(DescribeEventTopicsRequestSchema)
    .output(DescribeEventTopicsResultSchema),
  postXAmzTargetDirectoryService20150416DescribeLDAPSSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings',
      description: 'Describes the status of LDAP security for the specified directory.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z.any().meta({ description: 'The identifier of the directory.' }),
        ),
        Type: z
          .intersection(
            LDAPSTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeLDAPSSettingsResultSchema),
  postXAmzTargetDirectoryService20150416DescribeRegions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeRegions',
      description:
        'Provides information about the Regions that are configured for multi-Region replication.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z.any().meta({ description: 'The identifier of the directory.' }),
        ),
        RegionName: z
          .intersection(
            RegionNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the Region. For example, <code>us-east-1</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRegionsResultSchema),
  postXAmzTargetDirectoryService20150416DescribeSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeSettings',
      description:
        'Retrieves information about the configurable settings for the specified directory.',
      successDescription: 'Success',
    })
    .input(DescribeSettingsRequestSchema)
    .output(DescribeSettingsResultSchema),
  postXAmzTargetDirectoryService20150416DescribeSharedDirectories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories',
      description: 'Returns the shared directories in your account. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OwnerDirectoryId: z.intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'Returns the identifier of the directory in the directory owner account. ',
            }),
        ),
        SharedDirectoryIds: z
          .intersection(
            DirectoryIdsSchema,
            z
              .any()
              .meta({
                description: 'A list of identifiers of all shared directories in your account. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSharedDirectoriesResultSchema),
  postXAmzTargetDirectoryService20150416DescribeSnapshots: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots',
      description:
        '<p>Obtains information about the directory snapshots that belong to this account.</p> <p>This operation supports pagination with the use of the <i>NextToken</i> request and response parameters. If more results are available, the <i>DescribeSnapshots.NextToken</i> member contains a token that you pass in the next call to <a>DescribeSnapshots</a> to retrieve the next set of items.</p> <p>You can also specify a maximum number of return results with the <i>Limit</i> parameter.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z
          .intersection(
            DirectoryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier of the directory for which to retrieve snapshot information.',
              }),
          )
          .exactOptional(),
        SnapshotIds: z
          .intersection(
            SnapshotIdsSchema,
            z
              .any()
              .meta({
                description:
                  'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSnapshotsResultSchema),
  postXAmzTargetDirectoryService20150416DescribeTrusts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeTrusts',
      description:
        '<p>Obtains information about the trust relationships for this account.</p> <p>If no input parameters are provided, such as DirectoryId or TrustIds, this request describes all the trust relationships belonging to the account.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z
          .intersection(
            DirectoryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
              }),
          )
          .exactOptional(),
        TrustIds: z
          .intersection(
            TrustIdsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeTrustsResultSchema),
  postXAmzTargetDirectoryService20150416DescribeUpdateDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory',
      description: ' Describes the updates of a directory for a particular update type. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z.any().meta({ description: ' The unique identifier of the directory. ' }),
        ),
        UpdateType: z.intersection(
          UpdateTypeSchema,
          z
            .any()
            .meta({ description: ' The type of updates you want to describe for the directory. ' }),
        ),
        RegionName: z
          .intersection(
            RegionNameSchema,
            z.any().meta({ description: ' The name of the Region. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeUpdateDirectoryResultSchema),
  postXAmzTargetDirectoryService20150416DisableClientAuthentication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication',
      description:
        'Disables alternative client authentication methods for the specified directory. ',
      successDescription: 'Success',
    })
    .input(DisableClientAuthenticationRequestSchema)
    .output(DisableClientAuthenticationResultSchema),
  postXAmzTargetDirectoryService20150416DisableLDAPS: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DisableLDAPS',
      description: 'Deactivates LDAP secure calls for the specified directory.',
      successDescription: 'Success',
    })
    .input(DisableLDAPSRequestSchema)
    .output(DisableLDAPSResultSchema),
  postXAmzTargetDirectoryService20150416DisableRadius: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DisableRadius',
      description:
        'Disables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.',
      successDescription: 'Success',
    })
    .input(DisableRadiusRequestSchema)
    .output(DisableRadiusResultSchema),
  postXAmzTargetDirectoryService20150416DisableSso: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.DisableSso',
      description: 'Disables single-sign on for a directory.',
      successDescription: 'Success',
    })
    .input(DisableSsoRequestSchema)
    .output(DisableSsoResultSchema),
  postXAmzTargetDirectoryService20150416EnableClientAuthentication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication',
      description: 'Enables alternative client authentication methods for the specified directory.',
      successDescription: 'Success',
    })
    .input(EnableClientAuthenticationRequestSchema)
    .output(EnableClientAuthenticationResultSchema),
  postXAmzTargetDirectoryService20150416EnableLDAPS: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.EnableLDAPS',
      description:
        'Activates the switch for the specific directory to always use LDAP secure calls.',
      successDescription: 'Success',
    })
    .input(EnableLDAPSRequestSchema)
    .output(EnableLDAPSResultSchema),
  postXAmzTargetDirectoryService20150416EnableRadius: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.EnableRadius',
      description:
        'Enables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.',
      successDescription: 'Success',
    })
    .input(EnableRadiusRequestSchema)
    .output(EnableRadiusResultSchema),
  postXAmzTargetDirectoryService20150416EnableSso: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.EnableSso',
      description:
        'Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately.',
      successDescription: 'Success',
    })
    .input(EnableSsoRequestSchema)
    .output(EnableSsoResultSchema),
  postXAmzTargetDirectoryService20150416GetDirectoryLimits: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits',
      description: 'Obtains directory limit information for the current Region.',
      successDescription: 'Success',
    })
    .input(GetDirectoryLimitsRequestSchema)
    .output(GetDirectoryLimitsResultSchema),
  postXAmzTargetDirectoryService20150416GetSnapshotLimits: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits',
      description: 'Obtains the manual snapshot limits for a directory.',
      successDescription: 'Success',
    })
    .input(GetSnapshotLimitsRequestSchema)
    .output(GetSnapshotLimitsResultSchema),
  postXAmzTargetDirectoryService20150416ListCertificates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.ListCertificates',
      description:
        'For the specified directory, lists all the certificates registered for a secure LDAP or client certificate authentication.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z.any().meta({ description: 'The identifier of the directory.' }),
        ),
      }),
    )
    .output(ListCertificatesResultSchema),
  postXAmzTargetDirectoryService20150416ListIpRoutes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.ListIpRoutes',
      description: 'Lists the address blocks that you have added to a directory.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
            }),
        ),
      }),
    )
    .output(ListIpRoutesResultSchema),
  postXAmzTargetDirectoryService20150416ListLogSubscriptions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions',
      description: 'Lists the active log subscriptions for the Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z
          .intersection(
            DirectoryIdSchema,
            z
              .any()
              .meta({
                description:
                  'If a <i>DirectoryID</i> is provided, lists only the log subscription associated with that directory. If no <i>DirectoryId</i> is provided, lists all log subscriptions associated with your Amazon Web Services account. If there are no log subscriptions for the Amazon Web Services account or the directory, an empty list will be returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLogSubscriptionsResultSchema),
  postXAmzTargetDirectoryService20150416ListSchemaExtensions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions',
      description: 'Lists all schema extensions applied to a Microsoft AD Directory.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the directory from which to retrieve the schema extension information.',
            }),
        ),
      }),
    )
    .output(ListSchemaExtensionsResultSchema),
  postXAmzTargetDirectoryService20150416ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.ListTagsForResource',
      description: 'Lists all tags on a directory.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description: 'Identifier (ID) of the directory for which you want to retrieve tags.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResultSchema),
  postXAmzTargetDirectoryService20150416RegisterCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.RegisterCertificate',
      description:
        'Registers a certificate for a secure LDAP or client certificate authentication.',
      successDescription: 'Success',
    })
    .input(RegisterCertificateRequestSchema)
    .output(RegisterCertificateResultSchema),
  postXAmzTargetDirectoryService20150416RegisterEventTopic: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic',
      description:
        'Associates a directory with an Amazon SNS topic. This establishes the directory as a publisher to the specified Amazon SNS topic. You can then receive email or text (SMS) messages when the status of your directory changes. You get notified if your directory goes from an Active status to an Impaired or Inoperable status. You also receive a notification when the directory returns to an Active status.',
      successDescription: 'Success',
    })
    .input(RegisterEventTopicRequestSchema)
    .output(RegisterEventTopicResultSchema),
  postXAmzTargetDirectoryService20150416RejectSharedDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory',
      description:
        'Rejects a directory sharing request that was sent from the directory owner account.',
      successDescription: 'Success',
    })
    .input(RejectSharedDirectoryRequestSchema)
    .output(RejectSharedDirectoryResultSchema),
  postXAmzTargetDirectoryService20150416RemoveIpRoutes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes',
      description: 'Removes IP address blocks from a directory.',
      successDescription: 'Success',
    })
    .input(RemoveIpRoutesRequestSchema)
    .output(RemoveIpRoutesResultSchema),
  postXAmzTargetDirectoryService20150416RemoveRegion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.RemoveRegion',
      description:
        'Stops all replication and removes the domain controllers from the specified Region. You cannot remove the primary Region with this operation. Instead, use the <code>DeleteDirectory</code> API.',
      successDescription: 'Success',
    })
    .input(RemoveRegionRequestSchema)
    .output(RemoveRegionResultSchema),
  postXAmzTargetDirectoryService20150416RemoveTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource',
      description: 'Removes tags from a directory.',
      successDescription: 'Success',
    })
    .input(RemoveTagsFromResourceRequestSchema)
    .output(RemoveTagsFromResourceResultSchema),
  postXAmzTargetDirectoryService20150416ResetUserPassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.ResetUserPassword',
      description:
        '<p>Resets the password for any user in your Managed Microsoft AD or Simple AD directory.</p> <p>You can reset the password for any user in your directory with the following exceptions:</p> <ul> <li> <p>For Simple AD, you cannot reset the password for any user that is a member of either the <b>Domain Admins</b> or <b>Enterprise Admins</b> group except for the administrator user.</p> </li> <li> <p>For Managed Microsoft AD, you can only reset the password for a user that is in an OU based off of the NetBIOS name that you typed when you created your directory. For example, you cannot reset the password for a user in the <b>Amazon Web Services Reserved</b> OU. For more information about the OU structure for an Managed Microsoft AD directory, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_getting_started_what_gets_created.html">What Gets Created</a> in the <i>Directory Service Administration Guide</i>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(ResetUserPasswordRequestSchema)
    .output(ResetUserPasswordResultSchema),
  postXAmzTargetDirectoryService20150416RestoreFromSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot',
      description:
        '<p>Restores a directory using an existing directory snapshot.</p> <p>When you restore a directory from a snapshot, any changes made to the directory after the snapshot date are overwritten.</p> <p>This action returns as soon as the restore operation is initiated. You can monitor the progress of the restore operation by calling the <a>DescribeDirectories</a> operation with the directory identifier. When the <b>DirectoryDescription.Stage</b> value changes to <code>Active</code>, the restore operation is complete.</p>',
      successDescription: 'Success',
    })
    .input(RestoreFromSnapshotRequestSchema)
    .output(RestoreFromSnapshotResultSchema),
  postXAmzTargetDirectoryService20150416ShareDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.ShareDirectory',
      description:
        '<p>Shares a specified directory (<code>DirectoryId</code>) in your Amazon Web Services account (directory owner) with another Amazon Web Services account (directory consumer). With this operation you can use your directory from any Amazon Web Services account and from any Amazon VPC within an Amazon Web Services Region.</p> <p>When you share your Managed Microsoft AD directory, Directory Service creates a shared directory in the directory consumer account. This shared directory contains the metadata to provide access to the directory within the directory owner account. The shared directory is visible in all VPCs in the directory consumer account.</p> <p>The <code>ShareMethod</code> parameter determines whether the specified directory can be shared between Amazon Web Services accounts inside the same Amazon Web Services organization (<code>ORGANIZATIONS</code>). It also determines whether you can share the directory with any other Amazon Web Services account either inside or outside of the organization (<code>HANDSHAKE</code>).</p> <p>The <code>ShareNotes</code> parameter is only used when <code>HANDSHAKE</code> is called, which sends a directory sharing request to the directory consumer. </p>',
      successDescription: 'Success',
    })
    .input(ShareDirectoryRequestSchema)
    .output(ShareDirectoryResultSchema),
  postXAmzTargetDirectoryService20150416StartSchemaExtension: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension',
      description: 'Applies a schema extension to a Microsoft AD directory.',
      successDescription: 'Success',
    })
    .input(StartSchemaExtensionRequestSchema)
    .output(StartSchemaExtensionResultSchema),
  postXAmzTargetDirectoryService20150416UnshareDirectory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.UnshareDirectory',
      description:
        'Stops the directory sharing between the directory owner and consumer accounts. ',
      successDescription: 'Success',
    })
    .input(UnshareDirectoryRequestSchema)
    .output(UnshareDirectoryResultSchema),
  postXAmzTargetDirectoryService20150416UpdateConditionalForwarder: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder',
      description:
        'Updates a conditional forwarder that has been set up for your Amazon Web Services directory.',
      successDescription: 'Success',
    })
    .input(UpdateConditionalForwarderRequestSchema)
    .output(UpdateConditionalForwarderResultSchema),
  postXAmzTargetDirectoryService20150416UpdateDirectorySetup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup',
      description: ' Updates the directory for a particular update type. ',
      successDescription: 'Success',
    })
    .input(UpdateDirectorySetupRequestSchema)
    .output(UpdateDirectorySetupResultSchema),
  postXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers',
      description:
        'Adds or removes domain controllers to or from the directory. Based on the difference between current value and new value (provided through this API call), domain controllers will be added or removed. It may take up to 45 minutes for any new domain controllers to become fully active once the requested number of domain controllers is updated. During this time, you cannot make another update request.',
      successDescription: 'Success',
    })
    .input(UpdateNumberOfDomainControllersRequestSchema)
    .output(UpdateNumberOfDomainControllersResultSchema),
  postXAmzTargetDirectoryService20150416UpdateRadius: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.UpdateRadius',
      description:
        'Updates the Remote Authentication Dial In User Service (RADIUS) server information for an AD Connector or Microsoft AD directory.',
      successDescription: 'Success',
    })
    .input(UpdateRadiusRequestSchema)
    .output(UpdateRadiusResultSchema),
  postXAmzTargetDirectoryService20150416UpdateSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.UpdateSettings',
      description: 'Updates the configurable settings for the specified directory.',
      successDescription: 'Success',
    })
    .input(UpdateSettingsRequestSchema)
    .output(UpdateSettingsResultSchema),
  postXAmzTargetDirectoryService20150416UpdateTrust: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.UpdateTrust',
      description:
        'Updates the trust that has been set up between your Managed Microsoft AD directory and an self-managed Active Directory.',
      successDescription: 'Success',
    })
    .input(UpdateTrustRequestSchema)
    .output(UpdateTrustResultSchema),
  postXAmzTargetDirectoryService20150416VerifyTrust: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DirectoryService_20150416.VerifyTrust',
      description:
        '<p>Directory Service for Microsoft Active Directory allows you to configure and verify trust relationships.</p> <p>This action verifies a trust relationship between your Managed Microsoft AD directory and an external domain.</p>',
      successDescription: 'Success',
    })
    .input(VerifyTrustRequestSchema)
    .output(VerifyTrustResultSchema),
}
