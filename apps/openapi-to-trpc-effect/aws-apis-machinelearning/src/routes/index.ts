import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonML20141212AddTagsRouter } from './x-amz-target-amazon-ml20141212-add-tags'
import { XAmzTargetAmazonML20141212CreateBatchPredictionRouter } from './x-amz-target-amazon-ml20141212-create-batch-prediction'
import { XAmzTargetAmazonML20141212CreateDataSourceFromRDSRouter } from './x-amz-target-amazon-ml20141212-create-data-source-from-rds'
import { XAmzTargetAmazonML20141212CreateDataSourceFromRedshiftRouter } from './x-amz-target-amazon-ml20141212-create-data-source-from-redshift'
import { XAmzTargetAmazonML20141212CreateDataSourceFromS3Router } from './x-amz-target-amazon-ml20141212-create-data-source-from-s3'
import { XAmzTargetAmazonML20141212CreateEvaluationRouter } from './x-amz-target-amazon-ml20141212-create-evaluation'
import { XAmzTargetAmazonML20141212CreateMLModelRouter } from './x-amz-target-amazon-ml20141212-create-ml-model'
import { XAmzTargetAmazonML20141212CreateRealtimeEndpointRouter } from './x-amz-target-amazon-ml20141212-create-realtime-endpoint'
import { XAmzTargetAmazonML20141212DeleteBatchPredictionRouter } from './x-amz-target-amazon-ml20141212-delete-batch-prediction'
import { XAmzTargetAmazonML20141212DeleteDataSourceRouter } from './x-amz-target-amazon-ml20141212-delete-data-source'
import { XAmzTargetAmazonML20141212DeleteEvaluationRouter } from './x-amz-target-amazon-ml20141212-delete-evaluation'
import { XAmzTargetAmazonML20141212DeleteMLModelRouter } from './x-amz-target-amazon-ml20141212-delete-ml-model'
import { XAmzTargetAmazonML20141212DeleteRealtimeEndpointRouter } from './x-amz-target-amazon-ml20141212-delete-realtime-endpoint'
import { XAmzTargetAmazonML20141212DeleteTagsRouter } from './x-amz-target-amazon-ml20141212-delete-tags'
import { XAmzTargetAmazonML20141212DescribeBatchPredictionsRouter } from './x-amz-target-amazon-ml20141212-describe-batch-predictions'
import { XAmzTargetAmazonML20141212DescribeDataSourcesRouter } from './x-amz-target-amazon-ml20141212-describe-data-sources'
import { XAmzTargetAmazonML20141212DescribeEvaluationsRouter } from './x-amz-target-amazon-ml20141212-describe-evaluations'
import { XAmzTargetAmazonML20141212DescribeMLModelsRouter } from './x-amz-target-amazon-ml20141212-describe-ml-models'
import { XAmzTargetAmazonML20141212DescribeTagsRouter } from './x-amz-target-amazon-ml20141212-describe-tags'
import { XAmzTargetAmazonML20141212GetBatchPredictionRouter } from './x-amz-target-amazon-ml20141212-get-batch-prediction'
import { XAmzTargetAmazonML20141212GetDataSourceRouter } from './x-amz-target-amazon-ml20141212-get-data-source'
import { XAmzTargetAmazonML20141212GetEvaluationRouter } from './x-amz-target-amazon-ml20141212-get-evaluation'
import { XAmzTargetAmazonML20141212GetMLModelRouter } from './x-amz-target-amazon-ml20141212-get-ml-model'
import { XAmzTargetAmazonML20141212PredictRouter } from './x-amz-target-amazon-ml20141212-predict'
import { XAmzTargetAmazonML20141212UpdateBatchPredictionRouter } from './x-amz-target-amazon-ml20141212-update-batch-prediction'
import { XAmzTargetAmazonML20141212UpdateDataSourceRouter } from './x-amz-target-amazon-ml20141212-update-data-source'
import { XAmzTargetAmazonML20141212UpdateEvaluationRouter } from './x-amz-target-amazon-ml20141212-update-evaluation'
import { XAmzTargetAmazonML20141212UpdateMLModelRouter } from './x-amz-target-amazon-ml20141212-update-ml-model'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonML20141212AddTags: XAmzTargetAmazonML20141212AddTagsRouter,
  XAmzTargetAmazonML20141212CreateBatchPrediction:
    XAmzTargetAmazonML20141212CreateBatchPredictionRouter,
  XAmzTargetAmazonML20141212CreateDataSourceFromRDS:
    XAmzTargetAmazonML20141212CreateDataSourceFromRDSRouter,
  XAmzTargetAmazonML20141212CreateDataSourceFromRedshift:
    XAmzTargetAmazonML20141212CreateDataSourceFromRedshiftRouter,
  XAmzTargetAmazonML20141212CreateDataSourceFromS3:
    XAmzTargetAmazonML20141212CreateDataSourceFromS3Router,
  XAmzTargetAmazonML20141212CreateEvaluation: XAmzTargetAmazonML20141212CreateEvaluationRouter,
  XAmzTargetAmazonML20141212CreateMLModel: XAmzTargetAmazonML20141212CreateMLModelRouter,
  XAmzTargetAmazonML20141212CreateRealtimeEndpoint:
    XAmzTargetAmazonML20141212CreateRealtimeEndpointRouter,
  XAmzTargetAmazonML20141212DeleteBatchPrediction:
    XAmzTargetAmazonML20141212DeleteBatchPredictionRouter,
  XAmzTargetAmazonML20141212DeleteDataSource: XAmzTargetAmazonML20141212DeleteDataSourceRouter,
  XAmzTargetAmazonML20141212DeleteEvaluation: XAmzTargetAmazonML20141212DeleteEvaluationRouter,
  XAmzTargetAmazonML20141212DeleteMLModel: XAmzTargetAmazonML20141212DeleteMLModelRouter,
  XAmzTargetAmazonML20141212DeleteRealtimeEndpoint:
    XAmzTargetAmazonML20141212DeleteRealtimeEndpointRouter,
  XAmzTargetAmazonML20141212DeleteTags: XAmzTargetAmazonML20141212DeleteTagsRouter,
  XAmzTargetAmazonML20141212DescribeBatchPredictions:
    XAmzTargetAmazonML20141212DescribeBatchPredictionsRouter,
  XAmzTargetAmazonML20141212DescribeDataSources:
    XAmzTargetAmazonML20141212DescribeDataSourcesRouter,
  XAmzTargetAmazonML20141212DescribeEvaluations:
    XAmzTargetAmazonML20141212DescribeEvaluationsRouter,
  XAmzTargetAmazonML20141212DescribeMLModels: XAmzTargetAmazonML20141212DescribeMLModelsRouter,
  XAmzTargetAmazonML20141212DescribeTags: XAmzTargetAmazonML20141212DescribeTagsRouter,
  XAmzTargetAmazonML20141212GetBatchPrediction: XAmzTargetAmazonML20141212GetBatchPredictionRouter,
  XAmzTargetAmazonML20141212GetDataSource: XAmzTargetAmazonML20141212GetDataSourceRouter,
  XAmzTargetAmazonML20141212GetEvaluation: XAmzTargetAmazonML20141212GetEvaluationRouter,
  XAmzTargetAmazonML20141212GetMLModel: XAmzTargetAmazonML20141212GetMLModelRouter,
  XAmzTargetAmazonML20141212Predict: XAmzTargetAmazonML20141212PredictRouter,
  XAmzTargetAmazonML20141212UpdateBatchPrediction:
    XAmzTargetAmazonML20141212UpdateBatchPredictionRouter,
  XAmzTargetAmazonML20141212UpdateDataSource: XAmzTargetAmazonML20141212UpdateDataSourceRouter,
  XAmzTargetAmazonML20141212UpdateEvaluation: XAmzTargetAmazonML20141212UpdateEvaluationRouter,
  XAmzTargetAmazonML20141212UpdateMLModel: XAmzTargetAmazonML20141212UpdateMLModelRouter,
})
