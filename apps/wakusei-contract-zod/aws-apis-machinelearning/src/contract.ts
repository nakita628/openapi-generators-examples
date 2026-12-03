import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddTagsInputSchema,
  AddTagsOutputSchema,
  BatchPredictionFilterVariableSchema,
  ComparatorValueSchema,
  CreateBatchPredictionInputSchema,
  CreateBatchPredictionOutputSchema,
  CreateDataSourceFromRDSInputSchema,
  CreateDataSourceFromRDSOutputSchema,
  CreateDataSourceFromRedshiftInputSchema,
  CreateDataSourceFromRedshiftOutputSchema,
  CreateDataSourceFromS3InputSchema,
  CreateDataSourceFromS3OutputSchema,
  CreateEvaluationInputSchema,
  CreateEvaluationOutputSchema,
  CreateMLModelInputSchema,
  CreateMLModelOutputSchema,
  CreateRealtimeEndpointInputSchema,
  CreateRealtimeEndpointOutputSchema,
  DataSourceFilterVariableSchema,
  DeleteBatchPredictionInputSchema,
  DeleteBatchPredictionOutputSchema,
  DeleteDataSourceInputSchema,
  DeleteDataSourceOutputSchema,
  DeleteEvaluationInputSchema,
  DeleteEvaluationOutputSchema,
  DeleteMLModelInputSchema,
  DeleteMLModelOutputSchema,
  DeleteRealtimeEndpointInputSchema,
  DeleteRealtimeEndpointOutputSchema,
  DeleteTagsInputSchema,
  DeleteTagsOutputSchema,
  DescribeBatchPredictionsOutputSchema,
  DescribeDataSourcesOutputSchema,
  DescribeEvaluationsOutputSchema,
  DescribeMLModelsOutputSchema,
  DescribeTagsInputSchema,
  DescribeTagsOutputSchema,
  EvaluationFilterVariableSchema,
  GetBatchPredictionInputSchema,
  GetBatchPredictionOutputSchema,
  GetDataSourceInputSchema,
  GetDataSourceOutputSchema,
  GetEvaluationInputSchema,
  GetEvaluationOutputSchema,
  GetMLModelInputSchema,
  GetMLModelOutputSchema,
  MLModelFilterVariableSchema,
  PredictInputSchema,
  PredictOutputSchema,
  SortOrderSchema,
  UpdateBatchPredictionInputSchema,
  UpdateBatchPredictionOutputSchema,
  UpdateDataSourceInputSchema,
  UpdateDataSourceOutputSchema,
  UpdateEvaluationInputSchema,
  UpdateEvaluationOutputSchema,
  UpdateMLModelInputSchema,
  UpdateMLModelOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetAmazonML20141212AddTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.AddTags',
      description:
        "Adds one or more tags to an object, up to a limit of 10. Each tag consists of a key and an optional value. If you add a tag using a key that is already associated with the ML object, <code>AddTags</code> updates the tag's value.",
      successDescription: 'Success',
    })
    .input(AddTagsInputSchema)
    .output(AddTagsOutputSchema),
  postXAmzTargetAmazonML20141212CreateBatchPrediction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction',
      description:
        '<p>Generates predictions for a group of observations. The observations to process exist in one or more data files referenced by a <code>DataSource</code>. This operation creates a new <code>BatchPrediction</code>, and uses an <code>MLModel</code> and the data files referenced by the <code>DataSource</code> as information sources. </p> <p> <code>CreateBatchPrediction</code> is an asynchronous operation. In response to <code>CreateBatchPrediction</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the <code>BatchPrediction</code> status to <code>PENDING</code>. After the <code>BatchPrediction</code> completes, Amazon ML sets the status to <code>COMPLETED</code>. </p> <p>You can poll for status updates by using the <a>GetBatchPrediction</a> operation and checking the <code>Status</code> parameter of the result. After the <code>COMPLETED</code> status appears, the results are available in the location specified by the <code>OutputUri</code> parameter.</p>',
      successDescription: 'Success',
    })
    .input(CreateBatchPredictionInputSchema)
    .output(CreateBatchPredictionOutputSchema),
  postXAmzTargetAmazonML20141212CreateDataSourceFromRDS: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS',
      description:
        '<p>Creates a <code>DataSource</code> object from an <a href="http://aws.amazon.com/rds/"> Amazon Relational Database Service</a> (Amazon RDS). A <code>DataSource</code> references data that can be used to perform <code>CreateMLModel</code>, <code>CreateEvaluation</code>, or <code>CreateBatchPrediction</code> operations.</p> <p> <code>CreateDataSourceFromRDS</code> is an asynchronous operation. In response to <code>CreateDataSourceFromRDS</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the <code>DataSource</code> status to <code>PENDING</code>. After the <code>DataSource</code> is created and ready for use, Amazon ML sets the <code>Status</code> parameter to <code>COMPLETED</code>. <code>DataSource</code> in the <code>COMPLETED</code> or <code>PENDING</code> state can be used only to perform <code>&gt;CreateMLModel</code>&gt;, <code>CreateEvaluation</code>, or <code>CreateBatchPrediction</code> operations. </p> <p> If Amazon ML cannot accept the input source, it sets the <code>Status</code> parameter to <code>FAILED</code> and includes an error message in the <code>Message</code> attribute of the <code>GetDataSource</code> operation response. </p>',
      successDescription: 'Success',
    })
    .input(CreateDataSourceFromRDSInputSchema)
    .output(CreateDataSourceFromRDSOutputSchema),
  postXAmzTargetAmazonML20141212CreateDataSourceFromRedshift: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift',
      description:
        "<p>Creates a <code>DataSource</code> from a database hosted on an Amazon Redshift cluster. A <code>DataSource</code> references data that can be used to perform either <code>CreateMLModel</code>, <code>CreateEvaluation</code>, or <code>CreateBatchPrediction</code> operations.</p> <p> <code>CreateDataSourceFromRedshift</code> is an asynchronous operation. In response to <code>CreateDataSourceFromRedshift</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the <code>DataSource</code> status to <code>PENDING</code>. After the <code>DataSource</code> is created and ready for use, Amazon ML sets the <code>Status</code> parameter to <code>COMPLETED</code>. <code>DataSource</code> in <code>COMPLETED</code> or <code>PENDING</code> states can be used to perform only <code>CreateMLModel</code>, <code>CreateEvaluation</code>, or <code>CreateBatchPrediction</code> operations. </p> <p> If Amazon ML can't accept the input source, it sets the <code>Status</code> parameter to <code>FAILED</code> and includes an error message in the <code>Message</code> attribute of the <code>GetDataSource</code> operation response. </p> <p>The observations should be contained in the database hosted on an Amazon Redshift cluster and should be specified by a <code>SelectSqlQuery</code> query. Amazon ML executes an <code>Unload</code> command in Amazon Redshift to transfer the result set of the <code>SelectSqlQuery</code> query to <code>S3StagingLocation</code>.</p> <p>After the <code>DataSource</code> has been created, it's ready for use in evaluations and batch predictions. If you plan to use the <code>DataSource</code> to train an <code>MLModel</code>, the <code>DataSource</code> also requires a recipe. A recipe describes how each input variable will be used in training an <code>MLModel</code>. Will the variable be included or excluded from training? Will the variable be manipulated; for example, will it be combined with another variable or will it be split apart into word combinations? The recipe provides answers to these questions.</p> <p>You can't change an existing datasource, but you can copy and modify the settings from an existing Amazon Redshift datasource to create a new datasource. To do so, call <code>GetDataSource</code> for an existing datasource and copy the values to a <code>CreateDataSource</code> call. Change the settings that you want to change and make sure that all required fields have the appropriate values.</p>",
      successDescription: 'Success',
    })
    .input(CreateDataSourceFromRedshiftInputSchema)
    .output(CreateDataSourceFromRedshiftOutputSchema),
  postXAmzTargetAmazonML20141212CreateDataSourceFromS3: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3',
      description:
        "<p>Creates a <code>DataSource</code> object. A <code>DataSource</code> references data that can be used to perform <code>CreateMLModel</code>, <code>CreateEvaluation</code>, or <code>CreateBatchPrediction</code> operations.</p> <p> <code>CreateDataSourceFromS3</code> is an asynchronous operation. In response to <code>CreateDataSourceFromS3</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the <code>DataSource</code> status to <code>PENDING</code>. After the <code>DataSource</code> has been created and is ready for use, Amazon ML sets the <code>Status</code> parameter to <code>COMPLETED</code>. <code>DataSource</code> in the <code>COMPLETED</code> or <code>PENDING</code> state can be used to perform only <code>CreateMLModel</code>, <code>CreateEvaluation</code> or <code>CreateBatchPrediction</code> operations. </p> <p> If Amazon ML can't accept the input source, it sets the <code>Status</code> parameter to <code>FAILED</code> and includes an error message in the <code>Message</code> attribute of the <code>GetDataSource</code> operation response. </p> <p>The observation data used in a <code>DataSource</code> should be ready to use; that is, it should have a consistent structure, and missing data values should be kept to a minimum. The observation data must reside in one or more .csv files in an Amazon Simple Storage Service (Amazon S3) location, along with a schema that describes the data items by name and type. The same schema must be used for all of the data files referenced by the <code>DataSource</code>. </p> <p>After the <code>DataSource</code> has been created, it's ready to use in evaluations and batch predictions. If you plan to use the <code>DataSource</code> to train an <code>MLModel</code>, the <code>DataSource</code> also needs a recipe. A recipe describes how each input variable will be used in training an <code>MLModel</code>. Will the variable be included or excluded from training? Will the variable be manipulated; for example, will it be combined with another variable or will it be split apart into word combinations? The recipe provides answers to these questions.</p>",
      successDescription: 'Success',
    })
    .input(CreateDataSourceFromS3InputSchema)
    .output(CreateDataSourceFromS3OutputSchema),
  postXAmzTargetAmazonML20141212CreateEvaluation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.CreateEvaluation',
      description:
        '<p>Creates a new <code>Evaluation</code> of an <code>MLModel</code>. An <code>MLModel</code> is evaluated on a set of observations associated to a <code>DataSource</code>. Like a <code>DataSource</code> for an <code>MLModel</code>, the <code>DataSource</code> for an <code>Evaluation</code> contains values for the <code>Target Variable</code>. The <code>Evaluation</code> compares the predicted result for each observation to the actual outcome and provides a summary so that you know how effective the <code>MLModel</code> functions on the test data. Evaluation generates a relevant performance metric, such as BinaryAUC, RegressionRMSE or MulticlassAvgFScore based on the corresponding <code>MLModelType</code>: <code>BINARY</code>, <code>REGRESSION</code> or <code>MULTICLASS</code>. </p> <p> <code>CreateEvaluation</code> is an asynchronous operation. In response to <code>CreateEvaluation</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the evaluation status to <code>PENDING</code>. After the <code>Evaluation</code> is created and ready for use, Amazon ML sets the status to <code>COMPLETED</code>. </p> <p>You can use the <code>GetEvaluation</code> operation to check progress of the evaluation during the creation operation.</p>',
      successDescription: 'Success',
    })
    .input(CreateEvaluationInputSchema)
    .output(CreateEvaluationOutputSchema),
  postXAmzTargetAmazonML20141212CreateMLModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.CreateMLModel',
      description:
        '<p>Creates a new <code>MLModel</code> using the <code>DataSource</code> and the recipe as information sources. </p> <p>An <code>MLModel</code> is nearly immutable. Users can update only the <code>MLModelName</code> and the <code>ScoreThreshold</code> in an <code>MLModel</code> without creating a new <code>MLModel</code>. </p> <p> <code>CreateMLModel</code> is an asynchronous operation. In response to <code>CreateMLModel</code>, Amazon Machine Learning (Amazon ML) immediately returns and sets the <code>MLModel</code> status to <code>PENDING</code>. After the <code>MLModel</code> has been created and ready is for use, Amazon ML sets the status to <code>COMPLETED</code>. </p> <p>You can use the <code>GetMLModel</code> operation to check the progress of the <code>MLModel</code> during the creation operation.</p> <p> <code>CreateMLModel</code> requires a <code>DataSource</code> with computed statistics, which can be created by setting <code>ComputeStatistics</code> to <code>true</code> in <code>CreateDataSourceFromRDS</code>, <code>CreateDataSourceFromS3</code>, or <code>CreateDataSourceFromRedshift</code> operations. </p>',
      successDescription: 'Success',
    })
    .input(CreateMLModelInputSchema)
    .output(CreateMLModelOutputSchema),
  postXAmzTargetAmazonML20141212CreateRealtimeEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint',
      description:
        'Creates a real-time endpoint for the <code>MLModel</code>. The endpoint contains the URI of the <code>MLModel</code>; that is, the location to send real-time prediction requests for the specified <code>MLModel</code>.',
      successDescription: 'Success',
    })
    .input(CreateRealtimeEndpointInputSchema)
    .output(CreateRealtimeEndpointOutputSchema),
  postXAmzTargetAmazonML20141212DeleteBatchPrediction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction',
      description:
        '<p>Assigns the DELETED status to a <code>BatchPrediction</code>, rendering it unusable.</p> <p>After using the <code>DeleteBatchPrediction</code> operation, you can use the <a>GetBatchPrediction</a> operation to verify that the status of the <code>BatchPrediction</code> changed to DELETED.</p> <p> <b>Caution:</b> The result of the <code>DeleteBatchPrediction</code> operation is irreversible.</p>',
      successDescription: 'Success',
    })
    .input(DeleteBatchPredictionInputSchema)
    .output(DeleteBatchPredictionOutputSchema),
  postXAmzTargetAmazonML20141212DeleteDataSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DeleteDataSource',
      description:
        '<p>Assigns the DELETED status to a <code>DataSource</code>, rendering it unusable.</p> <p>After using the <code>DeleteDataSource</code> operation, you can use the <a>GetDataSource</a> operation to verify that the status of the <code>DataSource</code> changed to DELETED.</p> <p> <b>Caution:</b> The results of the <code>DeleteDataSource</code> operation are irreversible.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDataSourceInputSchema)
    .output(DeleteDataSourceOutputSchema),
  postXAmzTargetAmazonML20141212DeleteEvaluation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DeleteEvaluation',
      description:
        '<p>Assigns the <code>DELETED</code> status to an <code>Evaluation</code>, rendering it unusable.</p> <p>After invoking the <code>DeleteEvaluation</code> operation, you can use the <code>GetEvaluation</code> operation to verify that the status of the <code>Evaluation</code> changed to <code>DELETED</code>.</p> <p> <b>Caution:</b> The results of the <code>DeleteEvaluation</code> operation are irreversible.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEvaluationInputSchema)
    .output(DeleteEvaluationOutputSchema),
  postXAmzTargetAmazonML20141212DeleteMLModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DeleteMLModel',
      description:
        '<p>Assigns the <code>DELETED</code> status to an <code>MLModel</code>, rendering it unusable.</p> <p>After using the <code>DeleteMLModel</code> operation, you can use the <code>GetMLModel</code> operation to verify that the status of the <code>MLModel</code> changed to DELETED.</p> <p> <b>Caution:</b> The result of the <code>DeleteMLModel</code> operation is irreversible.</p>',
      successDescription: 'Success',
    })
    .input(DeleteMLModelInputSchema)
    .output(DeleteMLModelOutputSchema),
  postXAmzTargetAmazonML20141212DeleteRealtimeEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint',
      description: 'Deletes a real time endpoint of an <code>MLModel</code>.',
      successDescription: 'Success',
    })
    .input(DeleteRealtimeEndpointInputSchema)
    .output(DeleteRealtimeEndpointOutputSchema),
  postXAmzTargetAmazonML20141212DeleteTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DeleteTags',
      description:
        "<p>Deletes the specified tags associated with an ML object. After this operation is complete, you can't recover deleted tags.</p> <p>If you specify a tag that doesn't exist, Amazon ML ignores it.</p>",
      successDescription: 'Success',
    })
    .input(DeleteTagsInputSchema)
    .output(DeleteTagsOutputSchema),
  postXAmzTargetAmazonML20141212DescribeBatchPredictions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
      description:
        'Returns a list of <code>BatchPrediction</code> operations that match the search criteria in the request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FilterVariable: z
          .intersection(
            BatchPredictionFilterVariableSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Use one of the following variables to filter a list of <code>BatchPrediction</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>BatchPrediction</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>BatchPrediction</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of the <code>BatchPrediction</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>BatchPrediction</code> creation.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in the <code>BatchPrediction</code>.</p> </li> <li> <p> <code>DataURI</code> - Sets the search criteria to the data file(s) used in the <code>BatchPrediction</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        EQ: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
              }),
          )
          .exactOptional(),
        GT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
              }),
          )
          .exactOptional(),
        LT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
              }),
          )
          .exactOptional(),
        GE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
              }),
          )
          .exactOptional(),
        LE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than or equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
              }),
          )
          .exactOptional(),
        NE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The not equal to operator. The <code>BatchPrediction</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
              }),
          )
          .exactOptional(),
        Prefix: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>Batch Prediction</code> operation could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>BatchPrediction</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>s.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeBatchPredictionsOutputSchema),
  postXAmzTargetAmazonML20141212DescribeDataSources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DescribeDataSources',
      description:
        'Returns a list of <code>DataSource</code> that match the search criteria in the request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FilterVariable: z
          .intersection(
            DataSourceFilterVariableSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Use one of the following variables to filter a list of <code>DataSource</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation dates.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> statuses.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        EQ: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
              }),
          )
          .exactOptional(),
        GT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
              }),
          )
          .exactOptional(),
        LT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
              }),
          )
          .exactOptional(),
        GE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
              }),
          )
          .exactOptional(),
        LE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
              }),
          )
          .exactOptional(),
        NE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The not equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
              }),
          )
          .exactOptional(),
        Prefix: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>DataSource</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>DataSource</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A two-value parameter that determines the sequence of the resulting list of <code>DataSource</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeDataSourcesOutputSchema),
  postXAmzTargetAmazonML20141212DescribeEvaluations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DescribeEvaluations',
      description:
        'Returns a list of <code>DescribeEvaluations</code> that match the search criteria in the request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FilterVariable: z
          .intersection(
            EvaluationFilterVariableSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Use one of the following variable to filter a list of <code>Evaluation</code> objects:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to the <code>Evaluation</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to the <code>Evaluation</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>Evaluation</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked an <code>Evaluation</code>.</p> </li> <li> <p> <code>MLModelId</code> - Sets the search criteria to the <code>MLModel</code> that was evaluated.</p> </li> <li> <p> <code>DataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used in <code>Evaluation</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the data file(s) used in <code>Evaluation</code>. The URL can identify either a file or an Amazon Simple Storage Solution (Amazon S3) bucket or directory.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        EQ: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
              }),
          )
          .exactOptional(),
        GT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
              }),
          )
          .exactOptional(),
        LT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
              }),
          )
          .exactOptional(),
        GE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
              }),
          )
          .exactOptional(),
        LE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than or equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
              }),
          )
          .exactOptional(),
        NE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The not equal to operator. The <code>Evaluation</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
              }),
          )
          .exactOptional(),
        Prefix: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>Evaluation</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>Evaluation</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A two-value parameter that determines the sequence of the resulting list of <code>Evaluation</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEvaluationsOutputSchema),
  postXAmzTargetAmazonML20141212DescribeMLModels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DescribeMLModels',
      description:
        'Returns a list of <code>MLModel</code> that match the search criteria in the request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FilterVariable: z
          .intersection(
            MLModelFilterVariableSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Use one of the following variables to filter a list of <code>MLModel</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>MLModel</code> creation date.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>MLModel</code> status.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>MLModel</code> <b> </b> <code>Name</code>.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>MLModel</code> creation.</p> </li> <li> <p> <code>TrainingDataSourceId</code> - Sets the search criteria to the <code>DataSource</code> used to train one or more <code>MLModel</code>.</p> </li> <li> <p> <code>RealtimeEndpointStatus</code> - Sets the search criteria to the <code>MLModel</code> real-time endpoint status.</p> </li> <li> <p> <code>MLModelType</code> - Sets the search criteria to <code>MLModel</code> type: binary, regression, or multi-class.</p> </li> <li> <p> <code>Algorithm</code> - Sets the search criteria to the algorithm that the <code>MLModel</code> uses.</p> </li> <li> <p> <code>TrainingDataURI</code> - Sets the search criteria to the data file(s) used in training a <code>MLModel</code>. The URL can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        EQ: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
              }),
          )
          .exactOptional(),
        GT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
              }),
          )
          .exactOptional(),
        LT: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
              }),
          )
          .exactOptional(),
        GE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The greater than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
              }),
          )
          .exactOptional(),
        LE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The less than or equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
              }),
          )
          .exactOptional(),
        NE: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  'The not equal to operator. The <code>MLModel</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
              }),
          )
          .exactOptional(),
        Prefix: z
          .intersection(
            ComparatorValueSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, an <code>MLModel</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>MLModel</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A two-value parameter that determines the sequence of the resulting list of <code>MLModel</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMLModelsOutputSchema),
  postXAmzTargetAmazonML20141212DescribeTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.DescribeTags',
      description: 'Describes one or more of the tags for your Amazon ML object.',
      successDescription: 'Success',
    })
    .input(DescribeTagsInputSchema)
    .output(DescribeTagsOutputSchema),
  postXAmzTargetAmazonML20141212GetBatchPrediction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
      description:
        'Returns a <code>BatchPrediction</code> that includes detailed metadata, status, and data file information for a <code>Batch Prediction</code> request.',
      successDescription: 'Success',
    })
    .input(GetBatchPredictionInputSchema)
    .output(GetBatchPredictionOutputSchema),
  postXAmzTargetAmazonML20141212GetDataSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.GetDataSource',
      description:
        '<p>Returns a <code>DataSource</code> that includes metadata and data file information, as well as the current status of the <code>DataSource</code>.</p> <p> <code>GetDataSource</code> provides results in normal or verbose format. The verbose format adds the schema description and the list of files pointed to by the DataSource to the normal format.</p>',
      successDescription: 'Success',
    })
    .input(GetDataSourceInputSchema)
    .output(GetDataSourceOutputSchema),
  postXAmzTargetAmazonML20141212GetEvaluation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.GetEvaluation',
      description:
        'Returns an <code>Evaluation</code> that includes metadata as well as the current status of the <code>Evaluation</code>.',
      successDescription: 'Success',
    })
    .input(GetEvaluationInputSchema)
    .output(GetEvaluationOutputSchema),
  postXAmzTargetAmazonML20141212GetMLModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.GetMLModel',
      description:
        '<p>Returns an <code>MLModel</code> that includes detailed metadata, data source information, and the current status of the <code>MLModel</code>.</p> <p> <code>GetMLModel</code> provides results in normal or verbose format. </p>',
      successDescription: 'Success',
    })
    .input(GetMLModelInputSchema)
    .output(GetMLModelOutputSchema),
  postXAmzTargetAmazonML20141212Predict: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.Predict',
      description:
        '<p>Generates a prediction for the observation using the specified <code>ML Model</code>.</p> <p> <b>Note:</b> Not all response parameters will be populated. Whether a response parameter is populated depends on the type of model requested.</p>',
      successDescription: 'Success',
    })
    .input(PredictInputSchema)
    .output(PredictOutputSchema),
  postXAmzTargetAmazonML20141212UpdateBatchPrediction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
      description:
        '<p>Updates the <code>BatchPredictionName</code> of a <code>BatchPrediction</code>.</p> <p>You can use the <code>GetBatchPrediction</code> operation to view the contents of the updated data element.</p>',
      successDescription: 'Success',
    })
    .input(UpdateBatchPredictionInputSchema)
    .output(UpdateBatchPredictionOutputSchema),
  postXAmzTargetAmazonML20141212UpdateDataSource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.UpdateDataSource',
      description:
        '<p>Updates the <code>DataSourceName</code> of a <code>DataSource</code>.</p> <p>You can use the <code>GetDataSource</code> operation to view the contents of the updated data element.</p>',
      successDescription: 'Success',
    })
    .input(UpdateDataSourceInputSchema)
    .output(UpdateDataSourceOutputSchema),
  postXAmzTargetAmazonML20141212UpdateEvaluation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.UpdateEvaluation',
      description:
        '<p>Updates the <code>EvaluationName</code> of an <code>Evaluation</code>.</p> <p>You can use the <code>GetEvaluation</code> operation to view the contents of the updated data element.</p>',
      successDescription: 'Success',
    })
    .input(UpdateEvaluationInputSchema)
    .output(UpdateEvaluationOutputSchema),
  postXAmzTargetAmazonML20141212UpdateMLModel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonML_20141212.UpdateMLModel',
      description:
        '<p>Updates the <code>MLModelName</code> and the <code>ScoreThreshold</code> of an <code>MLModel</code>.</p> <p>You can use the <code>GetMLModel</code> operation to view the contents of the updated data element.</p>',
      successDescription: 'Success',
    })
    .input(UpdateMLModelInputSchema)
    .output(UpdateMLModelOutputSchema),
}
