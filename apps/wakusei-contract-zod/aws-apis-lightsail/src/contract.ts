import { oc } from '@orpc/contract'
import {
  AllocateStaticIpRequestSchema,
  AllocateStaticIpResultSchema,
  AttachCertificateToDistributionRequestSchema,
  AttachCertificateToDistributionResultSchema,
  AttachDiskRequestSchema,
  AttachDiskResultSchema,
  AttachInstancesToLoadBalancerRequestSchema,
  AttachInstancesToLoadBalancerResultSchema,
  AttachLoadBalancerTlsCertificateRequestSchema,
  AttachLoadBalancerTlsCertificateResultSchema,
  AttachStaticIpRequestSchema,
  AttachStaticIpResultSchema,
  CloseInstancePublicPortsRequestSchema,
  CloseInstancePublicPortsResultSchema,
  ContainerServicesListResultSchema,
  CopySnapshotRequestSchema,
  CopySnapshotResultSchema,
  CreateBucketAccessKeyRequestSchema,
  CreateBucketAccessKeyResultSchema,
  CreateBucketRequestSchema,
  CreateBucketResultSchema,
  CreateCertificateRequestSchema,
  CreateCertificateResultSchema,
  CreateCloudFormationStackRequestSchema,
  CreateCloudFormationStackResultSchema,
  CreateContactMethodRequestSchema,
  CreateContactMethodResultSchema,
  CreateContainerServiceDeploymentRequestSchema,
  CreateContainerServiceDeploymentResultSchema,
  CreateContainerServiceRegistryLoginRequestSchema,
  CreateContainerServiceRegistryLoginResultSchema,
  CreateContainerServiceRequestSchema,
  CreateContainerServiceResultSchema,
  CreateDiskFromSnapshotRequestSchema,
  CreateDiskFromSnapshotResultSchema,
  CreateDiskRequestSchema,
  CreateDiskResultSchema,
  CreateDiskSnapshotRequestSchema,
  CreateDiskSnapshotResultSchema,
  CreateDistributionRequestSchema,
  CreateDistributionResultSchema,
  CreateDomainEntryRequestSchema,
  CreateDomainEntryResultSchema,
  CreateDomainRequestSchema,
  CreateDomainResultSchema,
  CreateGUISessionAccessDetailsRequestSchema,
  CreateGUISessionAccessDetailsResultSchema,
  CreateInstanceSnapshotRequestSchema,
  CreateInstanceSnapshotResultSchema,
  CreateInstancesFromSnapshotRequestSchema,
  CreateInstancesFromSnapshotResultSchema,
  CreateInstancesRequestSchema,
  CreateInstancesResultSchema,
  CreateKeyPairRequestSchema,
  CreateKeyPairResultSchema,
  CreateLoadBalancerRequestSchema,
  CreateLoadBalancerResultSchema,
  CreateLoadBalancerTlsCertificateRequestSchema,
  CreateLoadBalancerTlsCertificateResultSchema,
  CreateRelationalDatabaseFromSnapshotRequestSchema,
  CreateRelationalDatabaseFromSnapshotResultSchema,
  CreateRelationalDatabaseRequestSchema,
  CreateRelationalDatabaseResultSchema,
  CreateRelationalDatabaseSnapshotRequestSchema,
  CreateRelationalDatabaseSnapshotResultSchema,
  DeleteAlarmRequestSchema,
  DeleteAlarmResultSchema,
  DeleteAutoSnapshotRequestSchema,
  DeleteAutoSnapshotResultSchema,
  DeleteBucketAccessKeyRequestSchema,
  DeleteBucketAccessKeyResultSchema,
  DeleteBucketRequestSchema,
  DeleteBucketResultSchema,
  DeleteCertificateRequestSchema,
  DeleteCertificateResultSchema,
  DeleteContactMethodRequestSchema,
  DeleteContactMethodResultSchema,
  DeleteContainerImageRequestSchema,
  DeleteContainerImageResultSchema,
  DeleteContainerServiceRequestSchema,
  DeleteContainerServiceResultSchema,
  DeleteDiskRequestSchema,
  DeleteDiskResultSchema,
  DeleteDiskSnapshotRequestSchema,
  DeleteDiskSnapshotResultSchema,
  DeleteDistributionRequestSchema,
  DeleteDistributionResultSchema,
  DeleteDomainEntryRequestSchema,
  DeleteDomainEntryResultSchema,
  DeleteDomainRequestSchema,
  DeleteDomainResultSchema,
  DeleteInstanceRequestSchema,
  DeleteInstanceResultSchema,
  DeleteInstanceSnapshotRequestSchema,
  DeleteInstanceSnapshotResultSchema,
  DeleteKeyPairRequestSchema,
  DeleteKeyPairResultSchema,
  DeleteKnownHostKeysRequestSchema,
  DeleteKnownHostKeysResultSchema,
  DeleteLoadBalancerRequestSchema,
  DeleteLoadBalancerResultSchema,
  DeleteLoadBalancerTlsCertificateRequestSchema,
  DeleteLoadBalancerTlsCertificateResultSchema,
  DeleteRelationalDatabaseRequestSchema,
  DeleteRelationalDatabaseResultSchema,
  DeleteRelationalDatabaseSnapshotRequestSchema,
  DeleteRelationalDatabaseSnapshotResultSchema,
  DetachCertificateFromDistributionRequestSchema,
  DetachCertificateFromDistributionResultSchema,
  DetachDiskRequestSchema,
  DetachDiskResultSchema,
  DetachInstancesFromLoadBalancerRequestSchema,
  DetachInstancesFromLoadBalancerResultSchema,
  DetachStaticIpRequestSchema,
  DetachStaticIpResultSchema,
  DisableAddOnRequestSchema,
  DisableAddOnResultSchema,
  DownloadDefaultKeyPairRequestSchema,
  DownloadDefaultKeyPairResultSchema,
  EnableAddOnRequestSchema,
  EnableAddOnResultSchema,
  ExportSnapshotRequestSchema,
  ExportSnapshotResultSchema,
  GetActiveNamesRequestSchema,
  GetActiveNamesResultSchema,
  GetAlarmsRequestSchema,
  GetAlarmsResultSchema,
  GetAutoSnapshotsRequestSchema,
  GetAutoSnapshotsResultSchema,
  GetBlueprintsRequestSchema,
  GetBlueprintsResultSchema,
  GetBucketAccessKeysRequestSchema,
  GetBucketAccessKeysResultSchema,
  GetBucketBundlesRequestSchema,
  GetBucketBundlesResultSchema,
  GetBucketMetricDataRequestSchema,
  GetBucketMetricDataResultSchema,
  GetBucketsRequestSchema,
  GetBucketsResultSchema,
  GetBundlesRequestSchema,
  GetBundlesResultSchema,
  GetCertificatesRequestSchema,
  GetCertificatesResultSchema,
  GetCloudFormationStackRecordsRequestSchema,
  GetCloudFormationStackRecordsResultSchema,
  GetContactMethodsRequestSchema,
  GetContactMethodsResultSchema,
  GetContainerAPIMetadataRequestSchema,
  GetContainerAPIMetadataResultSchema,
  GetContainerImagesRequestSchema,
  GetContainerImagesResultSchema,
  GetContainerLogRequestSchema,
  GetContainerLogResultSchema,
  GetContainerServiceDeploymentsRequestSchema,
  GetContainerServiceDeploymentsResultSchema,
  GetContainerServiceMetricDataRequestSchema,
  GetContainerServiceMetricDataResultSchema,
  GetContainerServicePowersRequestSchema,
  GetContainerServicePowersResultSchema,
  GetContainerServicesRequestSchema,
  GetCostEstimateRequestSchema,
  GetCostEstimateResultSchema,
  GetDiskRequestSchema,
  GetDiskResultSchema,
  GetDiskSnapshotRequestSchema,
  GetDiskSnapshotResultSchema,
  GetDiskSnapshotsRequestSchema,
  GetDiskSnapshotsResultSchema,
  GetDisksRequestSchema,
  GetDisksResultSchema,
  GetDistributionBundlesRequestSchema,
  GetDistributionBundlesResultSchema,
  GetDistributionLatestCacheResetRequestSchema,
  GetDistributionLatestCacheResetResultSchema,
  GetDistributionMetricDataRequestSchema,
  GetDistributionMetricDataResultSchema,
  GetDistributionsRequestSchema,
  GetDistributionsResultSchema,
  GetDomainRequestSchema,
  GetDomainResultSchema,
  GetDomainsRequestSchema,
  GetDomainsResultSchema,
  GetExportSnapshotRecordsRequestSchema,
  GetExportSnapshotRecordsResultSchema,
  GetInstanceAccessDetailsRequestSchema,
  GetInstanceAccessDetailsResultSchema,
  GetInstanceMetricDataRequestSchema,
  GetInstanceMetricDataResultSchema,
  GetInstancePortStatesRequestSchema,
  GetInstancePortStatesResultSchema,
  GetInstanceRequestSchema,
  GetInstanceResultSchema,
  GetInstanceSnapshotRequestSchema,
  GetInstanceSnapshotResultSchema,
  GetInstanceSnapshotsRequestSchema,
  GetInstanceSnapshotsResultSchema,
  GetInstanceStateRequestSchema,
  GetInstanceStateResultSchema,
  GetInstancesRequestSchema,
  GetInstancesResultSchema,
  GetKeyPairRequestSchema,
  GetKeyPairResultSchema,
  GetKeyPairsRequestSchema,
  GetKeyPairsResultSchema,
  GetLoadBalancerMetricDataRequestSchema,
  GetLoadBalancerMetricDataResultSchema,
  GetLoadBalancerRequestSchema,
  GetLoadBalancerResultSchema,
  GetLoadBalancerTlsCertificatesRequestSchema,
  GetLoadBalancerTlsCertificatesResultSchema,
  GetLoadBalancerTlsPoliciesRequestSchema,
  GetLoadBalancerTlsPoliciesResultSchema,
  GetLoadBalancersRequestSchema,
  GetLoadBalancersResultSchema,
  GetOperationRequestSchema,
  GetOperationResultSchema,
  GetOperationsForResourceRequestSchema,
  GetOperationsForResourceResultSchema,
  GetOperationsRequestSchema,
  GetOperationsResultSchema,
  GetRegionsRequestSchema,
  GetRegionsResultSchema,
  GetRelationalDatabaseBlueprintsRequestSchema,
  GetRelationalDatabaseBlueprintsResultSchema,
  GetRelationalDatabaseBundlesRequestSchema,
  GetRelationalDatabaseBundlesResultSchema,
  GetRelationalDatabaseEventsRequestSchema,
  GetRelationalDatabaseEventsResultSchema,
  GetRelationalDatabaseLogEventsRequestSchema,
  GetRelationalDatabaseLogEventsResultSchema,
  GetRelationalDatabaseLogStreamsRequestSchema,
  GetRelationalDatabaseLogStreamsResultSchema,
  GetRelationalDatabaseMasterUserPasswordRequestSchema,
  GetRelationalDatabaseMasterUserPasswordResultSchema,
  GetRelationalDatabaseMetricDataRequestSchema,
  GetRelationalDatabaseMetricDataResultSchema,
  GetRelationalDatabaseParametersRequestSchema,
  GetRelationalDatabaseParametersResultSchema,
  GetRelationalDatabaseRequestSchema,
  GetRelationalDatabaseResultSchema,
  GetRelationalDatabaseSnapshotRequestSchema,
  GetRelationalDatabaseSnapshotResultSchema,
  GetRelationalDatabaseSnapshotsRequestSchema,
  GetRelationalDatabaseSnapshotsResultSchema,
  GetRelationalDatabasesRequestSchema,
  GetRelationalDatabasesResultSchema,
  GetStaticIpRequestSchema,
  GetStaticIpResultSchema,
  GetStaticIpsRequestSchema,
  GetStaticIpsResultSchema,
  ImportKeyPairRequestSchema,
  ImportKeyPairResultSchema,
  IsVpcPeeredRequestSchema,
  IsVpcPeeredResultSchema,
  OpenInstancePublicPortsRequestSchema,
  OpenInstancePublicPortsResultSchema,
  PeerVpcRequestSchema,
  PeerVpcResultSchema,
  PutAlarmRequestSchema,
  PutAlarmResultSchema,
  PutInstancePublicPortsRequestSchema,
  PutInstancePublicPortsResultSchema,
  RebootInstanceRequestSchema,
  RebootInstanceResultSchema,
  RebootRelationalDatabaseRequestSchema,
  RebootRelationalDatabaseResultSchema,
  RegisterContainerImageRequestSchema,
  RegisterContainerImageResultSchema,
  ReleaseStaticIpRequestSchema,
  ReleaseStaticIpResultSchema,
  ResetDistributionCacheRequestSchema,
  ResetDistributionCacheResultSchema,
  SendContactMethodVerificationRequestSchema,
  SendContactMethodVerificationResultSchema,
  SetIpAddressTypeRequestSchema,
  SetIpAddressTypeResultSchema,
  SetResourceAccessForBucketRequestSchema,
  SetResourceAccessForBucketResultSchema,
  StartGUISessionRequestSchema,
  StartGUISessionResultSchema,
  StartInstanceRequestSchema,
  StartInstanceResultSchema,
  StartRelationalDatabaseRequestSchema,
  StartRelationalDatabaseResultSchema,
  StopGUISessionRequestSchema,
  StopGUISessionResultSchema,
  StopInstanceRequestSchema,
  StopInstanceResultSchema,
  StopRelationalDatabaseRequestSchema,
  StopRelationalDatabaseResultSchema,
  TagResourceRequestSchema,
  TagResourceResultSchema,
  TestAlarmRequestSchema,
  TestAlarmResultSchema,
  UnpeerVpcRequestSchema,
  UnpeerVpcResultSchema,
  UntagResourceRequestSchema,
  UntagResourceResultSchema,
  UpdateBucketBundleRequestSchema,
  UpdateBucketBundleResultSchema,
  UpdateBucketRequestSchema,
  UpdateBucketResultSchema,
  UpdateContainerServiceRequestSchema,
  UpdateContainerServiceResultSchema,
  UpdateDistributionBundleRequestSchema,
  UpdateDistributionBundleResultSchema,
  UpdateDistributionRequestSchema,
  UpdateDistributionResultSchema,
  UpdateDomainEntryRequestSchema,
  UpdateDomainEntryResultSchema,
  UpdateInstanceMetadataOptionsRequestSchema,
  UpdateInstanceMetadataOptionsResultSchema,
  UpdateLoadBalancerAttributeRequestSchema,
  UpdateLoadBalancerAttributeResultSchema,
  UpdateRelationalDatabaseParametersRequestSchema,
  UpdateRelationalDatabaseParametersResultSchema,
  UpdateRelationalDatabaseRequestSchema,
  UpdateRelationalDatabaseResultSchema,
} from './components'

export const contract = {
  postXAmzTargetLightsail20161128AllocateStaticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.AllocateStaticIp',
      description: 'Allocates a static IP address.',
      successDescription: 'Success',
    })
    .input(AllocateStaticIpRequestSchema)
    .output(AllocateStaticIpResultSchema),
  postXAmzTargetLightsail20161128AttachCertificateToDistribution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution',
      description:
        '<p>Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After the certificate is attached, your distribution accepts HTTPS traffic for all of the domains that are associated with the certificate.</p> <p>Use the <code>CreateCertificate</code> action to create a certificate that you can attach to your distribution.</p> <important> <p>Only certificates created in the <code>us-east-1</code> Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </important>',
      successDescription: 'Success',
    })
    .input(AttachCertificateToDistributionRequestSchema)
    .output(AttachCertificateToDistributionResultSchema),
  postXAmzTargetLightsail20161128AttachDisk: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.AttachDisk',
      description:
        '<p>Attaches a block storage disk to a running or stopped Lightsail instance and exposes it to the instance with the specified disk name.</p> <p>The <code>attach disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(AttachDiskRequestSchema)
    .output(AttachDiskResultSchema),
  postXAmzTargetLightsail20161128AttachInstancesToLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer',
      description:
        '<p>Attaches one or more Lightsail instances to a load balancer.</p> <p>After some time, the instances are attached to the load balancer and the health check status is available.</p> <p>The <code>attach instances to load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(AttachInstancesToLoadBalancerRequestSchema)
    .output(AttachInstancesToLoadBalancerResultSchema),
  postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate',
      description:
        '<p>Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>Once you create and validate your certificate, you can attach it to your load balancer. You can also use this API to rotate the certificates on your account. Use the <code>AttachLoadBalancerTlsCertificate</code> action with the non-attached certificate, and it will replace the existing one and become the attached certificate.</p> <p>The <code>AttachLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(AttachLoadBalancerTlsCertificateRequestSchema)
    .output(AttachLoadBalancerTlsCertificateResultSchema),
  postXAmzTargetLightsail20161128AttachStaticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.AttachStaticIp',
      description: 'Attaches a static IP address to a specific Amazon Lightsail instance.',
      successDescription: 'Success',
    })
    .input(AttachStaticIpRequestSchema)
    .output(AttachStaticIpResultSchema),
  postXAmzTargetLightsail20161128CloseInstancePublicPorts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts',
      description:
        '<p>Closes ports for a specific Amazon Lightsail instance.</p> <p>The <code>CloseInstancePublicPorts</code> action supports tag-based access control via resource tags applied to the resource identified by <code>instanceName</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CloseInstancePublicPortsRequestSchema)
    .output(CloseInstancePublicPortsResultSchema),
  postXAmzTargetLightsail20161128CopySnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CopySnapshot',
      description:
        '<p>Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services Region to another in Amazon Lightsail.</p> <p>When copying a <i>manual snapshot</i>, be sure to define the <code>source region</code>, <code>source snapshot name</code>, and <code>target snapshot name</code> parameters.</p> <p>When copying an <i>automatic snapshot</i>, be sure to define the <code>source region</code>, <code>source resource name</code>, <code>target snapshot name</code>, and either the <code>restore date</code> or the <code>use latest restorable auto snapshot</code> parameters.</p>',
      successDescription: 'Success',
    })
    .input(CopySnapshotRequestSchema)
    .output(CopySnapshotResultSchema),
  postXAmzTargetLightsail20161128CreateBucket: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateBucket',
      description:
        '<p>Creates an Amazon Lightsail bucket.</p> <p>A bucket is a cloud storage resource available in the Lightsail object storage service. Use buckets to store objects such as data and its descriptive metadata. For more information about buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/buckets-in-amazon-lightsail">Buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateBucketRequestSchema)
    .output(CreateBucketResultSchema),
  postXAmzTargetLightsail20161128CreateBucketAccessKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey',
      description:
        '<p>Creates a new access key for the specified Amazon Lightsail bucket. Access keys consist of an access key ID and corresponding secret access key.</p> <p>Access keys grant full programmatic access to the specified bucket and its objects. You can have a maximum of two access keys per bucket. Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketAccessKeys.html">GetBucketAccessKeys</a> action to get a list of current access keys for a specific bucket. For more information about access keys, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> <important> <p>The <code>secretAccessKey</code> value is returned only in response to the <code>CreateBucketAccessKey</code> action. You can get a secret access key only when you first create an access key; you cannot get the secret access key later. If you lose the secret access key, you must create a new access key.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateBucketAccessKeyRequestSchema)
    .output(CreateBucketAccessKeyResultSchema),
  postXAmzTargetLightsail20161128CreateCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateCertificate',
      description:
        '<p>Creates an SSL/TLS certificate for an Amazon Lightsail content delivery network (CDN) distribution and a container service.</p> <p>After the certificate is valid, use the <code>AttachCertificateToDistribution</code> action to use the certificate and its domains with your distribution. Or use the <code>UpdateContainerService</code> action to use the certificate and its domains with your container service.</p> <important> <p>Only certificates created in the <code>us-east-1</code> Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateCertificateRequestSchema)
    .output(CreateCertificateResultSchema),
  postXAmzTargetLightsail20161128CreateCloudFormationStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack',
      description:
        '<p>Creates an AWS CloudFormation stack, which creates a new Amazon EC2 instance from an exported Amazon Lightsail snapshot. This operation results in a CloudFormation stack record that can be used to track the AWS CloudFormation stack created. Use the <code>get cloud formation stack records</code> operation to get a list of the CloudFormation stacks created.</p> <important> <p>Wait until after your new Amazon EC2 instance is created before running the <code>create cloud formation stack</code> operation again with the same export snapshot record.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateCloudFormationStackRequestSchema)
    .output(CreateCloudFormationStackResultSchema),
  postXAmzTargetLightsail20161128CreateContactMethod: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateContactMethod',
      description:
        '<p>Creates an email or SMS text message contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateContactMethodRequestSchema)
    .output(CreateContactMethodResultSchema),
  postXAmzTargetLightsail20161128CreateContainerService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateContainerService',
      description:
        '<p>Creates an Amazon Lightsail container service.</p> <p>A Lightsail container service is a compute resource to which you can deploy containers. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-services">Container services in Amazon Lightsail</a> in the <i>Lightsail Dev Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateContainerServiceRequestSchema)
    .output(CreateContainerServiceResultSchema),
  postXAmzTargetLightsail20161128CreateContainerServiceDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment',
      description:
        '<p>Creates a deployment for your Amazon Lightsail container service.</p> <p>A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration.</p> <p>You can deploy containers to your container service using container images from a public registry such as Amazon ECR Public, or from your local machine. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-container-images">Creating container images for your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateContainerServiceDeploymentRequestSchema)
    .output(CreateContainerServiceDeploymentResultSchema),
  postXAmzTargetLightsail20161128CreateContainerServiceRegistryLogin: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin',
      description:
        '<p>Creates a temporary set of log in credentials that you can use to log in to the Docker process on your local machine. After you\'re logged in, you can use the native Docker commands to push your local container images to the container image registry of your Amazon Lightsail account so that you can use them with your Lightsail container service. The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials.</p> <note> <p>You can only push container images to the container service registry of your Lightsail account. You cannot pull container images or perform any other container image management actions on the container service registry.</p> </note> <p>After you push your container images to the container image registry of your Lightsail account, use the <code>RegisterContainerImage</code> action to register the pushed images to a specific Lightsail container service.</p> <note> <p>This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-pushing-container-images">Pushing and managing container images on your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateContainerServiceRegistryLoginRequestSchema)
    .output(CreateContainerServiceRegistryLoginResultSchema),
  postXAmzTargetLightsail20161128CreateDisk: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateDisk',
      description:
        '<p>Creates a block storage disk that can be attached to an Amazon Lightsail instance in the same Availability Zone (e.g., <code>us-east-2a</code>).</p> <p>The <code>create disk</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDiskRequestSchema)
    .output(CreateDiskResultSchema),
  postXAmzTargetLightsail20161128CreateDiskFromSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot',
      description:
        '<p>Creates a block storage disk from a manual or automatic snapshot of a disk. The resulting disk can be attached to an Amazon Lightsail instance in the same Availability Zone (e.g., <code>us-east-2a</code>).</p> <p>The <code>create disk from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>disk snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDiskFromSnapshotRequestSchema)
    .output(CreateDiskFromSnapshotResultSchema),
  postXAmzTargetLightsail20161128CreateDiskSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot',
      description:
        '<p>Creates a snapshot of a block storage disk. You can use snapshots for backups, to make copies of disks, and to save data before shutting down a Lightsail instance.</p> <p>You can take a snapshot of an attached disk that is in use; however, snapshots only capture data that has been written to your disk at the time the snapshot command is issued. This may exclude any data that has been cached by any applications or the operating system. If you can pause any file systems on the disk long enough to take a snapshot, your snapshot should be complete. Nevertheless, if you cannot pause all file writes to the disk, you should unmount the disk from within the Lightsail instance, issue the create disk snapshot command, and then remount the disk to ensure a consistent and complete snapshot. You may remount and use your disk while the snapshot status is pending.</p> <p>You can also use this operation to create a snapshot of an instance\'s system volume. You might want to do this, for example, to recover data from the system volume of a botched instance or to create a backup of the system volume like you would for a block storage disk. To create a snapshot of a system volume, just define the <code>instance name</code> parameter when issuing the snapshot command, and a snapshot of the defined instance\'s system volume will be created. After the snapshot is available, you can create a block storage disk from the snapshot and attach it to a running instance to access the data on the disk.</p> <p>The <code>create disk snapshot</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDiskSnapshotRequestSchema)
    .output(CreateDiskSnapshotResultSchema),
  postXAmzTargetLightsail20161128CreateDistribution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateDistribution',
      description:
        '<p>Creates an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A distribution is a globally distributed network of caching servers that improve the performance of your website or web application hosted on a Lightsail instance. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-content-delivery-network-distributions">Content delivery networks in Amazon Lightsail</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDistributionRequestSchema)
    .output(CreateDistributionResultSchema),
  postXAmzTargetLightsail20161128CreateDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateDomain',
      description:
        '<p>Creates a domain resource for the specified domain (e.g., example.com).</p> <p>The <code>create domain</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDomainRequestSchema)
    .output(CreateDomainResultSchema),
  postXAmzTargetLightsail20161128CreateDomainEntry: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateDomainEntry',
      description:
        '<p>Creates one of the following domain name system (DNS) records in a domain DNS zone: Address (A), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT).</p> <p>The <code>create domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDomainEntryRequestSchema)
    .output(CreateDomainEntryResultSchema),
  postXAmzTargetLightsail20161128CreateGUISessionAccessDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails',
      description:
        "<p>Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI) session. The primary URL initiates a web-based NICE DCV session to the virtual computer's application. The secondary URL initiates a web-based NICE DCV session to the virtual computer's operating session. </p> <p>Use <code>StartGUISession</code> to open the session.</p>",
      successDescription: 'Success',
    })
    .input(CreateGUISessionAccessDetailsRequestSchema)
    .output(CreateGUISessionAccessDetailsResultSchema),
  postXAmzTargetLightsail20161128CreateInstanceSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot',
      description:
        '<p>Creates a snapshot of a specific virtual private server, or <i>instance</i>. You can use a snapshot to create a new instance that is based on that snapshot.</p> <p>The <code>create instance snapshot</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateInstanceSnapshotRequestSchema)
    .output(CreateInstanceSnapshotResultSchema),
  postXAmzTargetLightsail20161128CreateInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateInstances',
      description:
        '<p>Creates one or more Amazon Lightsail instances.</p> <p>The <code>create instances</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateInstancesRequestSchema)
    .output(CreateInstancesResultSchema),
  postXAmzTargetLightsail20161128CreateInstancesFromSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot',
      description:
        '<p>Creates one or more new instances from a manual or automatic snapshot of an instance.</p> <p>The <code>create instances from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>instance snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateInstancesFromSnapshotRequestSchema)
    .output(CreateInstancesFromSnapshotResultSchema),
  postXAmzTargetLightsail20161128CreateKeyPair: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateKeyPair',
      description:
        '<p>Creates a custom SSH key pair that you can use with an Amazon Lightsail instance.</p> <note> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_DownloadDefaultKeyPair.html">DownloadDefaultKeyPair</a> action to create a Lightsail default key pair in an Amazon Web Services Region where a default key pair does not currently exist.</p> </note> <p>The <code>create key pair</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateKeyPairRequestSchema)
    .output(CreateKeyPairResultSchema),
  postXAmzTargetLightsail20161128CreateLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer',
      description:
        '<p>Creates a Lightsail load balancer. To learn more about deciding whether to load balance your application, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/configure-lightsail-instances-for-load-balancing">Configure your Lightsail instances for load balancing</a>. You can create up to 5 load balancers per AWS Region in your account.</p> <p>When you create a load balancer, you can specify a unique name and port settings. To change additional load balancer settings, use the <code>UpdateLoadBalancerAttribute</code> operation.</p> <p>The <code>create load balancer</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateLoadBalancerRequestSchema)
    .output(CreateLoadBalancerResultSchema),
  postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate',
      description:
        '<p>Creates an SSL/TLS certificate for an Amazon Lightsail load balancer.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>The <code>CreateLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateLoadBalancerTlsCertificateRequestSchema)
    .output(CreateLoadBalancerTlsCertificateResultSchema),
  postXAmzTargetLightsail20161128CreateRelationalDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase',
      description:
        '<p>Creates a new database in Amazon Lightsail.</p> <p>The <code>create relational database</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateRelationalDatabaseRequestSchema)
    .output(CreateRelationalDatabaseResultSchema),
  postXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot',
      description:
        '<p>Creates a new database from an existing database snapshot in Amazon Lightsail.</p> <p>You can create a new database from a snapshot in if something goes wrong with your original database, or to change it to a different plan, such as a high availability or standard plan.</p> <p>The <code>create relational database from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by relationalDatabaseSnapshotName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateRelationalDatabaseFromSnapshotRequestSchema)
    .output(CreateRelationalDatabaseFromSnapshotResultSchema),
  postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot',
      description:
        '<p>Creates a snapshot of your database in Amazon Lightsail. You can use snapshots for backups, to make copies of a database, and to save data before deleting a database.</p> <p>The <code>create relational database snapshot</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateRelationalDatabaseSnapshotRequestSchema)
    .output(CreateRelationalDatabaseSnapshotResultSchema),
  postXAmzTargetLightsail20161128DeleteAlarm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteAlarm',
      description:
        '<p>Deletes an alarm.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteAlarmRequestSchema)
    .output(DeleteAlarmResultSchema),
  postXAmzTargetLightsail20161128DeleteAutoSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot',
      description:
        'Deletes an automatic snapshot of an instance or disk. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
      successDescription: 'Success',
    })
    .input(DeleteAutoSnapshotRequestSchema)
    .output(DeleteAutoSnapshotResultSchema),
  postXAmzTargetLightsail20161128DeleteBucket: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteBucket',
      description:
        '<p>Deletes a Amazon Lightsail bucket.</p> <note> <p>When you delete your bucket, the bucket name is released and can be reused for a new bucket in your account or another Amazon Web Services account.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteBucketRequestSchema)
    .output(DeleteBucketResultSchema),
  postXAmzTargetLightsail20161128DeleteBucketAccessKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey',
      description:
        '<p>Deletes an access key for the specified Amazon Lightsail bucket.</p> <p>We recommend that you delete an access key if the secret access key is compromised.</p> <p>For more information about access keys, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteBucketAccessKeyRequestSchema)
    .output(DeleteBucketAccessKeyResultSchema),
  postXAmzTargetLightsail20161128DeleteCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteCertificate',
      description:
        '<p>Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Certificates that are currently attached to a distribution cannot be deleted. Use the <code>DetachCertificateFromDistribution</code> action to detach a certificate from a distribution.</p>',
      successDescription: 'Success',
    })
    .input(DeleteCertificateRequestSchema)
    .output(DeleteCertificateResultSchema),
  postXAmzTargetLightsail20161128DeleteContactMethod: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteContactMethod',
      description:
        '<p>Deletes a contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteContactMethodRequestSchema)
    .output(DeleteContactMethodResultSchema),
  postXAmzTargetLightsail20161128DeleteContainerImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteContainerImage',
      description:
        'Deletes a container image that is registered to your Amazon Lightsail container service.',
      successDescription: 'Success',
    })
    .input(DeleteContainerImageRequestSchema)
    .output(DeleteContainerImageResultSchema),
  postXAmzTargetLightsail20161128DeleteContainerService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteContainerService',
      description: 'Deletes your Amazon Lightsail container service.',
      successDescription: 'Success',
    })
    .input(DeleteContainerServiceRequestSchema)
    .output(DeleteContainerServiceResultSchema),
  postXAmzTargetLightsail20161128DeleteDisk: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteDisk',
      description:
        '<p>Deletes the specified block storage disk. The disk must be in the <code>available</code> state (not attached to a Lightsail instance).</p> <note> <p>The disk may remain in the <code>deleting</code> state for several minutes.</p> </note> <p>The <code>delete disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDiskRequestSchema)
    .output(DeleteDiskResultSchema),
  postXAmzTargetLightsail20161128DeleteDiskSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot',
      description:
        '<p>Deletes the specified disk snapshot.</p> <p>When you make periodic snapshots of a disk, the snapshots are incremental, and only the blocks on the device that have changed since your last snapshot are saved in the new snapshot. When you delete a snapshot, only the data not needed for any other snapshot is removed. So regardless of which prior snapshots have been deleted, all active snapshots will have access to all the information needed to restore the disk.</p> <p>The <code>delete disk snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDiskSnapshotRequestSchema)
    .output(DeleteDiskSnapshotResultSchema),
  postXAmzTargetLightsail20161128DeleteDistribution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteDistribution',
      description: 'Deletes your Amazon Lightsail content delivery network (CDN) distribution.',
      successDescription: 'Success',
    })
    .input(DeleteDistributionRequestSchema)
    .output(DeleteDistributionResultSchema),
  postXAmzTargetLightsail20161128DeleteDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteDomain',
      description:
        '<p>Deletes the specified domain recordset and all of its domain records.</p> <p>The <code>delete domain</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDomainRequestSchema)
    .output(DeleteDomainResultSchema),
  postXAmzTargetLightsail20161128DeleteDomainEntry: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry',
      description:
        '<p>Deletes a specific domain entry.</p> <p>The <code>delete domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDomainEntryRequestSchema)
    .output(DeleteDomainEntryResultSchema),
  postXAmzTargetLightsail20161128DeleteInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteInstance',
      description:
        '<p>Deletes an Amazon Lightsail instance.</p> <p>The <code>delete instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteInstanceRequestSchema)
    .output(DeleteInstanceResultSchema),
  postXAmzTargetLightsail20161128DeleteInstanceSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot',
      description:
        '<p>Deletes a specific snapshot of a virtual private server (or <i>instance</i>).</p> <p>The <code>delete instance snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteInstanceSnapshotRequestSchema)
    .output(DeleteInstanceSnapshotResultSchema),
  postXAmzTargetLightsail20161128DeleteKeyPair: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteKeyPair',
      description:
        '<p>Deletes the specified key pair by removing the public key from Amazon Lightsail.</p> <p>You can delete key pairs that were created using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_ImportKeyPair.html">ImportKeyPair</a> and <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateKeyPair.html">CreateKeyPair</a> actions, as well as the Lightsail default key pair. A new default key pair will not be created unless you launch an instance without specifying a custom key pair, or you call the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_DownloadDefaultKeyPair.html">DownloadDefaultKeyPair</a> API. </p> <p>The <code>delete key pair</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>key pair name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteKeyPairRequestSchema)
    .output(DeleteKeyPairResultSchema),
  postXAmzTargetLightsail20161128DeleteKnownHostKeys: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys',
      description:
        '<p>Deletes the known host key or certificate used by the Amazon Lightsail browser-based SSH or RDP clients to authenticate an instance. This operation enables the Lightsail browser-based SSH or RDP clients to connect to the instance after a host key mismatch.</p> <important> <p>Perform this operation only if you were expecting the host key or certificate mismatch or if you are familiar with the new host key or certificate on the instance. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-troubleshooting-browser-based-ssh-rdp-client-connection">Troubleshooting connection issues when using the Amazon Lightsail browser-based SSH or RDP client</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteKnownHostKeysRequestSchema)
    .output(DeleteKnownHostKeysResultSchema),
  postXAmzTargetLightsail20161128DeleteLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer',
      description:
        '<p>Deletes a Lightsail load balancer and all its associated SSL/TLS certificates. Once the load balancer is deleted, you will need to create a new load balancer, create a new certificate, and verify domain ownership again.</p> <p>The <code>delete load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteLoadBalancerRequestSchema)
    .output(DeleteLoadBalancerResultSchema),
  postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate',
      description:
        '<p>Deletes an SSL/TLS certificate associated with a Lightsail load balancer.</p> <p>The <code>DeleteLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteLoadBalancerTlsCertificateRequestSchema)
    .output(DeleteLoadBalancerTlsCertificateResultSchema),
  postXAmzTargetLightsail20161128DeleteRelationalDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase',
      description:
        '<p>Deletes a database in Amazon Lightsail.</p> <p>The <code>delete relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteRelationalDatabaseRequestSchema)
    .output(DeleteRelationalDatabaseResultSchema),
  postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot',
      description:
        '<p>Deletes a database snapshot in Amazon Lightsail.</p> <p>The <code>delete relational database snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteRelationalDatabaseSnapshotRequestSchema)
    .output(DeleteRelationalDatabaseSnapshotResultSchema),
  postXAmzTargetLightsail20161128DetachCertificateFromDistribution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution',
      description:
        '<p>Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After the certificate is detached, your distribution stops accepting traffic for all of the domains that are associated with the certificate.</p>',
      successDescription: 'Success',
    })
    .input(DetachCertificateFromDistributionRequestSchema)
    .output(DetachCertificateFromDistributionResultSchema),
  postXAmzTargetLightsail20161128DetachDisk: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DetachDisk',
      description:
        '<p>Detaches a stopped block storage disk from a Lightsail instance. Make sure to unmount any file systems on the device within your operating system before stopping the instance and detaching the disk.</p> <p>The <code>detach disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DetachDiskRequestSchema)
    .output(DetachDiskResultSchema),
  postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer',
      description:
        '<p>Detaches the specified instances from a Lightsail load balancer.</p> <p>This operation waits until the instances are no longer needed before they are detached from the load balancer.</p> <p>The <code>detach instances from load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(DetachInstancesFromLoadBalancerRequestSchema)
    .output(DetachInstancesFromLoadBalancerResultSchema),
  postXAmzTargetLightsail20161128DetachStaticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DetachStaticIp',
      description:
        'Detaches a static IP from the Amazon Lightsail instance to which it is attached.',
      successDescription: 'Success',
    })
    .input(DetachStaticIpRequestSchema)
    .output(DetachStaticIpResultSchema),
  postXAmzTargetLightsail20161128DisableAddOn: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DisableAddOn',
      description:
        'Disables an add-on for an Amazon Lightsail resource. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
      successDescription: 'Success',
    })
    .input(DisableAddOnRequestSchema)
    .output(DisableAddOnResultSchema),
  postXAmzTargetLightsail20161128DownloadDefaultKeyPair: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair',
      description:
        '<p>Downloads the regional Amazon Lightsail default key pair.</p> <p>This action also creates a Lightsail default key pair if a default key pair does not currently exist in the Amazon Web Services Region.</p>',
      successDescription: 'Success',
    })
    .input(DownloadDefaultKeyPairRequestSchema)
    .output(DownloadDefaultKeyPairResultSchema),
  postXAmzTargetLightsail20161128EnableAddOn: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.EnableAddOn',
      description:
        'Enables or modifies an add-on for an Amazon Lightsail resource. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
      successDescription: 'Success',
    })
    .input(EnableAddOnRequestSchema)
    .output(EnableAddOnResultSchema),
  postXAmzTargetLightsail20161128ExportSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.ExportSnapshot',
      description:
        '<p>Exports an Amazon Lightsail instance or block storage disk snapshot to Amazon Elastic Compute Cloud (Amazon EC2). This operation results in an export snapshot record that can be used with the <code>create cloud formation stack</code> operation to create new Amazon EC2 instances.</p> <p>Exported instance snapshots appear in Amazon EC2 as Amazon Machine Images (AMIs), and the instance system disk appears as an Amazon Elastic Block Store (Amazon EBS) volume. Exported disk snapshots appear in Amazon EC2 as Amazon EBS volumes. Snapshots are exported to the same Amazon Web Services Region in Amazon EC2 as the source Lightsail snapshot.</p> <p/> <p>The <code>export snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>source snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p> <note> <p>Use the <code>get instance snapshots</code> or <code>get disk snapshots</code> operations to get a list of snapshots that you can export to Amazon EC2.</p> </note>',
      successDescription: 'Success',
    })
    .input(ExportSnapshotRequestSchema)
    .output(ExportSnapshotResultSchema),
  postXAmzTargetLightsail20161128GetActiveNames: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetActiveNames',
      description: 'Returns the names of all active (not deleted) resources.',
      successDescription: 'Success',
    })
    .input(GetActiveNamesRequestSchema)
    .output(GetActiveNamesResultSchema),
  postXAmzTargetLightsail20161128GetAlarms: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetAlarms',
      description:
        '<p>Returns information about the configured alarms. Specify an alarm name in your request to return information about a specific alarm, or specify a monitored resource name to return information about all alarms for a specific resource.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
      successDescription: 'Success',
    })
    .input(GetAlarmsRequestSchema)
    .output(GetAlarmsResultSchema),
  postXAmzTargetLightsail20161128GetAutoSnapshots: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots',
      description:
        'Returns the available automatic snapshots for an instance or disk. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
      successDescription: 'Success',
    })
    .input(GetAutoSnapshotsRequestSchema)
    .output(GetAutoSnapshotsResultSchema),
  postXAmzTargetLightsail20161128GetBlueprints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetBlueprints',
      description:
        '<p>Returns the list of available instance images, or <i>blueprints</i>. You can use a blueprint to create a new instance already running a specific operating system, as well as a preinstalled app or development stack. The software each instance is running depends on the blueprint image you choose.</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetBlueprintsRequestSchema)
    .output(GetBlueprintsResultSchema),
  postXAmzTargetLightsail20161128GetBucketAccessKeys: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys',
      description:
        '<p>Returns the existing access key IDs for the specified Amazon Lightsail bucket.</p> <important> <p>This action does not return the secret access key value of an access key. You can get a secret access key only when you create it from the response of the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action. If you lose the secret access key, you must create a new access key.</p> </important>',
      successDescription: 'Success',
    })
    .input(GetBucketAccessKeysRequestSchema)
    .output(GetBucketAccessKeysResultSchema),
  postXAmzTargetLightsail20161128GetBucketBundles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetBucketBundles',
      description:
        '<p>Returns the bundles that you can apply to a Amazon Lightsail bucket.</p> <p>The bucket bundle specifies the monthly cost, storage quota, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to update the bundle for a bucket.</p>',
      successDescription: 'Success',
    })
    .input(GetBucketBundlesRequestSchema)
    .output(GetBucketBundlesResultSchema),
  postXAmzTargetLightsail20161128GetBucketMetricData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetBucketMetricData',
      description:
        '<p>Returns the data points of a specific metric for an Amazon Lightsail bucket.</p> <p>Metrics report the utilization of a bucket. View and collect metric data regularly to monitor the number of objects stored in a bucket (including object versions) and the storage space used by those objects.</p>',
      successDescription: 'Success',
    })
    .input(GetBucketMetricDataRequestSchema)
    .output(GetBucketMetricDataResultSchema),
  postXAmzTargetLightsail20161128GetBuckets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetBuckets',
      description:
        '<p>Returns information about one or more Amazon Lightsail buckets. The information returned includes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access feature for your Lightsail buckets.</p> <p>For more information about buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/buckets-in-amazon-lightsail">Buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetBucketsRequestSchema)
    .output(GetBucketsResultSchema),
  postXAmzTargetLightsail20161128GetBundles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetBundles',
      description:
        '<p>Returns the bundles that you can apply to an Amazon Lightsail instance when you create it.</p> <p>A bundle describes the specifications of an instance, such as the monthly cost, amount of memory, the number of vCPUs, amount of storage space, and monthly network data transfer quota.</p> <note> <p>Bundles are referred to as <i>instance plans</i> in the Lightsail console.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetBundlesRequestSchema)
    .output(GetBundlesResultSchema),
  postXAmzTargetLightsail20161128GetCertificates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetCertificates',
      description:
        '<p>Returns information about one or more Amazon Lightsail SSL/TLS certificates.</p> <note> <p>To get a summary of a certificate, ommit <code>includeCertificateDetails</code> from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetCertificatesRequestSchema)
    .output(GetCertificatesResultSchema),
  postXAmzTargetLightsail20161128GetCloudFormationStackRecords: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords',
      description:
        '<p>Returns the CloudFormation stack record created as a result of the <code>create cloud formation stack</code> operation.</p> <p>An AWS CloudFormation stack is used to create a new Amazon EC2 instance from an exported Lightsail snapshot.</p>',
      successDescription: 'Success',
    })
    .input(GetCloudFormationStackRecordsRequestSchema)
    .output(GetCloudFormationStackRecordsResultSchema),
  postXAmzTargetLightsail20161128GetContactMethods: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetContactMethods',
      description:
        '<p>Returns information about the configured contact methods. Specify a protocol in your request to return information about a specific contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
      successDescription: 'Success',
    })
    .input(GetContactMethodsRequestSchema)
    .output(GetContactMethodsResultSchema),
  postXAmzTargetLightsail20161128GetContainerAPIMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata',
      description:
        'Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.',
      successDescription: 'Success',
    })
    .input(GetContainerAPIMetadataRequestSchema)
    .output(GetContainerAPIMetadataResultSchema),
  postXAmzTargetLightsail20161128GetContainerImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetContainerImages',
      description:
        '<p>Returns the container images that are registered to your Amazon Lightsail container service.</p> <note> <p>If you created a deployment on your Lightsail container service that uses container images from a public registry like Docker Hub, those images are not returned as part of this action. Those images are not registered to your Lightsail container service.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetContainerImagesRequestSchema)
    .output(GetContainerImagesResultSchema),
  postXAmzTargetLightsail20161128GetContainerLog: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetContainerLog',
      description:
        '<p>Returns the log events of a container of your Amazon Lightsail container service.</p> <p>If your container service has more than one node (i.e., a scale greater than 1), then the log events that are returned for the specified container are merged from all nodes on your container service.</p> <note> <p>Container logs are retained for a certain amount of time. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/lightsail.html">Amazon Lightsail endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetContainerLogRequestSchema)
    .output(GetContainerLogResultSchema),
  postXAmzTargetLightsail20161128GetContainerServiceDeployments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments',
      description:
        '<p>Returns the deployments for your Amazon Lightsail container service</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p> <p>The deployments are ordered by version in ascending order. The newest version is listed at the top of the response.</p> <note> <p>A set number of deployments are kept before the oldest one is replaced with the newest one. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/lightsail.html">Amazon Lightsail endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetContainerServiceDeploymentsRequestSchema)
    .output(GetContainerServiceDeploymentsResultSchema),
  postXAmzTargetLightsail20161128GetContainerServiceMetricData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData',
      description:
        '<p>Returns the data points of a specific metric of your Amazon Lightsail container service.</p> <p>Metrics report the utilization of your resources. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>',
      successDescription: 'Success',
    })
    .input(GetContainerServiceMetricDataRequestSchema)
    .output(GetContainerServiceMetricDataResultSchema),
  postXAmzTargetLightsail20161128GetContainerServicePowers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers',
      description:
        '<p>Returns the list of powers that can be specified for your Amazon Lightsail container services.</p> <p>The power specifies the amount of memory, the number of vCPUs, and the base price of the container service.</p>',
      successDescription: 'Success',
    })
    .input(GetContainerServicePowersRequestSchema)
    .output(GetContainerServicePowersResultSchema),
  postXAmzTargetLightsail20161128GetContainerServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetContainerServices',
      description:
        'Returns information about one or more of your Amazon Lightsail container services.',
      successDescription: 'Success',
    })
    .input(GetContainerServicesRequestSchema)
    .output(ContainerServicesListResultSchema),
  postXAmzTargetLightsail20161128GetCostEstimate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetCostEstimate',
      description:
        'Retrieves information about the cost estimate for a specified resource. A cost estimate will not generate for a resource that has been deleted.',
      successDescription: 'Success',
    })
    .input(GetCostEstimateRequestSchema)
    .output(GetCostEstimateResultSchema),
  postXAmzTargetLightsail20161128GetDisk: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDisk',
      description: 'Returns information about a specific block storage disk.',
      successDescription: 'Success',
    })
    .input(GetDiskRequestSchema)
    .output(GetDiskResultSchema),
  postXAmzTargetLightsail20161128GetDiskSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot',
      description: 'Returns information about a specific block storage disk snapshot.',
      successDescription: 'Success',
    })
    .input(GetDiskSnapshotRequestSchema)
    .output(GetDiskSnapshotResultSchema),
  postXAmzTargetLightsail20161128GetDiskSnapshots: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots',
      description:
        'Returns information about all block storage disk snapshots in your AWS account and region.',
      successDescription: 'Success',
    })
    .input(GetDiskSnapshotsRequestSchema)
    .output(GetDiskSnapshotsResultSchema),
  postXAmzTargetLightsail20161128GetDisks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDisks',
      description:
        'Returns information about all block storage disks in your AWS account and region.',
      successDescription: 'Success',
    })
    .input(GetDisksRequestSchema)
    .output(GetDisksResultSchema),
  postXAmzTargetLightsail20161128GetDistributionBundles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDistributionBundles',
      description:
        '<p>Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN) distributions.</p> <p>A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution.</p>',
      successDescription: 'Success',
    })
    .input(GetDistributionBundlesRequestSchema)
    .output(GetDistributionBundlesResultSchema),
  postXAmzTargetLightsail20161128GetDistributionLatestCacheReset: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset',
      description:
        'Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content delivery network (CDN) distribution.',
      successDescription: 'Success',
    })
    .input(GetDistributionLatestCacheResetRequestSchema)
    .output(GetDistributionLatestCacheResetResultSchema),
  postXAmzTargetLightsail20161128GetDistributionMetricData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData',
      description:
        '<p>Returns the data points of a specific metric for an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>',
      successDescription: 'Success',
    })
    .input(GetDistributionMetricDataRequestSchema)
    .output(GetDistributionMetricDataResultSchema),
  postXAmzTargetLightsail20161128GetDistributions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDistributions',
      description:
        'Returns information about one or more of your Amazon Lightsail content delivery network (CDN) distributions.',
      successDescription: 'Success',
    })
    .input(GetDistributionsRequestSchema)
    .output(GetDistributionsResultSchema),
  postXAmzTargetLightsail20161128GetDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDomain',
      description: 'Returns information about a specific domain recordset.',
      successDescription: 'Success',
    })
    .input(GetDomainRequestSchema)
    .output(GetDomainResultSchema),
  postXAmzTargetLightsail20161128GetDomains: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetDomains',
      description: "Returns a list of all domains in the user's account.",
      successDescription: 'Success',
    })
    .input(GetDomainsRequestSchema)
    .output(GetDomainsResultSchema),
  postXAmzTargetLightsail20161128GetExportSnapshotRecords: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords',
      description:
        '<p>Returns all export snapshot records created as a result of the <code>export snapshot</code> operation.</p> <p>An export snapshot record can be used to create a new Amazon EC2 instance and its related resources with the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateCloudFormationStack.html">CreateCloudFormationStack</a> action.</p>',
      successDescription: 'Success',
    })
    .input(GetExportSnapshotRecordsRequestSchema)
    .output(GetExportSnapshotRecordsResultSchema),
  postXAmzTargetLightsail20161128GetInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetInstance',
      description:
        'Returns information about a specific Amazon Lightsail instance, which is a virtual private server.',
      successDescription: 'Success',
    })
    .input(GetInstanceRequestSchema)
    .output(GetInstanceResultSchema),
  postXAmzTargetLightsail20161128GetInstanceAccessDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails',
      description:
        '<p>Returns temporary SSH keys you can use to connect to a specific virtual private server, or <i>instance</i>.</p> <p>The <code>get instance access details</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(GetInstanceAccessDetailsRequestSchema)
    .output(GetInstanceAccessDetailsResultSchema),
  postXAmzTargetLightsail20161128GetInstanceMetricData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData',
      description:
        '<p>Returns the data points for the specified Amazon Lightsail instance metric, given an instance name.</p> <p>Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>',
      successDescription: 'Success',
    })
    .input(GetInstanceMetricDataRequestSchema)
    .output(GetInstanceMetricDataResultSchema),
  postXAmzTargetLightsail20161128GetInstancePortStates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetInstancePortStates',
      description:
        'Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
      successDescription: 'Success',
    })
    .input(GetInstancePortStatesRequestSchema)
    .output(GetInstancePortStatesResultSchema),
  postXAmzTargetLightsail20161128GetInstanceSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot',
      description: 'Returns information about a specific instance snapshot.',
      successDescription: 'Success',
    })
    .input(GetInstanceSnapshotRequestSchema)
    .output(GetInstanceSnapshotResultSchema),
  postXAmzTargetLightsail20161128GetInstanceSnapshots: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots',
      description: "Returns all instance snapshots for the user's account.",
      successDescription: 'Success',
    })
    .input(GetInstanceSnapshotsRequestSchema)
    .output(GetInstanceSnapshotsResultSchema),
  postXAmzTargetLightsail20161128GetInstanceState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceState',
      description: 'Returns the state of a specific instance. Works on one instance at a time.',
      successDescription: 'Success',
    })
    .input(GetInstanceStateRequestSchema)
    .output(GetInstanceStateResultSchema),
  postXAmzTargetLightsail20161128GetInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetInstances',
      description:
        'Returns information about all Amazon Lightsail virtual private servers, or <i>instances</i>.',
      successDescription: 'Success',
    })
    .input(GetInstancesRequestSchema)
    .output(GetInstancesResultSchema),
  postXAmzTargetLightsail20161128GetKeyPair: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetKeyPair',
      description: 'Returns information about a specific key pair.',
      successDescription: 'Success',
    })
    .input(GetKeyPairRequestSchema)
    .output(GetKeyPairResultSchema),
  postXAmzTargetLightsail20161128GetKeyPairs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetKeyPairs',
      description: "Returns information about all key pairs in the user's account.",
      successDescription: 'Success',
    })
    .input(GetKeyPairsRequestSchema)
    .output(GetKeyPairsResultSchema),
  postXAmzTargetLightsail20161128GetLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancer',
      description: 'Returns information about the specified Lightsail load balancer.',
      successDescription: 'Success',
    })
    .input(GetLoadBalancerRequestSchema)
    .output(GetLoadBalancerResultSchema),
  postXAmzTargetLightsail20161128GetLoadBalancerMetricData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData',
      description:
        '<p>Returns information about health metrics for your Lightsail load balancer.</p> <p>Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>',
      successDescription: 'Success',
    })
    .input(GetLoadBalancerMetricDataRequestSchema)
    .output(GetLoadBalancerMetricDataResultSchema),
  postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates',
      description:
        '<p>Returns information about the TLS certificates that are associated with the specified Lightsail load balancer.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>You can have a maximum of 2 certificates associated with a Lightsail load balancer. One is active and the other is inactive.</p>',
      successDescription: 'Success',
    })
    .input(GetLoadBalancerTlsCertificatesRequestSchema)
    .output(GetLoadBalancerTlsCertificatesResultSchema),
  postXAmzTargetLightsail20161128GetLoadBalancerTlsPolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies',
      description:
        '<p>Returns a list of TLS security policies that you can apply to Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetLoadBalancerTlsPoliciesRequestSchema)
    .output(GetLoadBalancerTlsPoliciesResultSchema),
  postXAmzTargetLightsail20161128GetLoadBalancers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancers',
      description: 'Returns information about all load balancers in an account.',
      successDescription: 'Success',
    })
    .input(GetLoadBalancersRequestSchema)
    .output(GetLoadBalancersResultSchema),
  postXAmzTargetLightsail20161128GetOperation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetOperation',
      description:
        'Returns information about a specific operation. Operations include events such as when you create an instance, allocate a static IP, attach a static IP, and so on.',
      successDescription: 'Success',
    })
    .input(GetOperationRequestSchema)
    .output(GetOperationResultSchema),
  postXAmzTargetLightsail20161128GetOperations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetOperations',
      description:
        '<p>Returns information about all operations.</p> <p>Results are returned from oldest to newest, up to a maximum of 200. Results can be paged by making each subsequent call to <code>GetOperations</code> use the maximum (last) <code>statusChangedAt</code> value from the previous request.</p>',
      successDescription: 'Success',
    })
    .input(GetOperationsRequestSchema)
    .output(GetOperationsResultSchema),
  postXAmzTargetLightsail20161128GetOperationsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetOperationsForResource',
      description: 'Gets operations for a specific resource (e.g., an instance or a static IP).',
      successDescription: 'Success',
    })
    .input(GetOperationsForResourceRequestSchema)
    .output(GetOperationsForResourceResultSchema),
  postXAmzTargetLightsail20161128GetRegions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRegions',
      description:
        'Returns a list of all valid regions for Amazon Lightsail. Use the <code>include availability zones</code> parameter to also return the Availability Zones in a region.',
      successDescription: 'Success',
    })
    .input(GetRegionsRequestSchema)
    .output(GetRegionsResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase',
      description: 'Returns information about a specific database in Amazon Lightsail.',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseRequestSchema)
    .output(GetRelationalDatabaseResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints',
      description:
        '<p>Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the major engine version of a database.</p> <p>You can use a blueprint ID to create a new database that runs a specific database engine.</p>',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseBlueprintsRequestSchema)
    .output(GetRelationalDatabaseBlueprintsResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseBundles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles',
      description:
        '<p>Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database.</p> <p>You can use a bundle ID to create a new database with explicit performance specifications.</p>',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseBundlesRequestSchema)
    .output(GetRelationalDatabaseBundlesResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents',
      description: 'Returns a list of events for a specific database in Amazon Lightsail.',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseEventsRequestSchema)
    .output(GetRelationalDatabaseEventsResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseLogEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents',
      description: 'Returns a list of log events for a database in Amazon Lightsail.',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseLogEventsRequestSchema)
    .output(GetRelationalDatabaseLogEventsResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreams: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams',
      description:
        'Returns a list of available log streams for a specific database in Amazon Lightsail.',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseLogStreamsRequestSchema)
    .output(GetRelationalDatabaseLogStreamsResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword',
      description:
        '<p>Returns the current, previous, or pending versions of the master user password for a Lightsail database.</p> <p>The <code>GetRelationalDatabaseMasterUserPassword</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName.</p>',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseMasterUserPasswordRequestSchema)
    .output(GetRelationalDatabaseMasterUserPasswordResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseMetricData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData',
      description:
        '<p>Returns the data points of the specified metric for a database in Amazon Lightsail.</p> <p>Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseMetricDataRequestSchema)
    .output(GetRelationalDatabaseMetricDataResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters',
      description:
        '<p>Returns all of the runtime parameters offered by the underlying database software, or engine, for a specific database in Amazon Lightsail.</p> <p>In addition to the parameter names and values, this operation returns other information about each parameter. This information includes whether changes require a reboot, whether the parameter is modifiable, the allowed values, and the data types.</p>',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseParametersRequestSchema)
    .output(GetRelationalDatabaseParametersResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot',
      description: 'Returns information about a specific database snapshot in Amazon Lightsail.',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseSnapshotRequestSchema)
    .output(GetRelationalDatabaseSnapshotResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshots: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots',
      description: 'Returns information about all of your database snapshots in Amazon Lightsail.',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabaseSnapshotsRequestSchema)
    .output(GetRelationalDatabaseSnapshotsResultSchema),
  postXAmzTargetLightsail20161128GetRelationalDatabases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases',
      description: 'Returns information about all of your databases in Amazon Lightsail.',
      successDescription: 'Success',
    })
    .input(GetRelationalDatabasesRequestSchema)
    .output(GetRelationalDatabasesResultSchema),
  postXAmzTargetLightsail20161128GetStaticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetStaticIp',
      description: 'Returns information about an Amazon Lightsail static IP.',
      successDescription: 'Success',
    })
    .input(GetStaticIpRequestSchema)
    .output(GetStaticIpResultSchema),
  postXAmzTargetLightsail20161128GetStaticIps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.GetStaticIps',
      description: "Returns information about all static IPs in the user's account.",
      successDescription: 'Success',
    })
    .input(GetStaticIpsRequestSchema)
    .output(GetStaticIpsResultSchema),
  postXAmzTargetLightsail20161128ImportKeyPair: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.ImportKeyPair',
      description: 'Imports a public SSH key from a specific key pair.',
      successDescription: 'Success',
    })
    .input(ImportKeyPairRequestSchema)
    .output(ImportKeyPairResultSchema),
  postXAmzTargetLightsail20161128IsVpcPeered: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.IsVpcPeered',
      description: 'Returns a Boolean value indicating whether your Lightsail VPC is peered.',
      successDescription: 'Success',
    })
    .input(IsVpcPeeredRequestSchema)
    .output(IsVpcPeeredResultSchema),
  postXAmzTargetLightsail20161128OpenInstancePublicPorts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts',
      description:
        '<p>Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol.</p> <p>The <code>OpenInstancePublicPorts</code> action supports tag-based access control via resource tags applied to the resource identified by <code>instanceName</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(OpenInstancePublicPortsRequestSchema)
    .output(OpenInstancePublicPortsResultSchema),
  postXAmzTargetLightsail20161128PeerVpc: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.PeerVpc',
      description: "Peers the Lightsail VPC with the user's default VPC.",
      successDescription: 'Success',
    })
    .input(PeerVpcRequestSchema)
    .output(PeerVpcResultSchema),
  postXAmzTargetLightsail20161128PutAlarm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.PutAlarm',
      description:
        '<p>Creates or updates an alarm, and associates it with the specified metric.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p> <p>When this action creates an alarm, the alarm state is immediately set to <code>INSUFFICIENT_DATA</code>. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed.</p> <p>When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm. The alarm is then evaluated with the updated configuration.</p>',
      successDescription: 'Success',
    })
    .input(PutAlarmRequestSchema)
    .output(PutAlarmResultSchema),
  postXAmzTargetLightsail20161128PutInstancePublicPorts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts',
      description:
        '<p>Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. This action also closes all currently open ports that are not included in the request. Include all of the ports and the protocols you want to open in your <code>PutInstancePublicPorts</code>request. Or use the <code>OpenInstancePublicPorts</code> action to open ports without closing currently open ports.</p> <p>The <code>PutInstancePublicPorts</code> action supports tag-based access control via resource tags applied to the resource identified by <code>instanceName</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(PutInstancePublicPortsRequestSchema)
    .output(PutInstancePublicPortsResultSchema),
  postXAmzTargetLightsail20161128RebootInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.RebootInstance',
      description:
        '<p>Restarts a specific instance.</p> <p>The <code>reboot instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(RebootInstanceRequestSchema)
    .output(RebootInstanceResultSchema),
  postXAmzTargetLightsail20161128RebootRelationalDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase',
      description:
        '<p>Restarts a specific database in Amazon Lightsail.</p> <p>The <code>reboot relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(RebootRelationalDatabaseRequestSchema)
    .output(RebootRelationalDatabaseResultSchema),
  postXAmzTargetLightsail20161128RegisterContainerImage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.RegisterContainerImage',
      description:
        '<p>Registers a container image to your Amazon Lightsail container service.</p> <note> <p>This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-pushing-container-images">Pushing and managing container images on your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(RegisterContainerImageRequestSchema)
    .output(RegisterContainerImageResultSchema),
  postXAmzTargetLightsail20161128ReleaseStaticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp',
      description: 'Deletes a specific static IP from your account.',
      successDescription: 'Success',
    })
    .input(ReleaseStaticIpRequestSchema)
    .output(ReleaseStaticIpResultSchema),
  postXAmzTargetLightsail20161128ResetDistributionCache: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.ResetDistributionCache',
      description:
        '<p>Deletes currently cached content from your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After resetting the cache, the next time a content request is made, your distribution pulls, serves, and caches it from the origin.</p>',
      successDescription: 'Success',
    })
    .input(ResetDistributionCacheRequestSchema)
    .output(ResetDistributionCacheResultSchema),
  postXAmzTargetLightsail20161128SendContactMethodVerification: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification',
      description:
        '<p>Sends a verification request to an email contact method to ensure it\'s owned by the requester. SMS contact methods don\'t need to be verified.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p> <p>A verification request is sent to the contact method when you initially create it. Use this action to send another verification request if a previous verification request was deleted, or has expired.</p> <important> <p>Notifications are not sent to an email contact method until after it is verified, and confirmed as valid.</p> </important>',
      successDescription: 'Success',
    })
    .input(SendContactMethodVerificationRequestSchema)
    .output(SendContactMethodVerificationResultSchema),
  postXAmzTargetLightsail20161128SetIpAddressType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.SetIpAddressType',
      description:
        '<p>Sets the IP address type for an Amazon Lightsail resource.</p> <p>Use this action to enable dual-stack for a resource, which enables IPv4 and IPv6 for the specified resource. Alternately, you can use this action to disable dual-stack, and enable IPv4 only.</p>',
      successDescription: 'Success',
    })
    .input(SetIpAddressTypeRequestSchema)
    .output(SetIpAddressTypeResultSchema),
  postXAmzTargetLightsail20161128SetResourceAccessForBucket: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket',
      description:
        '<p>Sets the Amazon Lightsail resources that can access the specified Lightsail bucket.</p> <p>Lightsail buckets currently support setting access for Lightsail instances in the same Amazon Web Services Region.</p>',
      successDescription: 'Success',
    })
    .input(SetResourceAccessForBucketRequestSchema)
    .output(SetResourceAccessForBucketResultSchema),
  postXAmzTargetLightsail20161128StartGUISession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.StartGUISession',
      description:
        'Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s operating system and application. The session will be active for 1 hour. Use this action to resume the session after it expires. ',
      successDescription: 'Success',
    })
    .input(StartGUISessionRequestSchema)
    .output(StartGUISessionResultSchema),
  postXAmzTargetLightsail20161128StartInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.StartInstance',
      description:
        '<p>Starts a specific Amazon Lightsail instance from a stopped state. To restart an instance, use the <code>reboot instance</code> operation.</p> <note> <p>When you start a stopped instance, Lightsail assigns a new public IP address to the instance. To use the same IP address after stopping and starting an instance, create a static IP address and attach it to the instance. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-create-static-ip">Amazon Lightsail Developer Guide</a>.</p> </note> <p>The <code>start instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(StartInstanceRequestSchema)
    .output(StartInstanceResultSchema),
  postXAmzTargetLightsail20161128StartRelationalDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase',
      description:
        '<p>Starts a specific database from a stopped state in Amazon Lightsail. To restart a database, use the <code>reboot relational database</code> operation.</p> <p>The <code>start relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(StartRelationalDatabaseRequestSchema)
    .output(StartRelationalDatabaseResultSchema),
  postXAmzTargetLightsail20161128StopGUISession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.StopGUISession',
      description:
        'Terminates a web-based NICE DCV session that’s used to access a virtual computer’s operating system or application. The session will close and any unsaved data will be lost.',
      successDescription: 'Success',
    })
    .input(StopGUISessionRequestSchema)
    .output(StopGUISessionResultSchema),
  postXAmzTargetLightsail20161128StopInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.StopInstance',
      description:
        '<p>Stops a specific Amazon Lightsail instance that is currently running.</p> <note> <p>When you start a stopped instance, Lightsail assigns a new public IP address to the instance. To use the same IP address after stopping and starting an instance, create a static IP address and attach it to the instance. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-create-static-ip">Amazon Lightsail Developer Guide</a>.</p> </note> <p>The <code>stop instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(StopInstanceRequestSchema)
    .output(StopInstanceResultSchema),
  postXAmzTargetLightsail20161128StopRelationalDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase',
      description:
        '<p>Stops a specific database that is currently running in Amazon Lightsail.</p> <p>The <code>stop relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(StopRelationalDatabaseRequestSchema)
    .output(StopRelationalDatabaseResultSchema),
  postXAmzTargetLightsail20161128TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.TagResource',
      description:
        '<p>Adds one or more tags to the specified Amazon Lightsail resource. Each resource can have a maximum of 50 tags. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p> <p>The <code>tag resource</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>resource name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResultSchema),
  postXAmzTargetLightsail20161128TestAlarm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.TestAlarm',
      description:
        '<p>Tests an alarm by displaying a banner on the Amazon Lightsail console. If a notification trigger is configured for the specified alarm, the test also sends a notification to the notification protocol (<code>Email</code> and/or <code>SMS</code>) configured for the alarm.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
      successDescription: 'Success',
    })
    .input(TestAlarmRequestSchema)
    .output(TestAlarmResultSchema),
  postXAmzTargetLightsail20161128UnpeerVpc: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UnpeerVpc',
      description: "Unpeers the Lightsail VPC from the user's default VPC.",
      successDescription: 'Success',
    })
    .input(UnpeerVpcRequestSchema)
    .output(UnpeerVpcResultSchema),
  postXAmzTargetLightsail20161128UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UntagResource',
      description:
        '<p>Deletes the specified set of tag keys and their values from the specified Amazon Lightsail resource.</p> <p>The <code>untag resource</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>resource name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResultSchema),
  postXAmzTargetLightsail20161128UpdateBucket: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateBucket',
      description:
        '<p>Updates an existing Amazon Lightsail bucket.</p> <p>Use this action to update the configuration of an existing bucket, such as versioning, public accessibility, and the Amazon Web Services accounts that can access the bucket.</p>',
      successDescription: 'Success',
    })
    .input(UpdateBucketRequestSchema)
    .output(UpdateBucketResultSchema),
  postXAmzTargetLightsail20161128UpdateBucketBundle: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle',
      description:
        "<p>Updates the bundle, or storage plan, of an existing Amazon Lightsail bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket. You can update a bucket's bundle only one time within a monthly Amazon Web Services billing cycle. To determine if you can update a bucket's bundle, use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBuckets.html\">GetBuckets</a> action. The <code>ableToUpdateBundle</code> parameter in the response will indicate whether you can currently update a bucket's bundle.</p> <p>Update a bucket's bundle if it's consistently going over its storage space or data transfer quota, or if a bucket's usage is consistently in the lower range of its storage space or data transfer quota. Due to the unpredictable usage fluctuations that a bucket might experience, we strongly recommend that you update a bucket's bundle only as a long-term strategy, instead of as a short-term, monthly cost-cutting measure. Choose a bucket bundle that will provide the bucket with ample storage space and data transfer for a long time to come.</p>",
      successDescription: 'Success',
    })
    .input(UpdateBucketBundleRequestSchema)
    .output(UpdateBucketBundleResultSchema),
  postXAmzTargetLightsail20161128UpdateContainerService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateContainerService',
      description:
        'Updates the configuration of your Amazon Lightsail container service, such as its power, scale, and public domain names.',
      successDescription: 'Success',
    })
    .input(UpdateContainerServiceRequestSchema)
    .output(UpdateContainerServiceResultSchema),
  postXAmzTargetLightsail20161128UpdateDistribution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateDistribution',
      description:
        '<p>Updates an existing Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Use this action to update the configuration of your existing distribution.</p>',
      successDescription: 'Success',
    })
    .input(UpdateDistributionRequestSchema)
    .output(UpdateDistributionResultSchema),
  postXAmzTargetLightsail20161128UpdateDistributionBundle: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle',
      description:
        "<p>Updates the bundle of your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution.</p> <p>Update your distribution's bundle if your distribution is going over its monthly network transfer quota and is incurring an overage fee.</p> <p>You can update your distribution's bundle only one time within your monthly Amazon Web Services billing cycle. To determine if you can update your distribution's bundle, use the <code>GetDistributions</code> action. The <code>ableToUpdateBundle</code> parameter in the result will indicate whether you can currently update your distribution's bundle.</p>",
      successDescription: 'Success',
    })
    .input(UpdateDistributionBundleRequestSchema)
    .output(UpdateDistributionBundleResultSchema),
  postXAmzTargetLightsail20161128UpdateDomainEntry: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry',
      description:
        '<p>Updates a domain recordset after it is created.</p> <p>The <code>update domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateDomainEntryRequestSchema)
    .output(UpdateDomainEntryResultSchema),
  postXAmzTargetLightsail20161128UpdateInstanceMetadataOptions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions',
      description:
        'Modifies the Amazon Lightsail instance metadata parameters on a running or stopped instance. When you modify the parameters on a running instance, the <code>GetInstance</code> or <code>GetInstances</code> API operation initially responds with a state of <code>pending</code>. After the parameter modifications are successfully applied, the state changes to <code>applied</code> in subsequent <code>GetInstance</code> or <code>GetInstances</code> API calls. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-instance-metadata-service">Use IMDSv2 with an Amazon Lightsail instance</a> in the <i>Amazon Lightsail Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(UpdateInstanceMetadataOptionsRequestSchema)
    .output(UpdateInstanceMetadataOptionsResultSchema),
  postXAmzTargetLightsail20161128UpdateLoadBalancerAttribute: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute',
      description:
        '<p>Updates the specified attribute for a load balancer. You can only update one attribute at a time.</p> <p>The <code>update load balancer attribute</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateLoadBalancerAttributeRequestSchema)
    .output(UpdateLoadBalancerAttributeResultSchema),
  postXAmzTargetLightsail20161128UpdateRelationalDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase',
      description:
        '<p>Allows the update of one or more attributes of a database in Amazon Lightsail.</p> <p>Updates are applied immediately, or in cases where the updates could result in an outage, are applied during the database\'s predefined maintenance window.</p> <p>The <code>update relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateRelationalDatabaseRequestSchema)
    .output(UpdateRelationalDatabaseResultSchema),
  postXAmzTargetLightsail20161128UpdateRelationalDatabaseParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters',
      description:
        '<p>Allows the update of one or more parameters of a database in Amazon Lightsail.</p> <p>Parameter updates don\'t cause outages; therefore, their application is not subject to the preferred maintenance window. However, there are two ways in which parameter updates are applied: <code>dynamic</code> or <code>pending-reboot</code>. Parameters marked with a <code>dynamic</code> apply type are applied immediately. Parameters marked with a <code>pending-reboot</code> apply type are applied only after the database is rebooted using the <code>reboot relational database</code> operation.</p> <p>The <code>update relational database parameters</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateRelationalDatabaseParametersRequestSchema)
    .output(UpdateRelationalDatabaseParametersResultSchema),
}
