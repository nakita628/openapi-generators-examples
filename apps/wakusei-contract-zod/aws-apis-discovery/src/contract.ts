import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociateConfigurationItemsToApplicationRequestSchema,
  AssociateConfigurationItemsToApplicationResponseSchema,
  BatchDeleteImportDataRequestSchema,
  BatchDeleteImportDataResponseSchema,
  ContinuousExportIdsSchema,
  CreateApplicationRequestSchema,
  CreateApplicationResponseSchema,
  CreateTagsRequestSchema,
  CreateTagsResponseSchema,
  DeleteApplicationsRequestSchema,
  DeleteApplicationsResponseSchema,
  DeleteTagsRequestSchema,
  DeleteTagsResponseSchema,
  DescribeAgentsRequestSchema,
  DescribeAgentsResponseSchema,
  DescribeConfigurationsRequestSchema,
  DescribeConfigurationsResponseSchema,
  DescribeContinuousExportsResponseSchema,
  DescribeExportConfigurationsRequestSchema,
  DescribeExportConfigurationsResponseSchema,
  DescribeExportTasksRequestSchema,
  DescribeExportTasksResponseSchema,
  DescribeImportTasksFilterListSchema,
  DescribeImportTasksResponseSchema,
  DescribeTagsRequestSchema,
  DescribeTagsResponseSchema,
  DisassociateConfigurationItemsFromApplicationRequestSchema,
  DisassociateConfigurationItemsFromApplicationResponseSchema,
  ExportConfigurationsResponseSchema,
  GetDiscoverySummaryRequestSchema,
  GetDiscoverySummaryResponseSchema,
  ListConfigurationsRequestSchema,
  ListConfigurationsResponseSchema,
  ListServerNeighborsRequestSchema,
  ListServerNeighborsResponseSchema,
  StartContinuousExportRequestSchema,
  StartContinuousExportResponseSchema,
  StartDataCollectionByAgentIdsRequestSchema,
  StartDataCollectionByAgentIdsResponseSchema,
  StartExportTaskRequestSchema,
  StartExportTaskResponseSchema,
  StartImportTaskRequestSchema,
  StartImportTaskResponseSchema,
  StopContinuousExportRequestSchema,
  StopContinuousExportResponseSchema,
  StopDataCollectionByAgentIdsRequestSchema,
  StopDataCollectionByAgentIdsResponseSchema,
  UpdateApplicationRequestSchema,
  UpdateApplicationResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
      description: 'Associates one or more configuration items with an application.',
      successDescription: 'Success',
    })
    .input(AssociateConfigurationItemsToApplicationRequestSchema)
    .output(AssociateConfigurationItemsToApplicationResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
      description:
        "<p>Deletes one or more import tasks, each identified by their import ID. Each import task has a number of records that can identify servers or applications. </p> <p>Amazon Web Services Application Discovery Service has built-in matching logic that will identify when discovered servers match existing entries that you've previously discovered, the information for the already-existing discovered server is updated. When you delete an import task that contains records that were used to match, the information in those matched records that comes from the deleted records will also be deleted.</p>",
      successDescription: 'Success',
    })
    .input(BatchDeleteImportDataRequestSchema)
    .output(BatchDeleteImportDataResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101CreateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication',
      description: 'Creates an application with the given name and description.',
      successDescription: 'Success',
    })
    .input(CreateApplicationRequestSchema)
    .output(CreateApplicationResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101CreateTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags',
      description:
        '<p>Creates one or more tags for configuration items. Tags are metadata that help you categorize IT assets. This API accepts a list of multiple configuration items.</p> <important> <p>Do not store sensitive information (like personal data) in tags.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateTagsRequestSchema)
    .output(CreateTagsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DeleteApplications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
      description:
        'Deletes a list of applications and their associations with configuration items.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationsRequestSchema)
    .output(DeleteApplicationsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DeleteTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags',
      description:
        'Deletes the association between configuration items and one or more tags. This API accepts a list of multiple configuration items.',
      successDescription: 'Success',
    })
    .input(DeleteTagsRequestSchema)
    .output(DeleteTagsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DescribeAgents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents',
      description:
        'Lists agents or connectors as specified by ID or other filters. All agents/connectors associated with your user account can be listed if you call <code>DescribeAgents</code> as is without passing any parameters.',
      successDescription: 'Success',
    })
    .input(DescribeAgentsRequestSchema)
    .output(DescribeAgentsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
      description:
        '<p>Retrieves attributes for a list of configuration item IDs.</p> <note> <p>All of the supplied IDs must be for the same asset type from one of the following:</p> <ul> <li> <p>server</p> </li> <li> <p>application</p> </li> <li> <p>process</p> </li> <li> <p>connection</p> </li> </ul> <p>Output fields are specific to the asset type specified. For example, the output for a <i>server</i> configuration item includes a list of attributes about the server, such as host name, operating system, number of network cards, etc.</p> <p>For a complete list of outputs for each asset type, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#DescribeConfigurations">Using the DescribeConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeConfigurationsRequestSchema)
    .output(DescribeConfigurationsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
      description:
        'Lists exports as specified by ID. All continuous exports associated with your user account can be listed if you call <code>DescribeContinuousExports</code> as is without passing any parameters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        exportIds: z
          .intersection(
            ContinuousExportIdsSchema,
            z.any().meta({ description: 'The unique IDs assigned to the exports.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeContinuousExportsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
      description:
        ' <code>DescribeExportConfigurations</code> is deprecated. Use <a href="https://docs.aws.amazon.com/application-discovery/latest/APIReference/API_DescribeExportTasks.html">DescribeExportTasks</a>, instead.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DescribeExportConfigurationsRequestSchema)
    .output(DescribeExportConfigurationsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DescribeExportTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks',
      description:
        'Retrieve status of one or more export tasks. You can retrieve the status of up to 100 export tasks.',
      successDescription: 'Success',
    })
    .input(DescribeExportTasksRequestSchema)
    .output(DescribeExportTasksResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks',
      description:
        'Returns an array of import tasks for your account, including status information, times, IDs, the Amazon S3 Object URL for the import file, and more.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            DescribeImportTasksFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeImportTasksResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DescribeTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags',
      description:
        '<p>Retrieves a list of configuration items that have tags as specified by the key-value pairs, name and value, passed to the optional parameter <code>filters</code>.</p> <p>There are three valid tag filter names:</p> <ul> <li> <p>tagKey</p> </li> <li> <p>tagValue</p> </li> <li> <p>configurationId</p> </li> </ul> <p>Also, all configuration items associated with your user account that have tags can be listed if you call <code>DescribeTags</code> as is without passing any parameters.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTagsRequestSchema)
    .output(DescribeTagsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
      description: 'Disassociates one or more configuration items from an application.',
      successDescription: 'Success',
    })
    .input(DisassociateConfigurationItemsFromApplicationRequestSchema)
    .output(DisassociateConfigurationItemsFromApplicationResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101ExportConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations',
      description:
        '<p>Deprecated. Use <code>StartExportTask</code> instead.</p> <p>Exports all discovered configuration data to an Amazon S3 bucket or an application that enables you to view and evaluate the data. Data includes tags and tag associations, processes, connections, servers, and system performance. This API returns an export ID that you can query using the <i>DescribeExportConfigurations</i> API. The system imposes a limit of two configuration exports in six hours.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .output(ExportConfigurationsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary',
      description:
        '<p>Retrieves a short summary of discovered assets.</p> <p>This API operation takes no request parameters and is called as is at the command prompt as shown in the example.</p>',
      successDescription: 'Success',
    })
    .input(GetDiscoverySummaryRequestSchema)
    .output(GetDiscoverySummaryResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101ListConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations',
      description:
        'Retrieves a list of configuration items as specified by the value passed to the required parameter <code>configurationType</code>. Optional filtering may be applied to refine search results.',
      successDescription: 'Success',
    })
    .input(ListConfigurationsRequestSchema)
    .output(ListConfigurationsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101ListServerNeighbors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
      description:
        'Retrieves a list of servers that are one network hop away from a specified server.',
      successDescription: 'Success',
    })
    .input(ListServerNeighborsRequestSchema)
    .output(ListServerNeighborsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101StartContinuousExport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
      description: "Start the continuous flow of agent's discovered data into Amazon Athena.",
      successDescription: 'Success',
    })
    .input(StartContinuousExportRequestSchema)
    .output(StartContinuousExportResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIds: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
      description: 'Instructs the specified agents or connectors to start collecting data.',
      successDescription: 'Success',
    })
    .input(StartDataCollectionByAgentIdsRequestSchema)
    .output(StartDataCollectionByAgentIdsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101StartExportTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
      description:
        '<p> Begins the export of discovered data to an S3 bucket.</p> <p> If you specify <code>agentIds</code> in a filter, the task exports up to 72 hours of detailed data collected by the identified Application Discovery Agent, including network, process, and performance details. A time range for exported agent data may be set by using <code>startTime</code> and <code>endTime</code>. Export of detailed agent data is limited to five concurrently running exports. </p> <p> If you do not include an <code>agentIds</code> filter, summary data is exported that includes both Amazon Web Services Agentless Discovery Connector data and summary data from Amazon Web Services Discovery Agents. Export of summary data is limited to two exports per day. </p>',
      successDescription: 'Success',
    })
    .input(StartExportTaskRequestSchema)
    .output(StartExportTaskResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101StartImportTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask',
      description:
        '<p>Starts an import task, which allows you to import details of your on-premises environment directly into Amazon Web Services Migration Hub without having to use the Application Discovery Service (ADS) tools such as the Discovery Connector or Discovery Agent. This gives you the option to perform migration assessment and planning directly from your imported data, including the ability to group your devices as applications and track their migration status.</p> <p>To start an import request, do this:</p> <ol> <li> <p>Download the specially formatted comma separated value (CSV) import template, which you can find here: <a href="https://s3.us-west-2.amazonaws.com/templates-7cffcf56-bd96-4b1c-b45b-a5b42f282e46/import_template.csv">https://s3.us-west-2.amazonaws.com/templates-7cffcf56-bd96-4b1c-b45b-a5b42f282e46/import_template.csv</a>.</p> </li> <li> <p>Fill out the template with your server and application data.</p> </li> <li> <p>Upload your import file to an Amazon S3 bucket, and make a note of it\'s Object URL. Your import file must be in the CSV format.</p> </li> <li> <p>Use the console or the <code>StartImportTask</code> command with the Amazon Web Services CLI or one of the Amazon Web Services SDKs to import the records from your file.</p> </li> </ol> <p>For more information, including step-by-step procedures, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-import.html">Migration Hub Import</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p> <note> <p>There are limits to the number of import tasks you can create (and delete) in an Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/ads_service_limits.html">Amazon Web Services Application Discovery Service Limits</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(StartImportTaskRequestSchema)
    .output(StartImportTaskResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101StopContinuousExport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport',
      description: "Stop the continuous flow of agent's discovered data into Amazon Athena.",
      successDescription: 'Success',
    })
    .input(StopContinuousExportRequestSchema)
    .output(StopContinuousExportResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIds: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
      description: 'Instructs the specified agents or connectors to stop collecting data.',
      successDescription: 'Success',
    })
    .input(StopDataCollectionByAgentIdsRequestSchema)
    .output(StopDataCollectionByAgentIdsResponseSchema),
  postXAmzTargetAWSPoseidonServiceV20151101UpdateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication',
      description: 'Updates metadata about an application.',
      successDescription: 'Success',
    })
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResponseSchema),
}
