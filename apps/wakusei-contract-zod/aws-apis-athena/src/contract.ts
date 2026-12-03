import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  BatchGetNamedQueryInputSchema,
  BatchGetNamedQueryOutputSchema,
  BatchGetPreparedStatementInputSchema,
  BatchGetPreparedStatementOutputSchema,
  BatchGetQueryExecutionInputSchema,
  BatchGetQueryExecutionOutputSchema,
  CalculationExecutionStateSchema,
  CancelCapacityReservationInputSchema,
  CancelCapacityReservationOutputSchema,
  CatalogNameStringSchema,
  CreateCapacityReservationInputSchema,
  CreateCapacityReservationOutputSchema,
  CreateDataCatalogInputSchema,
  CreateDataCatalogOutputSchema,
  CreateNamedQueryInputSchema,
  CreateNamedQueryOutputSchema,
  CreateNotebookInputSchema,
  CreateNotebookOutputSchema,
  CreatePreparedStatementInputSchema,
  CreatePreparedStatementOutputSchema,
  CreatePresignedNotebookUrlRequestSchema,
  CreatePresignedNotebookUrlResponseSchema,
  CreateWorkGroupInputSchema,
  CreateWorkGroupOutputSchema,
  DeleteCapacityReservationInputSchema,
  DeleteCapacityReservationOutputSchema,
  DeleteDataCatalogInputSchema,
  DeleteDataCatalogOutputSchema,
  DeleteNamedQueryInputSchema,
  DeleteNamedQueryOutputSchema,
  DeleteNotebookInputSchema,
  DeleteNotebookOutputSchema,
  DeletePreparedStatementInputSchema,
  DeletePreparedStatementOutputSchema,
  DeleteWorkGroupInputSchema,
  DeleteWorkGroupOutputSchema,
  ExecutorStateSchema,
  ExportNotebookInputSchema,
  ExportNotebookOutputSchema,
  ExpressionStringSchema,
  GetCalculationExecutionCodeRequestSchema,
  GetCalculationExecutionCodeResponseSchema,
  GetCalculationExecutionRequestSchema,
  GetCalculationExecutionResponseSchema,
  GetCalculationExecutionStatusRequestSchema,
  GetCalculationExecutionStatusResponseSchema,
  GetCapacityAssignmentConfigurationInputSchema,
  GetCapacityAssignmentConfigurationOutputSchema,
  GetCapacityReservationInputSchema,
  GetCapacityReservationOutputSchema,
  GetDataCatalogInputSchema,
  GetDataCatalogOutputSchema,
  GetDatabaseInputSchema,
  GetDatabaseOutputSchema,
  GetNamedQueryInputSchema,
  GetNamedQueryOutputSchema,
  GetNotebookMetadataInputSchema,
  GetNotebookMetadataOutputSchema,
  GetPreparedStatementInputSchema,
  GetPreparedStatementOutputSchema,
  GetQueryExecutionInputSchema,
  GetQueryExecutionOutputSchema,
  GetQueryResultsOutputSchema,
  GetQueryRuntimeStatisticsInputSchema,
  GetQueryRuntimeStatisticsOutputSchema,
  GetSessionRequestSchema,
  GetSessionResponseSchema,
  GetSessionStatusRequestSchema,
  GetSessionStatusResponseSchema,
  GetTableMetadataInputSchema,
  GetTableMetadataOutputSchema,
  GetWorkGroupInputSchema,
  GetWorkGroupOutputSchema,
  ImportNotebookInputSchema,
  ImportNotebookOutputSchema,
  ListApplicationDPUSizesOutputSchema,
  ListCalculationExecutionsResponseSchema,
  ListCapacityReservationsOutputSchema,
  ListDataCatalogsOutputSchema,
  ListDatabasesOutputSchema,
  ListEngineVersionsOutputSchema,
  ListExecutorsResponseSchema,
  ListNamedQueriesOutputSchema,
  ListNotebookMetadataInputSchema,
  ListNotebookMetadataOutputSchema,
  ListNotebookSessionsRequestSchema,
  ListNotebookSessionsResponseSchema,
  ListPreparedStatementsOutputSchema,
  ListQueryExecutionsOutputSchema,
  ListSessionsResponseSchema,
  ListTableMetadataOutputSchema,
  ListTagsForResourceOutputSchema,
  ListWorkGroupsOutputSchema,
  NameStringSchema,
  PutCapacityAssignmentConfigurationInputSchema,
  PutCapacityAssignmentConfigurationOutputSchema,
  QueryExecutionIdSchema,
  SessionIdSchema,
  SessionStateSchema,
  StartCalculationExecutionRequestSchema,
  StartCalculationExecutionResponseSchema,
  StartQueryExecutionInputSchema,
  StartQueryExecutionOutputSchema,
  StartSessionRequestSchema,
  StartSessionResponseSchema,
  StopCalculationExecutionRequestSchema,
  StopCalculationExecutionResponseSchema,
  StopQueryExecutionInputSchema,
  StopQueryExecutionOutputSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  TerminateSessionRequestSchema,
  TerminateSessionResponseSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
  UpdateCapacityReservationInputSchema,
  UpdateCapacityReservationOutputSchema,
  UpdateDataCatalogInputSchema,
  UpdateDataCatalogOutputSchema,
  UpdateNamedQueryInputSchema,
  UpdateNamedQueryOutputSchema,
  UpdateNotebookInputSchema,
  UpdateNotebookMetadataInputSchema,
  UpdateNotebookMetadataOutputSchema,
  UpdateNotebookOutputSchema,
  UpdatePreparedStatementInputSchema,
  UpdatePreparedStatementOutputSchema,
  UpdateWorkGroupInputSchema,
  UpdateWorkGroupOutputSchema,
  WorkGroupNameSchema,
} from './components'

export const contract = {
  postXAmzTargetAmazonAthenaBatchGetNamedQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.BatchGetNamedQuery',
      description:
        'Returns the details of a single named query or a list of up to 50 queries, which you provide as an array of query ID strings. Requires you to have access to the workgroup in which the queries were saved. Use <a>ListNamedQueriesInput</a> to get the list of named query IDs in the specified workgroup. If information could not be retrieved for a submitted query ID, information about the query ID submitted is listed under <a>UnprocessedNamedQueryId</a>. Named queries differ from executed queries. Use <a>BatchGetQueryExecutionInput</a> to get details about each unique query execution, and <a>ListQueryExecutionsInput</a> to get a list of query execution IDs.',
      successDescription: 'Success',
    })
    .input(BatchGetNamedQueryInputSchema)
    .output(BatchGetNamedQueryOutputSchema),
  postXAmzTargetAmazonAthenaBatchGetPreparedStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement',
      description:
        'Returns the details of a single prepared statement or a list of up to 256 prepared statements for the array of prepared statement names that you provide. Requires you to have access to the workgroup to which the prepared statements belong. If a prepared statement cannot be retrieved for the name specified, the statement is listed in <code>UnprocessedPreparedStatementNames</code>.',
      successDescription: 'Success',
    })
    .input(BatchGetPreparedStatementInputSchema)
    .output(BatchGetPreparedStatementOutputSchema),
  postXAmzTargetAmazonAthenaBatchGetQueryExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.BatchGetQueryExecution',
      description:
        'Returns the details of a single query execution or a list of up to 50 query executions, which you provide as an array of query execution ID strings. Requires you to have access to the workgroup in which the queries ran. To get a list of query execution IDs, use <a>ListQueryExecutionsInput$WorkGroup</a>. Query executions differ from named (saved) queries. Use <a>BatchGetNamedQueryInput</a> to get details about named queries.',
      successDescription: 'Success',
    })
    .input(BatchGetQueryExecutionInputSchema)
    .output(BatchGetQueryExecutionOutputSchema),
  postXAmzTargetAmazonAthenaCancelCapacityReservation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.CancelCapacityReservation',
      description:
        'Cancels the capacity reservation with the specified name. Cancelled reservations remain in your account and will be deleted 45 days after cancellation. During the 45 days, you cannot re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and view it for historical reference. ',
      successDescription: 'Success',
    })
    .input(CancelCapacityReservationInputSchema)
    .output(CancelCapacityReservationOutputSchema),
  postXAmzTargetAmazonAthenaCreateCapacityReservation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.CreateCapacityReservation',
      description:
        'Creates a capacity reservation with the specified name and number of requested data processing units.',
      successDescription: 'Success',
    })
    .input(CreateCapacityReservationInputSchema)
    .output(CreateCapacityReservationOutputSchema),
  postXAmzTargetAmazonAthenaCreateDataCatalog: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.CreateDataCatalog',
      description:
        'Creates (registers) a data catalog with the specified name and properties. Catalogs created are visible to all users of the same Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(CreateDataCatalogInputSchema)
    .output(CreateDataCatalogOutputSchema),
  postXAmzTargetAmazonAthenaCreateNamedQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.CreateNamedQuery',
      description:
        '<p>Creates a named query in the specified workgroup. Requires that you have access to the workgroup.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateNamedQueryInputSchema)
    .output(CreateNamedQueryOutputSchema),
  postXAmzTargetAmazonAthenaCreateNotebook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.CreateNotebook',
      description:
        'Creates an empty <code>ipynb</code> file in the specified Apache Spark enabled workgroup. Throws an error if a file in the workgroup with the same name already exists.',
      successDescription: 'Success',
    })
    .input(CreateNotebookInputSchema)
    .output(CreateNotebookOutputSchema),
  postXAmzTargetAmazonAthenaCreatePreparedStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.CreatePreparedStatement',
      description: 'Creates a prepared statement for use with SQL queries in Athena.',
      successDescription: 'Success',
    })
    .input(CreatePreparedStatementInputSchema)
    .output(CreatePreparedStatementOutputSchema),
  postXAmzTargetAmazonAthenaCreatePresignedNotebookUrl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl',
      description:
        'Gets an authentication token and the URL at which the notebook can be accessed. During programmatic access, <code>CreatePresignedNotebookUrl</code> must be called every 10 minutes to refresh the authentication token. For information about granting programmatic access, see <a href="https://docs.aws.amazon.com/athena/latest/ug/setting-up.html#setting-up-grant-programmatic-access">Grant programmatic access</a>.',
      successDescription: 'Success',
    })
    .input(CreatePresignedNotebookUrlRequestSchema)
    .output(CreatePresignedNotebookUrlResponseSchema),
  postXAmzTargetAmazonAthenaCreateWorkGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.CreateWorkGroup',
      description:
        'Creates a workgroup with the specified name. A workgroup can be an Apache Spark enabled workgroup or an Athena SQL workgroup.',
      successDescription: 'Success',
    })
    .input(CreateWorkGroupInputSchema)
    .output(CreateWorkGroupOutputSchema),
  postXAmzTargetAmazonAthenaDeleteCapacityReservation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.DeleteCapacityReservation',
      description:
        'Deletes a cancelled capacity reservation. A reservation must be cancelled before it can be deleted. A deleted reservation is immediately removed from your account and can no longer be referenced, including by its ARN. A deleted reservation cannot be called by <code>GetCapacityReservation</code>, and deleted reservations do not appear in the output of <code>ListCapacityReservations</code>.',
      successDescription: 'Success',
    })
    .input(DeleteCapacityReservationInputSchema)
    .output(DeleteCapacityReservationOutputSchema),
  postXAmzTargetAmazonAthenaDeleteDataCatalog: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.DeleteDataCatalog',
      description: 'Deletes a data catalog.',
      successDescription: 'Success',
    })
    .input(DeleteDataCatalogInputSchema)
    .output(DeleteDataCatalogOutputSchema),
  postXAmzTargetAmazonAthenaDeleteNamedQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.DeleteNamedQuery',
      description:
        '<p>Deletes the named query if you have access to the workgroup in which the query was saved.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteNamedQueryInputSchema)
    .output(DeleteNamedQueryOutputSchema),
  postXAmzTargetAmazonAthenaDeleteNotebook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.DeleteNotebook',
      description: 'Deletes the specified notebook.',
      successDescription: 'Success',
    })
    .input(DeleteNotebookInputSchema)
    .output(DeleteNotebookOutputSchema),
  postXAmzTargetAmazonAthenaDeletePreparedStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.DeletePreparedStatement',
      description:
        'Deletes the prepared statement with the specified name from the specified workgroup.',
      successDescription: 'Success',
    })
    .input(DeletePreparedStatementInputSchema)
    .output(DeletePreparedStatementOutputSchema),
  postXAmzTargetAmazonAthenaDeleteWorkGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
      description:
        'Deletes the workgroup with the specified name. The primary workgroup cannot be deleted.',
      successDescription: 'Success',
    })
    .input(DeleteWorkGroupInputSchema)
    .output(DeleteWorkGroupOutputSchema),
  postXAmzTargetAmazonAthenaExportNotebook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ExportNotebook',
      description: 'Exports the specified notebook and its metadata.',
      successDescription: 'Success',
    })
    .input(ExportNotebookInputSchema)
    .output(ExportNotebookOutputSchema),
  postXAmzTargetAmazonAthenaGetCalculationExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetCalculationExecution',
      description: 'Describes a previously submitted calculation execution.',
      successDescription: 'Success',
    })
    .input(GetCalculationExecutionRequestSchema)
    .output(GetCalculationExecutionResponseSchema),
  postXAmzTargetAmazonAthenaGetCalculationExecutionCode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode',
      description: 'Retrieves the unencrypted code that was executed for the calculation.',
      successDescription: 'Success',
    })
    .input(GetCalculationExecutionCodeRequestSchema)
    .output(GetCalculationExecutionCodeResponseSchema),
  postXAmzTargetAmazonAthenaGetCalculationExecutionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
      description: 'Gets the status of a current calculation.',
      successDescription: 'Success',
    })
    .input(GetCalculationExecutionStatusRequestSchema)
    .output(GetCalculationExecutionStatusResponseSchema),
  postXAmzTargetAmazonAthenaGetCapacityAssignmentConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
      description:
        'Gets the capacity assignment configuration for a capacity reservation, if one exists.',
      successDescription: 'Success',
    })
    .input(GetCapacityAssignmentConfigurationInputSchema)
    .output(GetCapacityAssignmentConfigurationOutputSchema),
  postXAmzTargetAmazonAthenaGetCapacityReservation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetCapacityReservation',
      description: 'Returns information about the capacity reservation with the specified name.',
      successDescription: 'Success',
    })
    .input(GetCapacityReservationInputSchema)
    .output(GetCapacityReservationOutputSchema),
  postXAmzTargetAmazonAthenaGetDataCatalog: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetDataCatalog',
      description: 'Returns the specified data catalog.',
      successDescription: 'Success',
    })
    .input(GetDataCatalogInputSchema)
    .output(GetDataCatalogOutputSchema),
  postXAmzTargetAmazonAthenaGetDatabase: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetDatabase',
      description: 'Returns a database object for the specified database and data catalog.',
      successDescription: 'Success',
    })
    .input(GetDatabaseInputSchema)
    .output(GetDatabaseOutputSchema),
  postXAmzTargetAmazonAthenaGetNamedQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetNamedQuery',
      description:
        'Returns information about a single query. Requires that you have access to the workgroup in which the query was saved.',
      successDescription: 'Success',
    })
    .input(GetNamedQueryInputSchema)
    .output(GetNamedQueryOutputSchema),
  postXAmzTargetAmazonAthenaGetNotebookMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
      description: 'Retrieves notebook metadata for the specified notebook ID.',
      successDescription: 'Success',
    })
    .input(GetNotebookMetadataInputSchema)
    .output(GetNotebookMetadataOutputSchema),
  postXAmzTargetAmazonAthenaGetPreparedStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetPreparedStatement',
      description:
        'Retrieves the prepared statement with the specified name from the specified workgroup.',
      successDescription: 'Success',
    })
    .input(GetPreparedStatementInputSchema)
    .output(GetPreparedStatementOutputSchema),
  postXAmzTargetAmazonAthenaGetQueryExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetQueryExecution',
      description:
        'Returns information about a single execution of a query if you have access to the workgroup in which the query ran. Each time a query executes, information about the query execution is saved with a unique ID.',
      successDescription: 'Success',
    })
    .input(GetQueryExecutionInputSchema)
    .output(GetQueryExecutionOutputSchema),
  postXAmzTargetAmazonAthenaGetQueryResults: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetQueryResults',
      description:
        '<p>Streams the results of a single query execution specified by <code>QueryExecutionId</code> from the Athena query results location in Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a> in the <i>Amazon Athena User Guide</i>. This request does not execute the query but returns results. Use <a>StartQueryExecution</a> to run a query.</p> <p>To stream query results successfully, the IAM principal with permission to call <code>GetQueryResults</code> also must have permissions to the Amazon S3 <code>GetObject</code> action for the Athena query results location.</p> <important> <p>IAM principals with permission to the Amazon S3 <code>GetObject</code> action for the query results location are able to retrieve query results from Amazon S3 even if permission to the <code>GetQueryResults</code> action is denied. To restrict user or role access, ensure that Amazon S3 permissions to the Athena query location are denied.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QueryExecutionId: z.intersection(
          QueryExecutionIdSchema,
          z.any().meta({ description: 'The unique ID of the query execution.' }),
        ),
      }),
    )
    .output(GetQueryResultsOutputSchema),
  postXAmzTargetAmazonAthenaGetQueryRuntimeStatistics: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics',
      description:
        'Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Query execution runtime statistics are returned only when <a>QueryExecutionStatus$State</a> is in a SUCCEEDED or FAILED state. Stage-level input and output row count and data size statistics are not shown when a query has row-level filters defined in Lake Formation.',
      successDescription: 'Success',
    })
    .input(GetQueryRuntimeStatisticsInputSchema)
    .output(GetQueryRuntimeStatisticsOutputSchema),
  postXAmzTargetAmazonAthenaGetSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetSession',
      description:
        'Gets the full details of a previously created session, including the session status and configuration.',
      successDescription: 'Success',
    })
    .input(GetSessionRequestSchema)
    .output(GetSessionResponseSchema),
  postXAmzTargetAmazonAthenaGetSessionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetSessionStatus',
      description: 'Gets the current status of a session.',
      successDescription: 'Success',
    })
    .input(GetSessionStatusRequestSchema)
    .output(GetSessionStatusResponseSchema),
  postXAmzTargetAmazonAthenaGetTableMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetTableMetadata',
      description: 'Returns table metadata for the specified catalog, database, and table.',
      successDescription: 'Success',
    })
    .input(GetTableMetadataInputSchema)
    .output(GetTableMetadataOutputSchema),
  postXAmzTargetAmazonAthenaGetWorkGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.GetWorkGroup',
      description: 'Returns information about the workgroup with the specified name.',
      successDescription: 'Success',
    })
    .input(GetWorkGroupInputSchema)
    .output(GetWorkGroupOutputSchema),
  postXAmzTargetAmazonAthenaImportNotebook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ImportNotebook',
      description:
        'Imports a single <code>ipynb</code> file to a Spark enabled workgroup. The maximum file size that can be imported is 10 megabytes. If an <code>ipynb</code> file with the same name already exists in the workgroup, throws an error.',
      successDescription: 'Success',
    })
    .input(ImportNotebookInputSchema)
    .output(ImportNotebookOutputSchema),
  postXAmzTargetAmazonAthenaListApplicationDPUSizes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
      description:
        'Returns the supported DPU sizes for the supported application runtimes (for example, <code>Athena notebook version 1</code>). ',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListApplicationDPUSizesOutputSchema),
  postXAmzTargetAmazonAthenaListCalculationExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
      description:
        'Lists the calculations that have been submitted to a session in descending order. Newer calculations are listed first; older calculations are listed later.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SessionId: z.intersection(
          SessionIdSchema,
          z.any().meta({ description: 'The session ID.' }),
        ),
        StateFilter: z
          .intersection(
            CalculationExecutionStateSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter for a specific calculation execution state. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCalculationExecutionsResponseSchema),
  postXAmzTargetAmazonAthenaListCapacityReservations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
      description: 'Lists the capacity reservations for the current account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCapacityReservationsOutputSchema),
  postXAmzTargetAmazonAthenaListDataCatalogs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListDataCatalogs',
      description:
        '<p>Lists the data catalogs in the current Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDataCatalogsOutputSchema),
  postXAmzTargetAmazonAthenaListDatabases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListDatabases',
      description: 'Lists the databases in the specified data catalog.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogName: z.intersection(
          CatalogNameStringSchema,
          z
            .any()
            .meta({
              description: 'The name of the data catalog that contains the databases to return.',
            }),
        ),
      }),
    )
    .output(ListDatabasesOutputSchema),
  postXAmzTargetAmazonAthenaListEngineVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListEngineVersions',
      description:
        'Returns a list of engine versions that are available to choose from, including the Auto option.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListEngineVersionsOutputSchema),
  postXAmzTargetAmazonAthenaListExecutors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListExecutors',
      description:
        'Lists, in descending order, the executors that joined a session. Newer executors are listed first; older executors are listed later. The result can be optionally filtered by state.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SessionId: z.intersection(
          SessionIdSchema,
          z.any().meta({ description: 'The session ID.' }),
        ),
        ExecutorStateFilter: z
          .intersection(
            ExecutorStateSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter for a specific executor state. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListExecutorsResponseSchema),
  postXAmzTargetAmazonAthenaListNamedQueries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListNamedQueries',
      description:
        '<p>Provides a list of available query IDs only for queries saved in the specified workgroup. Requires that you have access to the specified workgroup. If a workgroup is not specified, lists the saved queries for the primary workgroup.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkGroup: z
          .intersection(
            WorkGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNamedQueriesOutputSchema),
  postXAmzTargetAmazonAthenaListNotebookMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListNotebookMetadata',
      description: 'Displays the notebook files for the specified workgroup in paginated format.',
      successDescription: 'Success',
    })
    .input(ListNotebookMetadataInputSchema)
    .output(ListNotebookMetadataOutputSchema),
  postXAmzTargetAmazonAthenaListNotebookSessions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListNotebookSessions',
      description:
        'Lists, in descending order, the sessions that have been created in a notebook that are in an active state like <code>CREATING</code>, <code>CREATED</code>, <code>IDLE</code> or <code>BUSY</code>. Newer sessions are listed first; older sessions are listed later.',
      successDescription: 'Success',
    })
    .input(ListNotebookSessionsRequestSchema)
    .output(ListNotebookSessionsResponseSchema),
  postXAmzTargetAmazonAthenaListPreparedStatements: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListPreparedStatements',
      description: 'Lists the prepared statements in the specified workgroup.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkGroup: z.intersection(
          WorkGroupNameSchema,
          z.any().meta({ description: 'The workgroup to list the prepared statements for.' }),
        ),
      }),
    )
    .output(ListPreparedStatementsOutputSchema),
  postXAmzTargetAmazonAthenaListQueryExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListQueryExecutions',
      description:
        '<p>Provides a list of available query execution IDs for the queries in the specified workgroup. If a workgroup is not specified, returns a list of query execution IDs for the primary workgroup. Requires you to have access to the workgroup in which the queries ran.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkGroup: z
          .intersection(
            WorkGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListQueryExecutionsOutputSchema),
  postXAmzTargetAmazonAthenaListSessions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListSessions',
      description:
        'Lists the sessions in a workgroup that are in an active state like <code>CREATING</code>, <code>CREATED</code>, <code>IDLE</code>, or <code>BUSY</code>. Newer sessions are listed first; older sessions are listed later.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkGroup: z.intersection(
          WorkGroupNameSchema,
          z.any().meta({ description: 'The workgroup to which the session belongs.' }),
        ),
        StateFilter: z
          .intersection(
            SessionStateSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter for a specific session state. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSessionsResponseSchema),
  postXAmzTargetAmazonAthenaListTableMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListTableMetadata',
      description: 'Lists the metadata for the tables in the specified data catalog database.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogName: z.intersection(
          CatalogNameStringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the data catalog for which table metadata should be returned.',
            }),
        ),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description: 'The name of the database for which table metadata should be returned.',
            }),
        ),
        Expression: z
          .intersection(
            ExpressionStringSchema,
            z
              .any()
              .meta({
                description:
                  'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTableMetadataOutputSchema),
  postXAmzTargetAmazonAthenaListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListTagsForResource',
      description: 'Lists the tags associated with an Athena resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceARN: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: 'Lists the tags for the resource with the specified ARN.' }),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetAmazonAthenaListWorkGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
      description: 'Lists available workgroups for the account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWorkGroupsOutputSchema),
  postXAmzTargetAmazonAthenaPutCapacityAssignmentConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
      description:
        'Puts a new capacity assignment configuration for a specified capacity reservation. If a capacity assignment configuration already exists for the capacity reservation, replaces the existing capacity assignment configuration.',
      successDescription: 'Success',
    })
    .input(PutCapacityAssignmentConfigurationInputSchema)
    .output(PutCapacityAssignmentConfigurationOutputSchema),
  postXAmzTargetAmazonAthenaStartCalculationExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.StartCalculationExecution',
      description:
        'Submits calculations for execution within a session. You can supply the code to run as an inline code block within the request.',
      successDescription: 'Success',
    })
    .input(StartCalculationExecutionRequestSchema)
    .output(StartCalculationExecutionResponseSchema),
  postXAmzTargetAmazonAthenaStartQueryExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.StartQueryExecution',
      description:
        'Runs the SQL query statements contained in the <code>Query</code>. Requires you to have access to the workgroup in which the query ran. Running queries against an external catalog requires <a>GetDataCatalog</a> permission to the catalog. For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.',
      successDescription: 'Success',
    })
    .input(StartQueryExecutionInputSchema)
    .output(StartQueryExecutionOutputSchema),
  postXAmzTargetAmazonAthenaStartSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.StartSession',
      description:
        'Creates a session for running calculations within a workgroup. The session is ready when it reaches an <code>IDLE</code> state.',
      successDescription: 'Success',
    })
    .input(StartSessionRequestSchema)
    .output(StartSessionResponseSchema),
  postXAmzTargetAmazonAthenaStopCalculationExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.StopCalculationExecution',
      description:
        '<p>Requests the cancellation of a calculation. A <code>StopCalculationExecution</code> call on a calculation that is already in a terminal state (for example, <code>STOPPED</code>, <code>FAILED</code>, or <code>COMPLETED</code>) succeeds but has no effect.</p> <note> <p>Cancelling a calculation is done on a best effort basis. If a calculation cannot be cancelled, you can be charged for its completion. If you are concerned about being charged for a calculation that cannot be cancelled, consider terminating the session in which the calculation is running.</p> </note>',
      successDescription: 'Success',
    })
    .input(StopCalculationExecutionRequestSchema)
    .output(StopCalculationExecutionResponseSchema),
  postXAmzTargetAmazonAthenaStopQueryExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.StopQueryExecution',
      description:
        '<p>Stops a query execution. Requires you to have access to the workgroup in which the query ran.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(StopQueryExecutionInputSchema)
    .output(StopQueryExecutionOutputSchema),
  postXAmzTargetAmazonAthenaTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.TagResource',
      description:
        'Adds one or more tags to an Athena resource. A tag is a label that you assign to a resource. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena workgroups, data catalogs, or capacity reservations by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging Best Practices</a>. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas.',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema),
  postXAmzTargetAmazonAthenaTerminateSession: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.TerminateSession',
      description:
        'Terminates an active session. A <code>TerminateSession</code> call on a session that is already inactive (for example, in a <code>FAILED</code>, <code>TERMINATED</code> or <code>TERMINATING</code> state) succeeds but has no effect. Calculations running in the session when <code>TerminateSession</code> is called are forcefully stopped, but may display as <code>FAILED</code> instead of <code>STOPPED</code>.',
      successDescription: 'Success',
    })
    .input(TerminateSessionRequestSchema)
    .output(TerminateSessionResponseSchema),
  postXAmzTargetAmazonAthenaUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.UntagResource',
      description: 'Removes one or more tags from an Athena resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema),
  postXAmzTargetAmazonAthenaUpdateCapacityReservation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
      description:
        'Updates the number of requested data processing units for the capacity reservation with the specified name.',
      successDescription: 'Success',
    })
    .input(UpdateCapacityReservationInputSchema)
    .output(UpdateCapacityReservationOutputSchema),
  postXAmzTargetAmazonAthenaUpdateDataCatalog: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.UpdateDataCatalog',
      description: 'Updates the data catalog that has the specified name.',
      successDescription: 'Success',
    })
    .input(UpdateDataCatalogInputSchema)
    .output(UpdateDataCatalogOutputSchema),
  postXAmzTargetAmazonAthenaUpdateNamedQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.UpdateNamedQuery',
      description:
        'Updates a <a>NamedQuery</a> object. The database or workgroup cannot be updated.',
      successDescription: 'Success',
    })
    .input(UpdateNamedQueryInputSchema)
    .output(UpdateNamedQueryOutputSchema),
  postXAmzTargetAmazonAthenaUpdateNotebook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.UpdateNotebook',
      description: 'Updates the contents of a Spark notebook.',
      successDescription: 'Success',
    })
    .input(UpdateNotebookInputSchema)
    .output(UpdateNotebookOutputSchema),
  postXAmzTargetAmazonAthenaUpdateNotebookMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata',
      description: 'Updates the metadata for a notebook.',
      successDescription: 'Success',
    })
    .input(UpdateNotebookMetadataInputSchema)
    .output(UpdateNotebookMetadataOutputSchema),
  postXAmzTargetAmazonAthenaUpdatePreparedStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
      description: 'Updates a prepared statement.',
      successDescription: 'Success',
    })
    .input(UpdatePreparedStatementInputSchema)
    .output(UpdatePreparedStatementOutputSchema),
  postXAmzTargetAmazonAthenaUpdateWorkGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonAthena.UpdateWorkGroup',
      description:
        "Updates the workgroup with the specified name. The workgroup's name cannot be changed. Only <code>ConfigurationUpdates</code> can be specified.",
      successDescription: 'Success',
    })
    .input(UpdateWorkGroupInputSchema)
    .output(UpdateWorkGroupOutputSchema),
}
