import { initTRPC } from '@trpc/server'
import { ActivateAnomalyDetectorRouter } from './activate-anomaly-detector'
import { BackTestAnomalyDetectorRouter } from './back-test-anomaly-detector'
import { CreateAlertRouter } from './create-alert'
import { CreateAnomalyDetectorRouter } from './create-anomaly-detector'
import { CreateMetricSetRouter } from './create-metric-set'
import { DeactivateAnomalyDetectorRouter } from './deactivate-anomaly-detector'
import { DeleteAlertRouter } from './delete-alert'
import { DeleteAnomalyDetectorRouter } from './delete-anomaly-detector'
import { DescribeAlertRouter } from './describe-alert'
import { DescribeAnomalyDetectionExecutionsRouter } from './describe-anomaly-detection-executions'
import { DescribeAnomalyDetectorRouter } from './describe-anomaly-detector'
import { DescribeMetricSetRouter } from './describe-metric-set'
import { DetectMetricSetConfigRouter } from './detect-metric-set-config'
import { GetAnomalyGroupRouter } from './get-anomaly-group'
import { GetDataQualityMetricsRouter } from './get-data-quality-metrics'
import { GetFeedbackRouter } from './get-feedback'
import { GetSampleDataRouter } from './get-sample-data'
import { ListAlertsRouter } from './list-alerts'
import { ListAnomalyDetectorsRouter } from './list-anomaly-detectors'
import { ListAnomalyGroupRelatedMetricsRouter } from './list-anomaly-group-related-metrics'
import { ListAnomalyGroupSummariesRouter } from './list-anomaly-group-summaries'
import { ListAnomalyGroupTimeSeriesRouter } from './list-anomaly-group-time-series'
import { ListMetricSetsRouter } from './list-metric-sets'
import { tagsRouter } from './tags'
import { PutFeedbackRouter } from './put-feedback'
import { UpdateAlertRouter } from './update-alert'
import { UpdateAnomalyDetectorRouter } from './update-anomaly-detector'
import { UpdateMetricSetRouter } from './update-metric-set'

const t = initTRPC.create()

export const appRouter = t.router({
  ActivateAnomalyDetector: ActivateAnomalyDetectorRouter,
  BackTestAnomalyDetector: BackTestAnomalyDetectorRouter,
  CreateAlert: CreateAlertRouter,
  CreateAnomalyDetector: CreateAnomalyDetectorRouter,
  CreateMetricSet: CreateMetricSetRouter,
  DeactivateAnomalyDetector: DeactivateAnomalyDetectorRouter,
  DeleteAlert: DeleteAlertRouter,
  DeleteAnomalyDetector: DeleteAnomalyDetectorRouter,
  DescribeAlert: DescribeAlertRouter,
  DescribeAnomalyDetectionExecutions: DescribeAnomalyDetectionExecutionsRouter,
  DescribeAnomalyDetector: DescribeAnomalyDetectorRouter,
  DescribeMetricSet: DescribeMetricSetRouter,
  DetectMetricSetConfig: DetectMetricSetConfigRouter,
  GetAnomalyGroup: GetAnomalyGroupRouter,
  GetDataQualityMetrics: GetDataQualityMetricsRouter,
  GetFeedback: GetFeedbackRouter,
  GetSampleData: GetSampleDataRouter,
  ListAlerts: ListAlertsRouter,
  ListAnomalyDetectors: ListAnomalyDetectorsRouter,
  ListAnomalyGroupRelatedMetrics: ListAnomalyGroupRelatedMetricsRouter,
  ListAnomalyGroupSummaries: ListAnomalyGroupSummariesRouter,
  ListAnomalyGroupTimeSeries: ListAnomalyGroupTimeSeriesRouter,
  ListMetricSets: ListMetricSetsRouter,
  tags: tagsRouter,
  PutFeedback: PutFeedbackRouter,
  UpdateAlert: UpdateAlertRouter,
  UpdateAnomalyDetector: UpdateAnomalyDetectorRouter,
  UpdateMetricSet: UpdateMetricSetRouter,
})
