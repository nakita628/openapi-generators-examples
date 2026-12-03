import { initTRPC } from '@trpc/server'
import { ActionDeleteAlarmsRouter } from './action-delete-alarms'
import { ActionDeleteAnomalyDetectorRouter } from './action-delete-anomaly-detector'
import { ActionDeleteDashboardsRouter } from './action-delete-dashboards'
import { ActionDeleteInsightRulesRouter } from './action-delete-insight-rules'
import { ActionDeleteMetricStreamRouter } from './action-delete-metric-stream'
import { ActionDescribeAlarmHistoryRouter } from './action-describe-alarm-history'
import { ActionDescribeAlarmsRouter } from './action-describe-alarms'
import { ActionDescribeAlarmsForMetricRouter } from './action-describe-alarms-for-metric'
import { ActionDescribeAnomalyDetectorsRouter } from './action-describe-anomaly-detectors'
import { ActionDescribeInsightRulesRouter } from './action-describe-insight-rules'
import { ActionDisableAlarmActionsRouter } from './action-disable-alarm-actions'
import { ActionDisableInsightRulesRouter } from './action-disable-insight-rules'
import { ActionEnableAlarmActionsRouter } from './action-enable-alarm-actions'
import { ActionEnableInsightRulesRouter } from './action-enable-insight-rules'
import { ActionGetDashboardRouter } from './action-get-dashboard'
import { ActionGetInsightRuleReportRouter } from './action-get-insight-rule-report'
import { ActionGetMetricDataRouter } from './action-get-metric-data'
import { ActionGetMetricStatisticsRouter } from './action-get-metric-statistics'
import { ActionGetMetricStreamRouter } from './action-get-metric-stream'
import { ActionGetMetricWidgetImageRouter } from './action-get-metric-widget-image'
import { ActionListDashboardsRouter } from './action-list-dashboards'
import { ActionListManagedInsightRulesRouter } from './action-list-managed-insight-rules'
import { ActionListMetricStreamsRouter } from './action-list-metric-streams'
import { ActionListMetricsRouter } from './action-list-metrics'
import { ActionListTagsForResourceRouter } from './action-list-tags-for-resource'
import { ActionPutAnomalyDetectorRouter } from './action-put-anomaly-detector'
import { ActionPutCompositeAlarmRouter } from './action-put-composite-alarm'
import { ActionPutDashboardRouter } from './action-put-dashboard'
import { ActionPutInsightRuleRouter } from './action-put-insight-rule'
import { ActionPutManagedInsightRulesRouter } from './action-put-managed-insight-rules'
import { ActionPutMetricAlarmRouter } from './action-put-metric-alarm'
import { ActionPutMetricDataRouter } from './action-put-metric-data'
import { ActionPutMetricStreamRouter } from './action-put-metric-stream'
import { ActionSetAlarmStateRouter } from './action-set-alarm-state'
import { ActionStartMetricStreamsRouter } from './action-start-metric-streams'
import { ActionStopMetricStreamsRouter } from './action-stop-metric-streams'
import { ActionTagResourceRouter } from './action-tag-resource'
import { ActionUntagResourceRouter } from './action-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionDeleteAlarms: ActionDeleteAlarmsRouter,
  ActionDeleteAnomalyDetector: ActionDeleteAnomalyDetectorRouter,
  ActionDeleteDashboards: ActionDeleteDashboardsRouter,
  ActionDeleteInsightRules: ActionDeleteInsightRulesRouter,
  ActionDeleteMetricStream: ActionDeleteMetricStreamRouter,
  ActionDescribeAlarmHistory: ActionDescribeAlarmHistoryRouter,
  ActionDescribeAlarms: ActionDescribeAlarmsRouter,
  ActionDescribeAlarmsForMetric: ActionDescribeAlarmsForMetricRouter,
  ActionDescribeAnomalyDetectors: ActionDescribeAnomalyDetectorsRouter,
  ActionDescribeInsightRules: ActionDescribeInsightRulesRouter,
  ActionDisableAlarmActions: ActionDisableAlarmActionsRouter,
  ActionDisableInsightRules: ActionDisableInsightRulesRouter,
  ActionEnableAlarmActions: ActionEnableAlarmActionsRouter,
  ActionEnableInsightRules: ActionEnableInsightRulesRouter,
  ActionGetDashboard: ActionGetDashboardRouter,
  ActionGetInsightRuleReport: ActionGetInsightRuleReportRouter,
  ActionGetMetricData: ActionGetMetricDataRouter,
  ActionGetMetricStatistics: ActionGetMetricStatisticsRouter,
  ActionGetMetricStream: ActionGetMetricStreamRouter,
  ActionGetMetricWidgetImage: ActionGetMetricWidgetImageRouter,
  ActionListDashboards: ActionListDashboardsRouter,
  ActionListManagedInsightRules: ActionListManagedInsightRulesRouter,
  ActionListMetricStreams: ActionListMetricStreamsRouter,
  ActionListMetrics: ActionListMetricsRouter,
  ActionListTagsForResource: ActionListTagsForResourceRouter,
  ActionPutAnomalyDetector: ActionPutAnomalyDetectorRouter,
  ActionPutCompositeAlarm: ActionPutCompositeAlarmRouter,
  ActionPutDashboard: ActionPutDashboardRouter,
  ActionPutInsightRule: ActionPutInsightRuleRouter,
  ActionPutManagedInsightRules: ActionPutManagedInsightRulesRouter,
  ActionPutMetricAlarm: ActionPutMetricAlarmRouter,
  ActionPutMetricData: ActionPutMetricDataRouter,
  ActionPutMetricStream: ActionPutMetricStreamRouter,
  ActionSetAlarmState: ActionSetAlarmStateRouter,
  ActionStartMetricStreams: ActionStartMetricStreamsRouter,
  ActionStopMetricStreams: ActionStopMetricStreamsRouter,
  ActionTagResource: ActionTagResourceRouter,
  ActionUntagResource: ActionUntagResourceRouter,
})
