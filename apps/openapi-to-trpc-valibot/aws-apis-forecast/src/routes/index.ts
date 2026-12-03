import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonForecastCreateAutoPredictorRouter } from './x-amz-target-amazon-forecast-create-auto-predictor'
import { XAmzTargetAmazonForecastCreateDatasetRouter } from './x-amz-target-amazon-forecast-create-dataset'
import { XAmzTargetAmazonForecastCreateDatasetGroupRouter } from './x-amz-target-amazon-forecast-create-dataset-group'
import { XAmzTargetAmazonForecastCreateDatasetImportJobRouter } from './x-amz-target-amazon-forecast-create-dataset-import-job'
import { XAmzTargetAmazonForecastCreateExplainabilityRouter } from './x-amz-target-amazon-forecast-create-explainability'
import { XAmzTargetAmazonForecastCreateExplainabilityExportRouter } from './x-amz-target-amazon-forecast-create-explainability-export'
import { XAmzTargetAmazonForecastCreateForecastRouter } from './x-amz-target-amazon-forecast-create-forecast'
import { XAmzTargetAmazonForecastCreateForecastExportJobRouter } from './x-amz-target-amazon-forecast-create-forecast-export-job'
import { XAmzTargetAmazonForecastCreateMonitorRouter } from './x-amz-target-amazon-forecast-create-monitor'
import { XAmzTargetAmazonForecastCreatePredictorRouter } from './x-amz-target-amazon-forecast-create-predictor'
import { XAmzTargetAmazonForecastCreatePredictorBacktestExportJobRouter } from './x-amz-target-amazon-forecast-create-predictor-backtest-export-job'
import { XAmzTargetAmazonForecastCreateWhatIfAnalysisRouter } from './x-amz-target-amazon-forecast-create-what-if-analysis'
import { XAmzTargetAmazonForecastCreateWhatIfForecastRouter } from './x-amz-target-amazon-forecast-create-what-if-forecast'
import { XAmzTargetAmazonForecastCreateWhatIfForecastExportRouter } from './x-amz-target-amazon-forecast-create-what-if-forecast-export'
import { XAmzTargetAmazonForecastDeleteDatasetRouter } from './x-amz-target-amazon-forecast-delete-dataset'
import { XAmzTargetAmazonForecastDeleteDatasetGroupRouter } from './x-amz-target-amazon-forecast-delete-dataset-group'
import { XAmzTargetAmazonForecastDeleteDatasetImportJobRouter } from './x-amz-target-amazon-forecast-delete-dataset-import-job'
import { XAmzTargetAmazonForecastDeleteExplainabilityRouter } from './x-amz-target-amazon-forecast-delete-explainability'
import { XAmzTargetAmazonForecastDeleteExplainabilityExportRouter } from './x-amz-target-amazon-forecast-delete-explainability-export'
import { XAmzTargetAmazonForecastDeleteForecastRouter } from './x-amz-target-amazon-forecast-delete-forecast'
import { XAmzTargetAmazonForecastDeleteForecastExportJobRouter } from './x-amz-target-amazon-forecast-delete-forecast-export-job'
import { XAmzTargetAmazonForecastDeleteMonitorRouter } from './x-amz-target-amazon-forecast-delete-monitor'
import { XAmzTargetAmazonForecastDeletePredictorRouter } from './x-amz-target-amazon-forecast-delete-predictor'
import { XAmzTargetAmazonForecastDeletePredictorBacktestExportJobRouter } from './x-amz-target-amazon-forecast-delete-predictor-backtest-export-job'
import { XAmzTargetAmazonForecastDeleteResourceTreeRouter } from './x-amz-target-amazon-forecast-delete-resource-tree'
import { XAmzTargetAmazonForecastDeleteWhatIfAnalysisRouter } from './x-amz-target-amazon-forecast-delete-what-if-analysis'
import { XAmzTargetAmazonForecastDeleteWhatIfForecastRouter } from './x-amz-target-amazon-forecast-delete-what-if-forecast'
import { XAmzTargetAmazonForecastDeleteWhatIfForecastExportRouter } from './x-amz-target-amazon-forecast-delete-what-if-forecast-export'
import { XAmzTargetAmazonForecastDescribeAutoPredictorRouter } from './x-amz-target-amazon-forecast-describe-auto-predictor'
import { XAmzTargetAmazonForecastDescribeDatasetRouter } from './x-amz-target-amazon-forecast-describe-dataset'
import { XAmzTargetAmazonForecastDescribeDatasetGroupRouter } from './x-amz-target-amazon-forecast-describe-dataset-group'
import { XAmzTargetAmazonForecastDescribeDatasetImportJobRouter } from './x-amz-target-amazon-forecast-describe-dataset-import-job'
import { XAmzTargetAmazonForecastDescribeExplainabilityRouter } from './x-amz-target-amazon-forecast-describe-explainability'
import { XAmzTargetAmazonForecastDescribeExplainabilityExportRouter } from './x-amz-target-amazon-forecast-describe-explainability-export'
import { XAmzTargetAmazonForecastDescribeForecastRouter } from './x-amz-target-amazon-forecast-describe-forecast'
import { XAmzTargetAmazonForecastDescribeForecastExportJobRouter } from './x-amz-target-amazon-forecast-describe-forecast-export-job'
import { XAmzTargetAmazonForecastDescribeMonitorRouter } from './x-amz-target-amazon-forecast-describe-monitor'
import { XAmzTargetAmazonForecastDescribePredictorRouter } from './x-amz-target-amazon-forecast-describe-predictor'
import { XAmzTargetAmazonForecastDescribePredictorBacktestExportJobRouter } from './x-amz-target-amazon-forecast-describe-predictor-backtest-export-job'
import { XAmzTargetAmazonForecastDescribeWhatIfAnalysisRouter } from './x-amz-target-amazon-forecast-describe-what-if-analysis'
import { XAmzTargetAmazonForecastDescribeWhatIfForecastRouter } from './x-amz-target-amazon-forecast-describe-what-if-forecast'
import { XAmzTargetAmazonForecastDescribeWhatIfForecastExportRouter } from './x-amz-target-amazon-forecast-describe-what-if-forecast-export'
import { XAmzTargetAmazonForecastGetAccuracyMetricsRouter } from './x-amz-target-amazon-forecast-get-accuracy-metrics'
import { XAmzTargetAmazonForecastListDatasetGroupsRouter } from './x-amz-target-amazon-forecast-list-dataset-groups'
import { XAmzTargetAmazonForecastListDatasetImportJobsRouter } from './x-amz-target-amazon-forecast-list-dataset-import-jobs'
import { XAmzTargetAmazonForecastListDatasetsRouter } from './x-amz-target-amazon-forecast-list-datasets'
import { XAmzTargetAmazonForecastListExplainabilitiesRouter } from './x-amz-target-amazon-forecast-list-explainabilities'
import { XAmzTargetAmazonForecastListExplainabilityExportsRouter } from './x-amz-target-amazon-forecast-list-explainability-exports'
import { XAmzTargetAmazonForecastListForecastExportJobsRouter } from './x-amz-target-amazon-forecast-list-forecast-export-jobs'
import { XAmzTargetAmazonForecastListForecastsRouter } from './x-amz-target-amazon-forecast-list-forecasts'
import { XAmzTargetAmazonForecastListMonitorEvaluationsRouter } from './x-amz-target-amazon-forecast-list-monitor-evaluations'
import { XAmzTargetAmazonForecastListMonitorsRouter } from './x-amz-target-amazon-forecast-list-monitors'
import { XAmzTargetAmazonForecastListPredictorBacktestExportJobsRouter } from './x-amz-target-amazon-forecast-list-predictor-backtest-export-jobs'
import { XAmzTargetAmazonForecastListPredictorsRouter } from './x-amz-target-amazon-forecast-list-predictors'
import { XAmzTargetAmazonForecastListTagsForResourceRouter } from './x-amz-target-amazon-forecast-list-tags-for-resource'
import { XAmzTargetAmazonForecastListWhatIfAnalysesRouter } from './x-amz-target-amazon-forecast-list-what-if-analyses'
import { XAmzTargetAmazonForecastListWhatIfForecastExportsRouter } from './x-amz-target-amazon-forecast-list-what-if-forecast-exports'
import { XAmzTargetAmazonForecastListWhatIfForecastsRouter } from './x-amz-target-amazon-forecast-list-what-if-forecasts'
import { XAmzTargetAmazonForecastResumeResourceRouter } from './x-amz-target-amazon-forecast-resume-resource'
import { XAmzTargetAmazonForecastStopResourceRouter } from './x-amz-target-amazon-forecast-stop-resource'
import { XAmzTargetAmazonForecastTagResourceRouter } from './x-amz-target-amazon-forecast-tag-resource'
import { XAmzTargetAmazonForecastUntagResourceRouter } from './x-amz-target-amazon-forecast-untag-resource'
import { XAmzTargetAmazonForecastUpdateDatasetGroupRouter } from './x-amz-target-amazon-forecast-update-dataset-group'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonForecastCreateAutoPredictor: XAmzTargetAmazonForecastCreateAutoPredictorRouter,
  XAmzTargetAmazonForecastCreateDataset: XAmzTargetAmazonForecastCreateDatasetRouter,
  XAmzTargetAmazonForecastCreateDatasetGroup: XAmzTargetAmazonForecastCreateDatasetGroupRouter,
  XAmzTargetAmazonForecastCreateDatasetImportJob:
    XAmzTargetAmazonForecastCreateDatasetImportJobRouter,
  XAmzTargetAmazonForecastCreateExplainability: XAmzTargetAmazonForecastCreateExplainabilityRouter,
  XAmzTargetAmazonForecastCreateExplainabilityExport:
    XAmzTargetAmazonForecastCreateExplainabilityExportRouter,
  XAmzTargetAmazonForecastCreateForecast: XAmzTargetAmazonForecastCreateForecastRouter,
  XAmzTargetAmazonForecastCreateForecastExportJob:
    XAmzTargetAmazonForecastCreateForecastExportJobRouter,
  XAmzTargetAmazonForecastCreateMonitor: XAmzTargetAmazonForecastCreateMonitorRouter,
  XAmzTargetAmazonForecastCreatePredictor: XAmzTargetAmazonForecastCreatePredictorRouter,
  XAmzTargetAmazonForecastCreatePredictorBacktestExportJob:
    XAmzTargetAmazonForecastCreatePredictorBacktestExportJobRouter,
  XAmzTargetAmazonForecastCreateWhatIfAnalysis: XAmzTargetAmazonForecastCreateWhatIfAnalysisRouter,
  XAmzTargetAmazonForecastCreateWhatIfForecast: XAmzTargetAmazonForecastCreateWhatIfForecastRouter,
  XAmzTargetAmazonForecastCreateWhatIfForecastExport:
    XAmzTargetAmazonForecastCreateWhatIfForecastExportRouter,
  XAmzTargetAmazonForecastDeleteDataset: XAmzTargetAmazonForecastDeleteDatasetRouter,
  XAmzTargetAmazonForecastDeleteDatasetGroup: XAmzTargetAmazonForecastDeleteDatasetGroupRouter,
  XAmzTargetAmazonForecastDeleteDatasetImportJob:
    XAmzTargetAmazonForecastDeleteDatasetImportJobRouter,
  XAmzTargetAmazonForecastDeleteExplainability: XAmzTargetAmazonForecastDeleteExplainabilityRouter,
  XAmzTargetAmazonForecastDeleteExplainabilityExport:
    XAmzTargetAmazonForecastDeleteExplainabilityExportRouter,
  XAmzTargetAmazonForecastDeleteForecast: XAmzTargetAmazonForecastDeleteForecastRouter,
  XAmzTargetAmazonForecastDeleteForecastExportJob:
    XAmzTargetAmazonForecastDeleteForecastExportJobRouter,
  XAmzTargetAmazonForecastDeleteMonitor: XAmzTargetAmazonForecastDeleteMonitorRouter,
  XAmzTargetAmazonForecastDeletePredictor: XAmzTargetAmazonForecastDeletePredictorRouter,
  XAmzTargetAmazonForecastDeletePredictorBacktestExportJob:
    XAmzTargetAmazonForecastDeletePredictorBacktestExportJobRouter,
  XAmzTargetAmazonForecastDeleteResourceTree: XAmzTargetAmazonForecastDeleteResourceTreeRouter,
  XAmzTargetAmazonForecastDeleteWhatIfAnalysis: XAmzTargetAmazonForecastDeleteWhatIfAnalysisRouter,
  XAmzTargetAmazonForecastDeleteWhatIfForecast: XAmzTargetAmazonForecastDeleteWhatIfForecastRouter,
  XAmzTargetAmazonForecastDeleteWhatIfForecastExport:
    XAmzTargetAmazonForecastDeleteWhatIfForecastExportRouter,
  XAmzTargetAmazonForecastDescribeAutoPredictor:
    XAmzTargetAmazonForecastDescribeAutoPredictorRouter,
  XAmzTargetAmazonForecastDescribeDataset: XAmzTargetAmazonForecastDescribeDatasetRouter,
  XAmzTargetAmazonForecastDescribeDatasetGroup: XAmzTargetAmazonForecastDescribeDatasetGroupRouter,
  XAmzTargetAmazonForecastDescribeDatasetImportJob:
    XAmzTargetAmazonForecastDescribeDatasetImportJobRouter,
  XAmzTargetAmazonForecastDescribeExplainability:
    XAmzTargetAmazonForecastDescribeExplainabilityRouter,
  XAmzTargetAmazonForecastDescribeExplainabilityExport:
    XAmzTargetAmazonForecastDescribeExplainabilityExportRouter,
  XAmzTargetAmazonForecastDescribeForecast: XAmzTargetAmazonForecastDescribeForecastRouter,
  XAmzTargetAmazonForecastDescribeForecastExportJob:
    XAmzTargetAmazonForecastDescribeForecastExportJobRouter,
  XAmzTargetAmazonForecastDescribeMonitor: XAmzTargetAmazonForecastDescribeMonitorRouter,
  XAmzTargetAmazonForecastDescribePredictor: XAmzTargetAmazonForecastDescribePredictorRouter,
  XAmzTargetAmazonForecastDescribePredictorBacktestExportJob:
    XAmzTargetAmazonForecastDescribePredictorBacktestExportJobRouter,
  XAmzTargetAmazonForecastDescribeWhatIfAnalysis:
    XAmzTargetAmazonForecastDescribeWhatIfAnalysisRouter,
  XAmzTargetAmazonForecastDescribeWhatIfForecast:
    XAmzTargetAmazonForecastDescribeWhatIfForecastRouter,
  XAmzTargetAmazonForecastDescribeWhatIfForecastExport:
    XAmzTargetAmazonForecastDescribeWhatIfForecastExportRouter,
  XAmzTargetAmazonForecastGetAccuracyMetrics: XAmzTargetAmazonForecastGetAccuracyMetricsRouter,
  XAmzTargetAmazonForecastListDatasetGroups: XAmzTargetAmazonForecastListDatasetGroupsRouter,
  XAmzTargetAmazonForecastListDatasetImportJobs:
    XAmzTargetAmazonForecastListDatasetImportJobsRouter,
  XAmzTargetAmazonForecastListDatasets: XAmzTargetAmazonForecastListDatasetsRouter,
  XAmzTargetAmazonForecastListExplainabilities: XAmzTargetAmazonForecastListExplainabilitiesRouter,
  XAmzTargetAmazonForecastListExplainabilityExports:
    XAmzTargetAmazonForecastListExplainabilityExportsRouter,
  XAmzTargetAmazonForecastListForecastExportJobs:
    XAmzTargetAmazonForecastListForecastExportJobsRouter,
  XAmzTargetAmazonForecastListForecasts: XAmzTargetAmazonForecastListForecastsRouter,
  XAmzTargetAmazonForecastListMonitorEvaluations:
    XAmzTargetAmazonForecastListMonitorEvaluationsRouter,
  XAmzTargetAmazonForecastListMonitors: XAmzTargetAmazonForecastListMonitorsRouter,
  XAmzTargetAmazonForecastListPredictorBacktestExportJobs:
    XAmzTargetAmazonForecastListPredictorBacktestExportJobsRouter,
  XAmzTargetAmazonForecastListPredictors: XAmzTargetAmazonForecastListPredictorsRouter,
  XAmzTargetAmazonForecastListTagsForResource: XAmzTargetAmazonForecastListTagsForResourceRouter,
  XAmzTargetAmazonForecastListWhatIfAnalyses: XAmzTargetAmazonForecastListWhatIfAnalysesRouter,
  XAmzTargetAmazonForecastListWhatIfForecastExports:
    XAmzTargetAmazonForecastListWhatIfForecastExportsRouter,
  XAmzTargetAmazonForecastListWhatIfForecasts: XAmzTargetAmazonForecastListWhatIfForecastsRouter,
  XAmzTargetAmazonForecastResumeResource: XAmzTargetAmazonForecastResumeResourceRouter,
  XAmzTargetAmazonForecastStopResource: XAmzTargetAmazonForecastStopResourceRouter,
  XAmzTargetAmazonForecastTagResource: XAmzTargetAmazonForecastTagResourceRouter,
  XAmzTargetAmazonForecastUntagResource: XAmzTargetAmazonForecastUntagResourceRouter,
  XAmzTargetAmazonForecastUpdateDatasetGroup: XAmzTargetAmazonForecastUpdateDatasetGroupRouter,
})
