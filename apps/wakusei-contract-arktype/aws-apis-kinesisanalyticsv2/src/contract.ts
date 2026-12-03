import { oc } from '@orpc/contract'
import {
  AddApplicationCloudWatchLoggingOptionRequestSchema,
  AddApplicationCloudWatchLoggingOptionResponseSchema,
  AddApplicationInputProcessingConfigurationRequestSchema,
  AddApplicationInputProcessingConfigurationResponseSchema,
  AddApplicationInputRequestSchema,
  AddApplicationInputResponseSchema,
  AddApplicationOutputRequestSchema,
  AddApplicationOutputResponseSchema,
  AddApplicationReferenceDataSourceRequestSchema,
  AddApplicationReferenceDataSourceResponseSchema,
  AddApplicationVpcConfigurationRequestSchema,
  AddApplicationVpcConfigurationResponseSchema,
  CreateApplicationPresignedUrlRequestSchema,
  CreateApplicationPresignedUrlResponseSchema,
  CreateApplicationRequestSchema,
  CreateApplicationResponseSchema,
  CreateApplicationSnapshotRequestSchema,
  CreateApplicationSnapshotResponseSchema,
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
  DeleteApplicationInputProcessingConfigurationRequestSchema,
  DeleteApplicationInputProcessingConfigurationResponseSchema,
  DeleteApplicationOutputRequestSchema,
  DeleteApplicationOutputResponseSchema,
  DeleteApplicationReferenceDataSourceRequestSchema,
  DeleteApplicationReferenceDataSourceResponseSchema,
  DeleteApplicationRequestSchema,
  DeleteApplicationResponseSchema,
  DeleteApplicationSnapshotRequestSchema,
  DeleteApplicationSnapshotResponseSchema,
  DeleteApplicationVpcConfigurationRequestSchema,
  DeleteApplicationVpcConfigurationResponseSchema,
  DescribeApplicationRequestSchema,
  DescribeApplicationResponseSchema,
  DescribeApplicationSnapshotRequestSchema,
  DescribeApplicationSnapshotResponseSchema,
  DescribeApplicationVersionRequestSchema,
  DescribeApplicationVersionResponseSchema,
  DiscoverInputSchemaRequestSchema,
  DiscoverInputSchemaResponseSchema,
  ListApplicationSnapshotsRequestSchema,
  ListApplicationSnapshotsResponseSchema,
  ListApplicationVersionsRequestSchema,
  ListApplicationVersionsResponseSchema,
  ListApplicationsRequestSchema,
  ListApplicationsResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  RollbackApplicationRequestSchema,
  RollbackApplicationResponseSchema,
  StartApplicationRequestSchema,
  StartApplicationResponseSchema,
  StopApplicationRequestSchema,
  StopApplicationResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateApplicationMaintenanceConfigurationRequestSchema,
  UpdateApplicationMaintenanceConfigurationResponseSchema,
  UpdateApplicationRequestSchema,
  UpdateApplicationResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOption: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption',
      description:
        'Adds an Amazon CloudWatch log stream to monitor application configuration errors.',
      successDescription: 'Success',
    })
    .input(AddApplicationCloudWatchLoggingOptionRequestSchema)
    .output(AddApplicationCloudWatchLoggingOptionResponseSchema),
  postXAmzTargetKinesisAnalytics20180523AddApplicationInput: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput',
      description:
        '<p> Adds a streaming source to your SQL-based Kinesis Data Analytics application. </p> <p>You can add a streaming source when you create an application, or you can use this operation to add a streaming source after you create an application. For more information, see <a>CreateApplication</a>.</p> <p>Any configuration update, including adding a streaming source using this operation, results in a new version of the application. You can use the <a>DescribeApplication</a> operation to find the current application version. </p>',
      successDescription: 'Success',
    })
    .input(AddApplicationInputRequestSchema)
    .output(AddApplicationInputResponseSchema),
  postXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration',
      description:
        'Adds an <a>InputProcessingConfiguration</a> to a SQL-based Kinesis Data Analytics application. An input processor pre-processes records on the input stream before the application\'s SQL code executes. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
      successDescription: 'Success',
    })
    .input(AddApplicationInputProcessingConfigurationRequestSchema)
    .output(AddApplicationInputProcessingConfigurationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523AddApplicationOutput: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput',
      description:
        '<p>Adds an external destination to your SQL-based Kinesis Data Analytics application.</p> <p>If you want Kinesis Data Analytics to deliver data from an in-application stream within your application to an external destination (such as an Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), you add the relevant configuration to your application using this operation. You can configure one or more outputs for your application. Each output configuration maps an in-application stream and an external destination.</p> <p> You can use one of the output configurations to deliver data from your in-application error stream to an external destination so that you can analyze the errors. </p> <p> Any configuration update, including adding a streaming source using this operation, results in a new version of the application. You can use the <a>DescribeApplication</a> operation to find the current application version.</p>',
      successDescription: 'Success',
    })
    .input(AddApplicationOutputRequestSchema)
    .output(AddApplicationOutputResponseSchema),
  postXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource',
      description:
        '<p>Adds a reference data source to an existing SQL-based Kinesis Data Analytics application.</p> <p>Kinesis Data Analytics reads reference data (that is, an Amazon S3 object) and creates an in-application table within your application. In the request, you provide the source (S3 bucket name and object key name), name of the in-application table to create, and the necessary mapping information that describes how data in an Amazon S3 object maps to columns in the resulting in-application table.</p>',
      successDescription: 'Success',
    })
    .input(AddApplicationReferenceDataSourceRequestSchema)
    .output(AddApplicationReferenceDataSourceResponseSchema),
  postXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration',
      description:
        '<p>Adds a Virtual Private Cloud (VPC) configuration to the application. Applications can use VPCs to store and access resources securely.</p> <p>Note the following about VPC configurations for Kinesis Data Analytics applications:</p> <ul> <li> <p>VPC configurations are not supported for SQL applications.</p> </li> <li> <p>When a VPC is added to a Kinesis Data Analytics application, the application can no longer be accessed from the Internet directly. To enable Internet access to the application, add an Internet gateway to your VPC.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(AddApplicationVpcConfigurationRequestSchema)
    .output(AddApplicationVpcConfigurationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523CreateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication',
      description:
        'Creates a Kinesis Data Analytics application. For information about creating a Kinesis Data Analytics application, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/getting-started.html">Creating an Application</a>.',
      successDescription: 'Success',
    })
    .input(CreateApplicationRequestSchema)
    .output(CreateApplicationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl',
      description:
        "<p>Creates and returns a URL that you can use to connect to an application's extension.</p> <p>The IAM role or user used to call this API defines the permissions to access the extension. After the presigned URL is created, no additional permission is required to access this URL. IAM authorization policies for this API are also enforced for every HTTP request that attempts to connect to the extension. </p> <p>You control the amount of time that the URL will be valid using the <code>SessionExpirationDurationInSeconds</code> parameter. If you do not provide this parameter, the returned URL is valid for twelve hours.</p> <note> <p>The URL that you get from a call to CreateApplicationPresignedUrl must be used within 3 minutes to be valid. If you first try to use the URL after the 3-minute limit expires, the service returns an HTTP 403 Forbidden error.</p> </note>",
      successDescription: 'Success',
    })
    .input(CreateApplicationPresignedUrlRequestSchema)
    .output(CreateApplicationPresignedUrlResponseSchema),
  postXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot',
      description: "Creates a snapshot of the application's state data.",
      successDescription: 'Success',
    })
    .input(CreateApplicationSnapshotRequestSchema)
    .output(CreateApplicationSnapshotResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DeleteApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication',
      description:
        'Deletes the specified application. Kinesis Data Analytics halts application execution and deletes the application.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationRequestSchema)
    .output(DeleteApplicationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOption: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
      description:
        'Deletes an Amazon CloudWatch log stream from an Kinesis Data Analytics application. ',
      successDescription: 'Success',
    })
    .input(DeleteApplicationCloudWatchLoggingOptionRequestSchema)
    .output(DeleteApplicationCloudWatchLoggingOptionResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration',
      description: 'Deletes an <a>InputProcessingConfiguration</a> from an input.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationInputProcessingConfigurationRequestSchema)
    .output(DeleteApplicationInputProcessingConfigurationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationOutput: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput',
      description:
        "Deletes the output destination configuration from your SQL-based Kinesis Data Analytics application's configuration. Kinesis Data Analytics will no longer write data from the corresponding in-application stream to the external output destination.",
      successDescription: 'Success',
    })
    .input(DeleteApplicationOutputRequestSchema)
    .output(DeleteApplicationOutputResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource',
      description:
        "<p>Deletes a reference data source configuration from the specified SQL-based Kinesis Data Analytics application's configuration.</p> <p>If the application is running, Kinesis Data Analytics immediately removes the in-application table that you created using the <a>AddApplicationReferenceDataSource</a> operation. </p>",
      successDescription: 'Success',
    })
    .input(DeleteApplicationReferenceDataSourceRequestSchema)
    .output(DeleteApplicationReferenceDataSourceResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot',
      description: 'Deletes a snapshot of application state.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationSnapshotRequestSchema)
    .output(DeleteApplicationSnapshotResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration',
      description: 'Removes a VPC configuration from a Kinesis Data Analytics application.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationVpcConfigurationRequestSchema)
    .output(DeleteApplicationVpcConfigurationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DescribeApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication',
      description:
        '<p>Returns information about a specific Kinesis Data Analytics application.</p> <p>If you want to retrieve a list of all applications in your account, use the <a>ListApplications</a> operation.</p>',
      successDescription: 'Success',
    })
    .input(DescribeApplicationRequestSchema)
    .output(DescribeApplicationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot',
      description: 'Returns information about a snapshot of application state data.',
      successDescription: 'Success',
    })
    .input(DescribeApplicationSnapshotRequestSchema)
    .output(DescribeApplicationSnapshotResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationVersion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion',
      description:
        '<p>Provides a detailed description of a specified version of the application. To see a list of all the versions of an application, invoke the <a>ListApplicationVersions</a> operation.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeApplicationVersionRequestSchema)
    .output(DescribeApplicationVersionResponseSchema),
  postXAmzTargetKinesisAnalytics20180523DiscoverInputSchema: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema',
      description:
        '<p>Infers a schema for a SQL-based Kinesis Data Analytics application by evaluating sample records on the specified streaming source (Kinesis data stream or Kinesis Data Firehose delivery stream) or Amazon S3 object. In the response, the operation returns the inferred schema and also the sample records that the operation used to infer the schema.</p> <p> You can use the inferred schema when configuring a streaming source for your application. When you create an application using the Kinesis Data Analytics console, the console uses this operation to infer a schema and show it in the console user interface. </p>',
      successDescription: 'Success',
    })
    .input(DiscoverInputSchemaRequestSchema)
    .output(DiscoverInputSchemaResponseSchema),
  postXAmzTargetKinesisAnalytics20180523ListApplicationSnapshots: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots',
      description: 'Lists information about the current application snapshots.',
      successDescription: 'Success',
    })
    .input(ListApplicationSnapshotsRequestSchema)
    .output(ListApplicationSnapshotsResponseSchema),
  postXAmzTargetKinesisAnalytics20180523ListApplicationVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions',
      description:
        '<p>Lists all the versions for the specified application, including versions that were rolled back. The response also includes a summary of the configuration associated with each version.</p> <p>To get the complete description of a specific application version, invoke the <a>DescribeApplicationVersion</a> operation.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>',
      successDescription: 'Success',
    })
    .input(ListApplicationVersionsRequestSchema)
    .output(ListApplicationVersionsResponseSchema),
  postXAmzTargetKinesisAnalytics20180523ListApplications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplications',
      description:
        '<p>Returns a list of Kinesis Data Analytics applications in your account. For each application, the response includes the application name, Amazon Resource Name (ARN), and status. </p> <p>If you want detailed information about a specific application, use <a>DescribeApplication</a>.</p>',
      successDescription: 'Success',
    })
    .input(ListApplicationsRequestSchema)
    .output(ListApplicationsResponseSchema),
  postXAmzTargetKinesisAnalytics20180523ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource',
      description:
        'Retrieves the list of key-value tags assigned to the application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetKinesisAnalytics20180523RollbackApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication',
      description:
        '<p>Reverts the application to the previous running version. You can roll back an application if you suspect it is stuck in a transient status. </p> <p>You can roll back an application only if it is in the <code>UPDATING</code> or <code>AUTOSCALING</code> status.</p> <p>When you rollback an application, it loads state data from the last successful snapshot. If the application has no snapshots, Kinesis Data Analytics rejects the rollback request.</p> <p>This action is not supported for Kinesis Data Analytics for SQL applications.</p>',
      successDescription: 'Success',
    })
    .input(RollbackApplicationRequestSchema)
    .output(RollbackApplicationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523StartApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.StartApplication',
      description:
        'Starts the specified Kinesis Data Analytics application. After creating an application, you must exclusively call this operation to start your application.',
      successDescription: 'Success',
    })
    .input(StartApplicationRequestSchema)
    .output(StartApplicationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523StopApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.StopApplication',
      description:
        '<p>Stops the application from processing data. You can stop an application only if it is in the running status, unless you set the <code>Force</code> parameter to <code>true</code>.</p> <p>You can use the <a>DescribeApplication</a> operation to find the application status. </p> <p>Kinesis Data Analytics takes a snapshot when the application is stopped, unless <code>Force</code> is set to <code>true</code>.</p>',
      successDescription: 'Success',
    })
    .input(StopApplicationRequestSchema)
    .output(StopApplicationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.TagResource',
      description:
        'Adds one or more key-value tags to a Kinesis Data Analytics application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetKinesisAnalytics20180523UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.UntagResource',
      description:
        'Removes one or more tags from a Kinesis Data Analytics application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetKinesisAnalytics20180523UpdateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication',
      description:
        "<p>Updates an existing Kinesis Data Analytics application. Using this operation, you can update application code, input configuration, and output configuration. </p> <p>Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update your application. </p> <note> <p>You cannot update the <code>RuntimeEnvironment</code> of an existing application. If you need to update an application's <code>RuntimeEnvironment</code>, you must delete the application and create it again.</p> </note>",
      successDescription: 'Success',
    })
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResponseSchema),
  postXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration',
      description:
        '<p>Updates the maintenance configuration of the Kinesis Data Analytics application. </p> <p>You can invoke this operation on an application that is in one of the two following states: <code>READY</code> or <code>RUNNING</code>. If you invoke it when the application is in a state other than these two states, it throws a <code>ResourceInUseException</code>. The service makes use of the updated configuration the next time it schedules maintenance for the application. If you invoke this operation after the service schedules maintenance, the service will apply the configuration update the next time it schedules maintenance for the application. This means that you might not see the maintenance configuration update applied to the maintenance process that follows a successful invocation of this operation, but to the following maintenance process instead.</p> <p>To see the current maintenance configuration of your application, invoke the <a>DescribeApplication</a> operation.</p> <p>For information about application maintenance, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/maintenance.html">Kinesis Data Analytics for Apache Flink Maintenance</a>.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateApplicationMaintenanceConfigurationRequestSchema)
    .output(UpdateApplicationMaintenanceConfigurationResponseSchema),
}
