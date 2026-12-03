import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  ArtifactCategorySchema,
  CreateDevicePoolRequestSchema,
  CreateDevicePoolResultSchema,
  CreateInstanceProfileRequestSchema,
  CreateInstanceProfileResultSchema,
  CreateNetworkProfileRequestSchema,
  CreateNetworkProfileResultSchema,
  CreateProjectRequestSchema,
  CreateProjectResultSchema,
  CreateRemoteAccessSessionRequestSchema,
  CreateRemoteAccessSessionResultSchema,
  CreateTestGridProjectRequestSchema,
  CreateTestGridProjectResultSchema,
  CreateTestGridUrlRequestSchema,
  CreateTestGridUrlResultSchema,
  CreateUploadRequestSchema,
  CreateUploadResultSchema,
  CreateVPCEConfigurationRequestSchema,
  CreateVPCEConfigurationResultSchema,
  DateTimeSchema,
  DeleteDevicePoolRequestSchema,
  DeleteDevicePoolResultSchema,
  DeleteInstanceProfileRequestSchema,
  DeleteInstanceProfileResultSchema,
  DeleteNetworkProfileRequestSchema,
  DeleteNetworkProfileResultSchema,
  DeleteProjectRequestSchema,
  DeleteProjectResultSchema,
  DeleteRemoteAccessSessionRequestSchema,
  DeleteRemoteAccessSessionResultSchema,
  DeleteRunRequestSchema,
  DeleteRunResultSchema,
  DeleteTestGridProjectRequestSchema,
  DeleteTestGridProjectResultSchema,
  DeleteUploadRequestSchema,
  DeleteUploadResultSchema,
  DeleteVPCEConfigurationRequestSchema,
  DeleteVPCEConfigurationResultSchema,
  DeviceFarmArnSchema,
  DeviceFiltersSchema,
  DevicePoolTypeSchema,
  GetAccountSettingsRequestSchema,
  GetAccountSettingsResultSchema,
  GetDeviceInstanceRequestSchema,
  GetDeviceInstanceResultSchema,
  GetDevicePoolCompatibilityRequestSchema,
  GetDevicePoolCompatibilityResultSchema,
  GetDevicePoolRequestSchema,
  GetDevicePoolResultSchema,
  GetDeviceRequestSchema,
  GetDeviceResultSchema,
  GetInstanceProfileRequestSchema,
  GetInstanceProfileResultSchema,
  GetJobRequestSchema,
  GetJobResultSchema,
  GetNetworkProfileRequestSchema,
  GetNetworkProfileResultSchema,
  GetOfferingStatusResultSchema,
  GetProjectRequestSchema,
  GetProjectResultSchema,
  GetRemoteAccessSessionRequestSchema,
  GetRemoteAccessSessionResultSchema,
  GetRunRequestSchema,
  GetRunResultSchema,
  GetSuiteRequestSchema,
  GetSuiteResultSchema,
  GetTestGridProjectRequestSchema,
  GetTestGridProjectResultSchema,
  GetTestGridSessionRequestSchema,
  GetTestGridSessionResultSchema,
  GetTestRequestSchema,
  GetTestResultSchema,
  GetUploadRequestSchema,
  GetUploadResultSchema,
  GetVPCEConfigurationRequestSchema,
  GetVPCEConfigurationResultSchema,
  InstallToRemoteAccessSessionRequestSchema,
  InstallToRemoteAccessSessionResultSchema,
  ListArtifactsResultSchema,
  ListDeviceInstancesRequestSchema,
  ListDeviceInstancesResultSchema,
  ListDevicePoolsResultSchema,
  ListDevicesResultSchema,
  ListInstanceProfilesRequestSchema,
  ListInstanceProfilesResultSchema,
  ListJobsResultSchema,
  ListNetworkProfilesRequestSchema,
  ListNetworkProfilesResultSchema,
  ListOfferingPromotionsRequestSchema,
  ListOfferingPromotionsResultSchema,
  ListOfferingTransactionsResultSchema,
  ListOfferingsResultSchema,
  ListProjectsResultSchema,
  ListRemoteAccessSessionsRequestSchema,
  ListRemoteAccessSessionsResultSchema,
  ListRunsResultSchema,
  ListSamplesResultSchema,
  ListSuitesResultSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTestGridProjectsResultSchema,
  ListTestGridSessionActionsResultSchema,
  ListTestGridSessionArtifactsResultSchema,
  ListTestGridSessionsResultSchema,
  ListTestsResultSchema,
  ListUniqueProblemsResultSchema,
  ListUploadsResultSchema,
  ListVPCEConfigurationsRequestSchema,
  ListVPCEConfigurationsResultSchema,
  PurchaseOfferingRequestSchema,
  PurchaseOfferingResultSchema,
  RenewOfferingRequestSchema,
  RenewOfferingResultSchema,
  ScheduleRunRequestSchema,
  ScheduleRunResultSchema,
  StopJobRequestSchema,
  StopJobResultSchema,
  StopRemoteAccessSessionRequestSchema,
  StopRemoteAccessSessionResultSchema,
  StopRunRequestSchema,
  StopRunResultSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TestGridSessionArtifactCategorySchema,
  TestGridSessionStatusSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateDeviceInstanceRequestSchema,
  UpdateDeviceInstanceResultSchema,
  UpdateDevicePoolRequestSchema,
  UpdateDevicePoolResultSchema,
  UpdateInstanceProfileRequestSchema,
  UpdateInstanceProfileResultSchema,
  UpdateNetworkProfileRequestSchema,
  UpdateNetworkProfileResultSchema,
  UpdateProjectRequestSchema,
  UpdateProjectResultSchema,
  UpdateTestGridProjectRequestSchema,
  UpdateTestGridProjectResultSchema,
  UpdateUploadRequestSchema,
  UpdateUploadResultSchema,
  UpdateVPCEConfigurationRequestSchema,
  UpdateVPCEConfigurationResultSchema,
  UploadTypeSchema,
} from './components'

export const contract = {
  postXAmzTargetDeviceFarm20150623CreateDevicePool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateDevicePool',
      description: 'Creates a device pool.',
      successDescription: 'Success',
    })
    .input(CreateDevicePoolRequestSchema)
    .output(CreateDevicePoolResultSchema),
  postXAmzTargetDeviceFarm20150623CreateInstanceProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateInstanceProfile',
      description:
        'Creates a profile that can be applied to one or more private fleet device instances.',
      successDescription: 'Success',
    })
    .input(CreateInstanceProfileRequestSchema)
    .output(CreateInstanceProfileResultSchema),
  postXAmzTargetDeviceFarm20150623CreateNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateNetworkProfile',
      description: 'Creates a network profile.',
      successDescription: 'Success',
    })
    .input(CreateNetworkProfileRequestSchema)
    .output(CreateNetworkProfileResultSchema),
  postXAmzTargetDeviceFarm20150623CreateProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateProject',
      description: 'Creates a project.',
      successDescription: 'Success',
    })
    .input(CreateProjectRequestSchema)
    .output(CreateProjectResultSchema),
  postXAmzTargetDeviceFarm20150623CreateRemoteAccessSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateRemoteAccessSession',
      description: 'Specifies and starts a remote access session.',
      successDescription: 'Success',
    })
    .input(CreateRemoteAccessSessionRequestSchema)
    .output(CreateRemoteAccessSessionResultSchema),
  postXAmzTargetDeviceFarm20150623CreateTestGridProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridProject',
      description:
        'Creates a Selenium testing project. Projects are used to track <a>TestGridSession</a> instances.',
      successDescription: 'Success',
    })
    .input(CreateTestGridProjectRequestSchema)
    .output(CreateTestGridProjectResultSchema),
  postXAmzTargetDeviceFarm20150623CreateTestGridUrl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateTestGridUrl',
      description:
        'Creates a signed, short-term URL that can be passed to a Selenium <code>RemoteWebDriver</code> constructor.',
      successDescription: 'Success',
    })
    .input(CreateTestGridUrlRequestSchema)
    .output(CreateTestGridUrlResultSchema),
  postXAmzTargetDeviceFarm20150623CreateUpload: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateUpload',
      description: 'Uploads an app or test scripts.',
      successDescription: 'Success',
    })
    .input(CreateUploadRequestSchema)
    .output(CreateUploadResultSchema),
  postXAmzTargetDeviceFarm20150623CreateVPCEConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.CreateVPCEConfiguration',
      description:
        'Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint.',
      successDescription: 'Success',
    })
    .input(CreateVPCEConfigurationRequestSchema)
    .output(CreateVPCEConfigurationResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteDevicePool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteDevicePool',
      description:
        'Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the system.',
      successDescription: 'Success',
    })
    .input(DeleteDevicePoolRequestSchema)
    .output(DeleteDevicePoolResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteInstanceProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteInstanceProfile',
      description: 'Deletes a profile that can be applied to one or more private device instances.',
      successDescription: 'Success',
    })
    .input(DeleteInstanceProfileRequestSchema)
    .output(DeleteInstanceProfileResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteNetworkProfile',
      description: 'Deletes a network profile.',
      successDescription: 'Success',
    })
    .input(DeleteNetworkProfileRequestSchema)
    .output(DeleteNetworkProfileResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteProject',
      description:
        '<p>Deletes an AWS Device Farm project, given the project ARN.</p> <p> Deleting this resource does not stop an in-progress run.</p>',
      successDescription: 'Success',
    })
    .input(DeleteProjectRequestSchema)
    .output(DeleteProjectResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteRemoteAccessSession',
      description: 'Deletes a completed remote access session and its results.',
      successDescription: 'Success',
    })
    .input(DeleteRemoteAccessSessionRequestSchema)
    .output(DeleteRemoteAccessSessionResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteRun',
      description:
        '<p>Deletes the run, given the run ARN.</p> <p> Deleting this resource does not stop an in-progress run.</p>',
      successDescription: 'Success',
    })
    .input(DeleteRunRequestSchema)
    .output(DeleteRunResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteTestGridProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteTestGridProject',
      description:
        '<p> Deletes a Selenium testing project and all content generated under it. </p> <important> <p>You cannot undo this operation.</p> </important> <note> <p>You cannot delete a project if it has active sessions.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteTestGridProjectRequestSchema)
    .output(DeleteTestGridProjectResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteUpload: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteUpload',
      description: 'Deletes an upload given the upload ARN.',
      successDescription: 'Success',
    })
    .input(DeleteUploadRequestSchema)
    .output(DeleteUploadResultSchema),
  postXAmzTargetDeviceFarm20150623DeleteVPCEConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteVPCEConfiguration',
      description: 'Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint.',
      successDescription: 'Success',
    })
    .input(DeleteVPCEConfigurationRequestSchema)
    .output(DeleteVPCEConfigurationResultSchema),
  postXAmzTargetDeviceFarm20150623GetAccountSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetAccountSettings',
      description:
        'Returns the number of unmetered iOS or unmetered Android devices that have been purchased by the account.',
      successDescription: 'Success',
    })
    .input(GetAccountSettingsRequestSchema)
    .output(GetAccountSettingsResultSchema),
  postXAmzTargetDeviceFarm20150623GetDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetDevice',
      description: 'Gets information about a unique device type.',
      successDescription: 'Success',
    })
    .input(GetDeviceRequestSchema)
    .output(GetDeviceResultSchema),
  postXAmzTargetDeviceFarm20150623GetDeviceInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetDeviceInstance',
      description:
        'Returns information about a device instance that belongs to a private device fleet.',
      successDescription: 'Success',
    })
    .input(GetDeviceInstanceRequestSchema)
    .output(GetDeviceInstanceResultSchema),
  postXAmzTargetDeviceFarm20150623GetDevicePool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetDevicePool',
      description: 'Gets information about a device pool.',
      successDescription: 'Success',
    })
    .input(GetDevicePoolRequestSchema)
    .output(GetDevicePoolResultSchema),
  postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibility: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetDevicePoolCompatibility',
      description: 'Gets information about compatibility with a device pool.',
      successDescription: 'Success',
    })
    .input(GetDevicePoolCompatibilityRequestSchema)
    .output(GetDevicePoolCompatibilityResultSchema),
  postXAmzTargetDeviceFarm20150623GetInstanceProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetInstanceProfile',
      description: 'Returns information about the specified instance profile.',
      successDescription: 'Success',
    })
    .input(GetInstanceProfileRequestSchema)
    .output(GetInstanceProfileResultSchema),
  postXAmzTargetDeviceFarm20150623GetJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetJob',
      description: 'Gets information about a job.',
      successDescription: 'Success',
    })
    .input(GetJobRequestSchema)
    .output(GetJobResultSchema),
  postXAmzTargetDeviceFarm20150623GetNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetNetworkProfile',
      description: 'Returns information about a network profile.',
      successDescription: 'Success',
    })
    .input(GetNetworkProfileRequestSchema)
    .output(GetNetworkProfileResultSchema),
  postXAmzTargetDeviceFarm20150623GetOfferingStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetOfferingStatus',
      description:
        'Gets the current status and future status of all offerings purchased by an AWS account. The response indicates how many offerings are currently available and the offerings that will be available in the next period. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
      successDescription: 'Success',
    })
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(GetOfferingStatusResultSchema),
  postXAmzTargetDeviceFarm20150623GetProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetProject',
      description: 'Gets information about a project.',
      successDescription: 'Success',
    })
    .input(GetProjectRequestSchema)
    .output(GetProjectResultSchema),
  postXAmzTargetDeviceFarm20150623GetRemoteAccessSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetRemoteAccessSession',
      description: 'Returns a link to a currently running remote access session.',
      successDescription: 'Success',
    })
    .input(GetRemoteAccessSessionRequestSchema)
    .output(GetRemoteAccessSessionResultSchema),
  postXAmzTargetDeviceFarm20150623GetRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetRun',
      description: 'Gets information about a run.',
      successDescription: 'Success',
    })
    .input(GetRunRequestSchema)
    .output(GetRunResultSchema),
  postXAmzTargetDeviceFarm20150623GetSuite: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetSuite',
      description: 'Gets information about a suite.',
      successDescription: 'Success',
    })
    .input(GetSuiteRequestSchema)
    .output(GetSuiteResultSchema),
  postXAmzTargetDeviceFarm20150623GetTest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetTest',
      description: 'Gets information about a test.',
      successDescription: 'Success',
    })
    .input(GetTestRequestSchema)
    .output(GetTestResultSchema),
  postXAmzTargetDeviceFarm20150623GetTestGridProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetTestGridProject',
      description: 'Retrieves information about a Selenium testing project.',
      successDescription: 'Success',
    })
    .input(GetTestGridProjectRequestSchema)
    .output(GetTestGridProjectResultSchema),
  postXAmzTargetDeviceFarm20150623GetTestGridSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetTestGridSession',
      description:
        '<p>A session is an instance of a browser created through a <code>RemoteWebDriver</code> with the URL from <a>CreateTestGridUrlResult$url</a>. You can use the following to look up sessions:</p> <ul> <li> <p>The session ARN (<a>GetTestGridSessionRequest$sessionArn</a>).</p> </li> <li> <p>The project ARN and a session ID (<a>GetTestGridSessionRequest$projectArn</a> and <a>GetTestGridSessionRequest$sessionId</a>).</p> </li> </ul> <p/>',
      successDescription: 'Success',
    })
    .input(GetTestGridSessionRequestSchema)
    .output(GetTestGridSessionResultSchema),
  postXAmzTargetDeviceFarm20150623GetUpload: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetUpload',
      description: 'Gets information about an upload.',
      successDescription: 'Success',
    })
    .input(GetUploadRequestSchema)
    .output(GetUploadResultSchema),
  postXAmzTargetDeviceFarm20150623GetVPCEConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.GetVPCEConfiguration',
      description:
        'Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint.',
      successDescription: 'Success',
    })
    .input(GetVPCEConfigurationRequestSchema)
    .output(GetVPCEConfigurationResultSchema),
  postXAmzTargetDeviceFarm20150623InstallToRemoteAccessSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.InstallToRemoteAccessSession',
      description:
        'Installs an application to the device in a remote access session. For Android applications, the file must be in .apk format. For iOS applications, the file must be in .ipa format.',
      successDescription: 'Success',
    })
    .input(InstallToRemoteAccessSessionRequestSchema)
    .output(InstallToRemoteAccessSessionResultSchema),
  postXAmzTargetDeviceFarm20150623ListArtifacts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListArtifacts',
      description: 'Gets information about artifacts.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: 'The run, job, suite, or test ARN.' }),
        ),
        type: z.intersection(
          ArtifactCategorySchema,
          z
            .any()
            .meta({
              description:
                "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
            }),
        ),
      }),
    )
    .output(ListArtifactsResultSchema),
  postXAmzTargetDeviceFarm20150623ListDeviceInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListDeviceInstances',
      description:
        'Returns information about the private device instances associated with one or more AWS accounts.',
      successDescription: 'Success',
    })
    .input(ListDeviceInstancesRequestSchema)
    .output(ListDeviceInstancesResultSchema),
  postXAmzTargetDeviceFarm20150623ListDevicePools: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListDevicePools',
      description: 'Gets information about device pools.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: 'The project ARN.' }),
        ),
        type: z
          .intersection(
            DevicePoolTypeSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDevicePoolsResultSchema),
  postXAmzTargetDeviceFarm20150623ListDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListDevices',
      description: 'Gets information about unique device types.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z
          .intersection(
            AmazonResourceNameSchema,
            z.any().meta({ description: 'The Amazon Resource Name (ARN) of the project.' }),
          )
          .exactOptional(),
        filters: z
          .intersection(
            DeviceFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Used to select a set of devices. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p>Attribute: The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this attribute is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p>Operator: The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p>Values: An array of one or more filter values.</p> <ul> <li> <p>The IN and NOT_IN operators take a values array that has one or more elements.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> <li> <p>In a request, the AVAILABILITY attribute takes the following values: AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> </ul> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDevicesResultSchema),
  postXAmzTargetDeviceFarm20150623ListInstanceProfiles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListInstanceProfiles',
      description: 'Returns information about all the instance profiles in an AWS account.',
      successDescription: 'Success',
    })
    .input(ListInstanceProfilesRequestSchema)
    .output(ListInstanceProfilesResultSchema),
  postXAmzTargetDeviceFarm20150623ListJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListJobs',
      description: 'Gets information about jobs for a given test run.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: "The run's Amazon Resource Name (ARN)." }),
        ),
      }),
    )
    .output(ListJobsResultSchema),
  postXAmzTargetDeviceFarm20150623ListNetworkProfiles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListNetworkProfiles',
      description: 'Returns the list of available network profiles.',
      successDescription: 'Success',
    })
    .input(ListNetworkProfilesRequestSchema)
    .output(ListNetworkProfilesResultSchema),
  postXAmzTargetDeviceFarm20150623ListOfferingPromotions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListOfferingPromotions',
      description:
        'Returns a list of offering promotions. Each offering promotion record contains the ID and description of the promotion. The API returns a <code>NotEligible</code> error if the caller is not permitted to invoke the operation. Contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a> if you must be able to invoke this operation.',
      successDescription: 'Success',
    })
    .input(ListOfferingPromotionsRequestSchema)
    .output(ListOfferingPromotionsResultSchema),
  postXAmzTargetDeviceFarm20150623ListOfferingTransactions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListOfferingTransactions',
      description:
        'Returns a list of all historical purchases, renewals, and system renewal transactions for an AWS account. The list is paginated and ordered by a descending timestamp (most recent transactions are first). The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
      successDescription: 'Success',
    })
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListOfferingTransactionsResultSchema),
  postXAmzTargetDeviceFarm20150623ListOfferings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListOfferings',
      description:
        'Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
      successDescription: 'Success',
    })
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListOfferingsResultSchema),
  postXAmzTargetDeviceFarm20150623ListProjects: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListProjects',
      description: 'Gets information about projects.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z
          .intersection(
            AmazonResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProjectsResultSchema),
  postXAmzTargetDeviceFarm20150623ListRemoteAccessSessions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListRemoteAccessSessions',
      description: 'Returns a list of all currently running remote access sessions.',
      successDescription: 'Success',
    })
    .input(ListRemoteAccessSessionsRequestSchema)
    .output(ListRemoteAccessSessionsResultSchema),
  postXAmzTargetDeviceFarm20150623ListRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListRuns',
      description: 'Gets information about runs, given an AWS Device Farm project ARN.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the project for which you want to list runs.',
            }),
        ),
      }),
    )
    .output(ListRunsResultSchema),
  postXAmzTargetDeviceFarm20150623ListSamples: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListSamples',
      description: 'Gets information about samples, given an AWS Device Farm job ARN.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z
            .any()
            .meta({
              description: 'The Amazon Resource Name (ARN) of the job used to list samples.',
            }),
        ),
      }),
    )
    .output(ListSamplesResultSchema),
  postXAmzTargetDeviceFarm20150623ListSuites: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListSuites',
      description: 'Gets information about test suites for a given job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: "The job's Amazon Resource Name (ARN)." }),
        ),
      }),
    )
    .output(ListSuitesResultSchema),
  postXAmzTargetDeviceFarm20150623ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListTagsForResource',
      description: 'List the tags for an AWS Device Farm resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetDeviceFarm20150623ListTestGridProjects: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridProjects',
      description: 'Gets a list of all Selenium testing projects in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResult: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListTestGridProjectsResultSchema),
  postXAmzTargetDeviceFarm20150623ListTestGridSessionActions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions',
      description: 'Returns a list of the actions taken in a <a>TestGridSession</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResult: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sessionArn: z.intersection(
          DeviceFarmArnSchema,
          z.any().meta({ description: 'The ARN of the session to retrieve.' }),
        ),
      }),
    )
    .output(ListTestGridSessionActionsResultSchema),
  postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifacts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionArtifacts',
      description: 'Retrieves a list of artifacts created during the session.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResult: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sessionArn: z.intersection(
          DeviceFarmArnSchema,
          z.any().meta({ description: 'The ARN of a <a>TestGridSession</a>. ' }),
        ),
        type: z
          .intersection(
            TestGridSessionArtifactCategorySchema,
            z.any().meta({ description: 'Limit results to a specified type of artifact.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTestGridSessionArtifactsResultSchema),
  postXAmzTargetDeviceFarm20150623ListTestGridSessions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessions',
      description: 'Retrieves a list of sessions for a <a>TestGridProject</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResult: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        projectArn: z.intersection(
          DeviceFarmArnSchema,
          z.any().meta({ description: 'ARN of a <a>TestGridProject</a>.' }),
        ),
        status: z
          .intersection(
            TestGridSessionStatusSchema,
            z.any().meta({ description: 'Return only sessions in this state.' }),
          )
          .exactOptional(),
        creationTimeAfter: z
          .intersection(
            DateTimeSchema,
            z.any().meta({ description: 'Return only sessions created after this time.' }),
          )
          .exactOptional(),
        creationTimeBefore: z
          .intersection(
            DateTimeSchema,
            z.any().meta({ description: 'Return only sessions created before this time.' }),
          )
          .exactOptional(),
        endTimeAfter: z
          .intersection(
            DateTimeSchema,
            z.any().meta({ description: 'Return only sessions that ended after this time.' }),
          )
          .exactOptional(),
        endTimeBefore: z
          .intersection(
            DateTimeSchema,
            z.any().meta({ description: 'Return only sessions that ended before this time.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTestGridSessionsResultSchema),
  postXAmzTargetDeviceFarm20150623ListTests: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListTests',
      description: 'Gets information about tests in a given test suite.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: "The test suite's Amazon Resource Name (ARN)." }),
        ),
      }),
    )
    .output(ListTestsResultSchema),
  postXAmzTargetDeviceFarm20150623ListUniqueProblems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListUniqueProblems',
      description:
        '<p>Gets information about unique problems, such as exceptions or crashes.</p> <p>Unique problems are defined as a single instance of an error across a run, job, or suite. For example, if a call in your application consistently raises an exception (<code>OutOfBoundsException in MyActivity.java:386</code>), <code>ListUniqueProblems</code> returns a single entry instead of many individual entries for that exception.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: "The unique problems' ARNs." }),
        ),
      }),
    )
    .output(ListUniqueProblemsResultSchema),
  postXAmzTargetDeviceFarm20150623ListUploads: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListUploads',
      description: 'Gets information about uploads, given an AWS Device Farm project ARN.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the project for which you want to list uploads.',
            }),
        ),
        type: z
          .intersection(
            UploadTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The type of upload.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p> APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListUploadsResultSchema),
  postXAmzTargetDeviceFarm20150623ListVPCEConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ListVPCEConfigurations',
      description:
        'Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account.',
      successDescription: 'Success',
    })
    .input(ListVPCEConfigurationsRequestSchema)
    .output(ListVPCEConfigurationsResultSchema),
  postXAmzTargetDeviceFarm20150623PurchaseOffering: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.PurchaseOffering',
      description:
        'Immediately purchases offerings for an AWS account. Offerings renew with the latest total purchased quantity for an offering, unless the renewal was overridden. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
      successDescription: 'Success',
    })
    .input(PurchaseOfferingRequestSchema)
    .output(PurchaseOfferingResultSchema),
  postXAmzTargetDeviceFarm20150623RenewOffering: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.RenewOffering',
      description:
        'Explicitly sets the quantity of devices to renew for an offering, starting from the <code>effectiveDate</code> of the next period. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
      successDescription: 'Success',
    })
    .input(RenewOfferingRequestSchema)
    .output(RenewOfferingResultSchema),
  postXAmzTargetDeviceFarm20150623ScheduleRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.ScheduleRun',
      description: 'Schedules a run.',
      successDescription: 'Success',
    })
    .input(ScheduleRunRequestSchema)
    .output(ScheduleRunResultSchema),
  postXAmzTargetDeviceFarm20150623StopJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.StopJob',
      description:
        'Initiates a stop request for the current job. AWS Device Farm immediately stops the job on the device where tests have not started. You are not billed for this device. On the device where tests have started, setup suite and teardown suite tests run to completion on the device. You are billed for setup, teardown, and any tests that were in progress or already completed.',
      successDescription: 'Success',
    })
    .input(StopJobRequestSchema)
    .output(StopJobResultSchema),
  postXAmzTargetDeviceFarm20150623StopRemoteAccessSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.StopRemoteAccessSession',
      description: 'Ends a specified remote access session.',
      successDescription: 'Success',
    })
    .input(StopRemoteAccessSessionRequestSchema)
    .output(StopRemoteAccessSessionResultSchema),
  postXAmzTargetDeviceFarm20150623StopRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.StopRun',
      description:
        'Initiates a stop request for the current test run. AWS Device Farm immediately stops the run on devices where tests have not started. You are not billed for these devices. On devices where tests have started executing, setup suite and teardown suite tests run to completion on those devices. You are billed for setup, teardown, and any tests that were in progress or already completed.',
      successDescription: 'Success',
    })
    .input(StopRunRequestSchema)
    .output(StopRunResultSchema),
  postXAmzTargetDeviceFarm20150623TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.TagResource',
      description:
        'Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetDeviceFarm20150623UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UntagResource',
      description: 'Deletes the specified tags from a resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetDeviceFarm20150623UpdateDeviceInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateDeviceInstance',
      description: 'Updates information about a private device instance.',
      successDescription: 'Success',
    })
    .input(UpdateDeviceInstanceRequestSchema)
    .output(UpdateDeviceInstanceResultSchema),
  postXAmzTargetDeviceFarm20150623UpdateDevicePool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateDevicePool',
      description:
        'Modifies the name, description, and rules in a device pool given the attributes and the pool ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at all).',
      successDescription: 'Success',
    })
    .input(UpdateDevicePoolRequestSchema)
    .output(UpdateDevicePoolResultSchema),
  postXAmzTargetDeviceFarm20150623UpdateInstanceProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateInstanceProfile',
      description: 'Updates information about an existing private device instance profile.',
      successDescription: 'Success',
    })
    .input(UpdateInstanceProfileRequestSchema)
    .output(UpdateInstanceProfileResultSchema),
  postXAmzTargetDeviceFarm20150623UpdateNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateNetworkProfile',
      description: 'Updates the network profile.',
      successDescription: 'Success',
    })
    .input(UpdateNetworkProfileRequestSchema)
    .output(UpdateNetworkProfileResultSchema),
  postXAmzTargetDeviceFarm20150623UpdateProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateProject',
      description: 'Modifies the specified project name, given the project ARN and a new name.',
      successDescription: 'Success',
    })
    .input(UpdateProjectRequestSchema)
    .output(UpdateProjectResultSchema),
  postXAmzTargetDeviceFarm20150623UpdateTestGridProject: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateTestGridProject',
      description: 'Change details of a project.',
      successDescription: 'Success',
    })
    .input(UpdateTestGridProjectRequestSchema)
    .output(UpdateTestGridProjectResultSchema),
  postXAmzTargetDeviceFarm20150623UpdateUpload: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateUpload',
      description: 'Updates an uploaded test spec.',
      successDescription: 'Success',
    })
    .input(UpdateUploadRequestSchema)
    .output(UpdateUploadResultSchema),
  postXAmzTargetDeviceFarm20150623UpdateVPCEConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateVPCEConfiguration',
      description:
        'Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration.',
      successDescription: 'Success',
    })
    .input(UpdateVPCEConfigurationRequestSchema)
    .output(UpdateVPCEConfigurationResultSchema),
}
