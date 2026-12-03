import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CancelClusterRequestSchema,
  CancelClusterResultSchema,
  CancelJobRequestSchema,
  CancelJobResultSchema,
  ClusterIdSchema,
  CreateAddressRequestSchema,
  CreateAddressResultSchema,
  CreateClusterRequestSchema,
  CreateClusterResultSchema,
  CreateJobRequestSchema,
  CreateJobResultSchema,
  CreateLongTermPricingRequestSchema,
  CreateLongTermPricingResultSchema,
  CreateReturnShippingLabelRequestSchema,
  CreateReturnShippingLabelResultSchema,
  DescribeAddressRequestSchema,
  DescribeAddressResultSchema,
  DescribeAddressesResultSchema,
  DescribeClusterRequestSchema,
  DescribeClusterResultSchema,
  DescribeJobRequestSchema,
  DescribeJobResultSchema,
  DescribeReturnShippingLabelRequestSchema,
  DescribeReturnShippingLabelResultSchema,
  GetJobManifestRequestSchema,
  GetJobManifestResultSchema,
  GetJobUnlockCodeRequestSchema,
  GetJobUnlockCodeResultSchema,
  GetSnowballUsageRequestSchema,
  GetSnowballUsageResultSchema,
  GetSoftwareUpdatesRequestSchema,
  GetSoftwareUpdatesResultSchema,
  ListClusterJobsResultSchema,
  ListClustersResultSchema,
  ListCompatibleImagesResultSchema,
  ListJobsResultSchema,
  ListLongTermPricingResultSchema,
  ListServiceVersionsRequestSchema,
  ListServiceVersionsResultSchema,
  UpdateClusterRequestSchema,
  UpdateClusterResultSchema,
  UpdateJobRequestSchema,
  UpdateJobResultSchema,
  UpdateJobShipmentStateRequestSchema,
  UpdateJobShipmentStateResultSchema,
  UpdateLongTermPricingRequestSchema,
  UpdateLongTermPricingResultSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSIESnowballJobManagementServiceCancelCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
      description:
        "Cancels a cluster job. You can only cancel a cluster job while it's in the <code>AwaitingQuorum</code> status. You'll have at least an hour after creating a cluster job to cancel it.",
      successDescription: 'Success',
    })
    .input(CancelClusterRequestSchema)
    .output(CancelClusterResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceCancelJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
      description:
        "Cancels the specified job. You can only cancel a job before its <code>JobState</code> value changes to <code>PreparingAppliance</code>. Requesting the <code>ListJobs</code> or <code>DescribeJob</code> action returns a job's <code>JobState</code> as part of the response element data returned.",
      successDescription: 'Success',
    })
    .input(CancelJobRequestSchema)
    .output(CancelJobResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceCreateAddress: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
      description:
        'Creates an address for a Snow device to be shipped to. In most regions, addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. If the address is invalid or unsupported, then an exception is thrown.',
      successDescription: 'Success',
    })
    .input(CreateAddressRequestSchema)
    .output(CreateAddressResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceCreateCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
      description:
        'Creates an empty cluster. Each cluster supports five nodes. You use the <a>CreateJob</a> action separately to create the jobs for each of these nodes. The cluster does not ship until these five node jobs have been created.',
      successDescription: 'Success',
    })
    .input(CreateClusterRequestSchema)
    .output(CreateClusterResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceCreateJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob',
      description:
        '<p>Creates a job to import or export data between Amazon S3 and your on-premises data center. Your Amazon Web Services account must have the right trust policies and permissions in place to create a job for a Snow device. If you\'re creating a job for a node in a cluster, you only need to provide the <code>clusterId</code> value; the other job attributes are inherited from the cluster. </p> <note> <p>Only the Snowball; Edge device type is supported when ordering clustered jobs.</p> <p>The device capacity is optional.</p> <p>Availability of device types differ by Amazon Web Services Region. For more information about Region availability, see <a href="https://aws.amazon.com/about-aws/global-infrastructure/regional-product-services/?p=ngi&amp;loc=4">Amazon Web Services Regional Services</a>.</p> </note> <p/> <p class="title"> <b>Snow Family devices and their capacities.</b> </p> <ul> <li> <p>Device type: <b>SNC1_SSD</b> </p> <ul> <li> <p>Capacity: T14</p> </li> <li> <p>Description: Snowcone </p> </li> </ul> <p/> </li> <li> <p>Device type: <b>SNC1_HDD</b> </p> <ul> <li> <p>Capacity: T8</p> </li> <li> <p>Description: Snowcone </p> </li> </ul> <p/> </li> <li> <p>Device type: <b>EDGE_S</b> </p> <ul> <li> <p>Capacity: T98</p> </li> <li> <p>Description: Snowball Edge Storage Optimized for data transfer only </p> </li> </ul> <p/> </li> <li> <p>Device type: <b>EDGE_CG</b> </p> <ul> <li> <p>Capacity: T42</p> </li> <li> <p>Description: Snowball Edge Compute Optimized with GPU</p> </li> </ul> <p/> </li> <li> <p>Device type: <b>EDGE_C</b> </p> <ul> <li> <p>Capacity: T42</p> </li> <li> <p>Description: Snowball Edge Compute Optimized without GPU</p> </li> </ul> <p/> </li> <li> <p>Device type: <b>EDGE</b> </p> <ul> <li> <p>Capacity: T100</p> </li> <li> <p>Description: Snowball Edge Storage Optimized with EC2 Compute</p> </li> </ul> <p/> </li> <li> <p>Device type: <b>STANDARD</b> </p> <ul> <li> <p>Capacity: T50</p> </li> <li> <p>Description: Original Snowball device</p> <note> <p>This device is only available in the Ningxia, Beijing, and Singapore Amazon Web Services Region </p> </note> </li> </ul> <p/> </li> <li> <p>Device type: <b>STANDARD</b> </p> <ul> <li> <p>Capacity: T80</p> </li> <li> <p>Description: Original Snowball device</p> <note> <p>This device is only available in the Ningxia, Beijing, and Singapore Amazon Web Services Region. </p> </note> </li> </ul> <p/> </li> <li> <p>Device type: <b>V3_5C</b> </p> <ul> <li> <p>Capacity: T32</p> </li> <li> <p>Description: Snowball Edge Compute Optimized without GPU</p> </li> </ul> <p/> </li> <li> <p>Device type: <b>V3_5S</b> </p> <ul> <li> <p>Capacity: T240</p> </li> <li> <p>Description: Snowball Edge Storage Optimized 210TB</p> </li> </ul> <p/> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CreateJobRequestSchema)
    .output(CreateJobResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricing: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
      description:
        'Creates a job with the long-term usage option for a device. The long-term usage is a 1-year or 3-year long-term pricing type for the device. You are billed upfront, and Amazon Web Services provides discounts for long-term pricing. ',
      successDescription: 'Success',
    })
    .input(CreateLongTermPricingRequestSchema)
    .output(CreateLongTermPricingResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
      description:
        'Creates a shipping label that will be used to return the Snow device to Amazon Web Services.',
      successDescription: 'Success',
    })
    .input(CreateReturnShippingLabelRequestSchema)
    .output(CreateReturnShippingLabelResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddress: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
      description:
        'Takes an <code>AddressId</code> and returns specific details about that address in the form of an <code>Address</code> object.',
      successDescription: 'Success',
    })
    .input(DescribeAddressRequestSchema)
    .output(DescribeAddressResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
      description:
        'Returns a specified number of <code>ADDRESS</code> objects. Calling this API in one of the US regions will return addresses from the list of all addresses associated with this account in all US regions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(DescribeAddressesResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
      description:
        'Returns information about a specific cluster including shipping information, cluster status, and other important metadata.',
      successDescription: 'Success',
    })
    .input(DescribeClusterRequestSchema)
    .output(DescribeClusterResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
      description:
        'Returns information about a specific job including shipping information, job status, and other important metadata. ',
      successDescription: 'Success',
    })
    .input(DescribeJobRequestSchema)
    .output(DescribeJobResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
      description:
        'Information on the shipping label of a Snow device that is being returned to Amazon Web Services.',
      successDescription: 'Success',
    })
    .input(DescribeReturnShippingLabelRequestSchema)
    .output(DescribeReturnShippingLabelResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceGetJobManifest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest',
      description:
        "<p>Returns a link to an Amazon S3 presigned URL for the manifest file associated with the specified <code>JobId</code> value. You can access the manifest file for up to 60 minutes after this request has been made. To access the manifest file after 60 minutes have passed, you'll have to make another call to the <code>GetJobManifest</code> action.</p> <p>The manifest is an encrypted file that you can download after your job enters the <code>WithCustomer</code> status. This is the only valid status for calling this API as the manifest and <code>UnlockCode</code> code value are used for securing your device and should only be used when you have the device. The manifest is decrypted by using the <code>UnlockCode</code> code value, when you pass both values to the Snow device through the Snowball client when the client is started for the first time. </p> <p>As a best practice, we recommend that you don't save a copy of an <code>UnlockCode</code> value in the same location as the manifest file for that job. Saving these separately helps prevent unauthorized parties from gaining access to the Snow device associated with that job.</p> <p>The credentials of a given job, including its manifest file and unlock code, expire 360 days after the job is created.</p>",
      successDescription: 'Success',
    })
    .input(GetJobManifestRequestSchema)
    .output(GetJobManifestResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode',
      description:
        "<p>Returns the <code>UnlockCode</code> code value for the specified job. A particular <code>UnlockCode</code> value can be accessed for up to 360 days after the associated job has been created.</p> <p>The <code>UnlockCode</code> value is a 29-character code with 25 alphanumeric characters and 4 hyphens. This code is used to decrypt the manifest file when it is passed along with the manifest to the Snow device through the Snowball client when the client is started for the first time. The only valid status for calling this API is <code>WithCustomer</code> as the manifest and <code>Unlock</code> code values are used for securing your device and should only be used when you have the device.</p> <p>As a best practice, we recommend that you don't save a copy of the <code>UnlockCode</code> in the same location as the manifest file for that job. Saving these separately helps prevent unauthorized parties from gaining access to the Snow device associated with that job.</p>",
      successDescription: 'Success',
    })
    .input(GetJobUnlockCodeRequestSchema)
    .output(GetJobUnlockCodeResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
      description:
        '<p>Returns information about the Snow Family service limit for your account, and also the number of Snow devices your account has in use.</p> <p>The default service limit for the number of Snow devices that you can have at one time is 1. If you want to increase your service limit, contact Amazon Web Services Support.</p>',
      successDescription: 'Success',
    })
    .input(GetSnowballUsageRequestSchema)
    .output(GetSnowballUsageResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
      description:
        'Returns an Amazon S3 presigned URL for an update file associated with a specified <code>JobId</code>.',
      successDescription: 'Success',
    })
    .input(GetSoftwareUpdatesRequestSchema)
    .output(GetSoftwareUpdatesResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceListClusterJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs',
      description:
        "Returns an array of <code>JobListEntry</code> objects of the specified length. Each <code>JobListEntry</code> object is for a job in the specified cluster and contains a job's state, a job's ID, and other information.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({
              description:
                'The 39-character ID for the cluster that you want to list, for example <code>CID123e4567-e89b-12d3-a456-426655440000</code>.',
            }),
        ),
      }),
    )
    .output(ListClusterJobsResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceListClusters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
      description:
        "Returns an array of <code>ClusterListEntry</code> objects of the specified length. Each <code>ClusterListEntry</code> object contains a cluster's state, a cluster's ID, and other important status information.",
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListClustersResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
      description:
        'This action returns a list of the different Amazon EC2 Amazon Machine Images (AMIs) that are owned by your Amazon Web Services accountthat would be supported for use on a Snow device. Currently, supported AMIs are based on the Amazon Linux-2, Ubuntu 20.04 LTS - Focal, or Ubuntu 22.04 LTS - Jammy images, available on the Amazon Web Services Marketplace. Ubuntu 16.04 LTS - Xenial (HVM) images are no longer supported in the Market, but still supported for use on devices through Amazon EC2 VM Import/Export and running locally in AMIs.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCompatibleImagesResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceListJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
      description:
        "Returns an array of <code>JobListEntry</code> objects of the specified length. Each <code>JobListEntry</code> object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. Calling this API action in one of the US regions will return jobs from the list of all jobs associated with this account in all US regions.",
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListJobsResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
      description: 'Lists all long-term pricing types.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListLongTermPricingResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
      description:
        'Lists all supported versions for Snow on-device services. Returns an array of <code>ServiceVersion</code> object containing the supported versions for a particular service.',
      successDescription: 'Success',
    })
    .input(ListServiceVersionsRequestSchema)
    .output(ListServiceVersionsResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
      description:
        "While a cluster's <code>ClusterState</code> value is in the <code>AwaitingQuorum</code> state, you can update some of the information associated with a cluster. Once the cluster changes to a different job state, usually 60 minutes after the cluster being created, this action is no longer available.",
      successDescription: 'Success',
    })
    .input(UpdateClusterRequestSchema)
    .output(UpdateClusterResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
      description:
        "While a job's <code>JobState</code> value is <code>New</code>, you can update some of the information associated with a job. Once the job changes to a different job state, usually within 60 minutes of the job being created, this action is no longer available.",
      successDescription: 'Success',
    })
    .input(UpdateJobRequestSchema)
    .output(UpdateJobResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
      description: 'Updates the state when a shipment state changes to a different state.',
      successDescription: 'Success',
    })
    .input(UpdateJobShipmentStateRequestSchema)
    .output(UpdateJobShipmentStateResultSchema),
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricing: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
      description: 'Updates the long-term pricing type.',
      successDescription: 'Success',
    })
    .input(UpdateLongTermPricingRequestSchema)
    .output(UpdateLongTermPricingResultSchema),
}
