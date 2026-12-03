import { initTRPC } from '@trpc/server'
import { loadBalancerRouter } from './load-balancer'
import { dbaasExternalEndpointOpensearchRouter } from './dbaas-external-endpoint-opensearch'
import { dbaasOpensearchRouter } from './dbaas-opensearch'
import { instancePoolRouter } from './instance-pool'
import { instanceRouter } from './instance'
import { dbaasValkeyRouter } from './dbaas-valkey'
import { reverseDnsRouter } from './reverse-dns'
import { antiAffinityGroupRouter } from './anti-affinity-group'
import { usageReportRouter } from './usage-report'
import { eventRouter } from './event'
import { securityGroupRouter } from './security-group'
import { dbaasGrafanaRouter } from './dbaas-grafana'
import { kmsKeyRouter } from './kms-key'
import { dbaasPostgresRouter } from './dbaas-postgres'
import { dbaasMysqlRouter } from './dbaas-mysql'
import { aiRouter } from './ai'
import { privateNetworkRouter } from './private-network'
import { iamRoleRouter } from './iam-role'
import { vpcRouter } from './vpc'
import { dbaasThanosRouter } from './dbaas-thanos'
import { dbaasExternalEndpointElasticsearchRouter } from './dbaas-external-endpoint-elasticsearch'
import { dbaasServiceTypeRouter } from './dbaas-service-type'
import { instanceTypeRouter } from './instance-type'
import { dbaasClickhouseRouter } from './dbaas-clickhouse'
import { sksTemplateRouter } from './sks-template'
import { dbaasServiceRouter } from './dbaas-service'
import { elasticIpRouter } from './elastic-ip'
import { zoneRouter } from './zone'
import { dbaasExternalEndpointRsyslogRouter } from './dbaas-external-endpoint-rsyslog'
import { sksClusterKubeconfigRouter } from './sks-cluster-kubeconfig'
import { dnsDomainRouter } from './dns-domain'
import { dbaasCaCertificateRouter } from './dbaas-ca-certificate'
import { dbaasSettingsGrafanaRouter } from './dbaas-settings-grafana'
import { environmentalImpactRouter } from './environmental-impact'
import { deployTargetRouter } from './deploy-target'
import { liveBalanceRouter } from './live-balance'
import { blockStorageRouter } from './block-storage'
import { dbaasKafkaRouter } from './dbaas-kafka'
import { sksClusterRouter } from './sks-cluster'
import { blockStorageSnapshotRouter } from './block-storage-snapshot'
import { dbaasExternalIntegrationsRouter } from './dbaas-external-integrations'
import { dbaasExternalIntegrationRouter } from './dbaas-external-integration'
import { dbaasExternalEndpointTypesRouter } from './dbaas-external-endpoint-types'
import { organizationRouter } from './organization'
import { snapshotRouter } from './snapshot'
import { quotaRouter } from './quota'
import { sksClusterDeprecatedResourcesRouter } from './sks-cluster-deprecated-resources'
import { dbaasExternalEndpointPrometheusRouter } from './dbaas-external-endpoint-prometheus'
import { apiKeyRouter } from './api-key'
import { dbaasExternalIntegrationSettingsDatadogRouter } from './dbaas-external-integration-settings-datadog'
import { dbaasSettingsMysqlRouter } from './dbaas-settings-mysql'
import { dbaasSettingsValkeyRouter } from './dbaas-settings-valkey'
import { dbaasSettingsThanosRouter } from './dbaas-settings-thanos'
import { dbaasSettingsClickhouseRouter } from './dbaas-settings-clickhouse'
import { dbaasIntegrationTypesRouter } from './dbaas-integration-types'
import { envImpactRouter } from './env-impact'
import { operationRouter } from './operation'
import { iamOrganizationPolicyRouter } from './iam-organization-policy'
import { dbaasServiceLogsRouter } from './dbaas-service-logs'
import { templateRouter } from './template'
import { userRouter } from './user'
import { dbaasExternalEndpointDatadogRouter } from './dbaas-external-endpoint-datadog'
import { sosBucketsUsageRouter } from './sos-buckets-usage'
import { sshKeyRouter } from './ssh-key'
import { dbaasServiceMetricsRouter } from './dbaas-service-metrics'
import { dbaasTaskMigrationCheckRouter } from './dbaas-task-migration-check'
import { consoleRouter } from './console'
import { dbaasIntegrationRouter } from './dbaas-integration'
import { dbaasIntegrationSettingsRouter } from './dbaas-integration-settings'
import { dbaasSettingsPgRouter } from './dbaas-settings-pg'
import { dbaasExternalEndpointsRouter } from './dbaas-external-endpoints'
import { dbaasMigrationStatusRouter } from './dbaas-migration-status'
import { dbaasSettingsKafkaRouter } from './dbaas-settings-kafka'
import { iamOrganizationPolicyResetRouter } from './iam-organization-policy-reset'
import { dbaasSettingsOpensearchRouter } from './dbaas-settings-opensearch'
import { dbaasExternalEndpointRouter } from './dbaas-external-endpoint'
import { dbaasTaskRouter } from './dbaas-task'
import { sosRouter } from './sos'
import { sksClusterVersionRouter } from './sks-cluster-version'

const t = initTRPC.create()

export const appRouter = t.router({
  loadBalancer: loadBalancerRouter,
  dbaasExternalEndpointOpensearch: dbaasExternalEndpointOpensearchRouter,
  dbaasOpensearch: dbaasOpensearchRouter,
  instancePool: instancePoolRouter,
  instance: instanceRouter,
  dbaasValkey: dbaasValkeyRouter,
  reverseDns: reverseDnsRouter,
  antiAffinityGroup: antiAffinityGroupRouter,
  usageReport: usageReportRouter,
  event: eventRouter,
  securityGroup: securityGroupRouter,
  dbaasGrafana: dbaasGrafanaRouter,
  kmsKey: kmsKeyRouter,
  dbaasPostgres: dbaasPostgresRouter,
  dbaasMysql: dbaasMysqlRouter,
  ai: aiRouter,
  privateNetwork: privateNetworkRouter,
  iamRole: iamRoleRouter,
  vpc: vpcRouter,
  dbaasThanos: dbaasThanosRouter,
  dbaasExternalEndpointElasticsearch: dbaasExternalEndpointElasticsearchRouter,
  dbaasServiceType: dbaasServiceTypeRouter,
  instanceType: instanceTypeRouter,
  dbaasClickhouse: dbaasClickhouseRouter,
  sksTemplate: sksTemplateRouter,
  dbaasService: dbaasServiceRouter,
  elasticIp: elasticIpRouter,
  zone: zoneRouter,
  dbaasExternalEndpointRsyslog: dbaasExternalEndpointRsyslogRouter,
  sksClusterKubeconfig: sksClusterKubeconfigRouter,
  dnsDomain: dnsDomainRouter,
  dbaasCaCertificate: dbaasCaCertificateRouter,
  dbaasSettingsGrafana: dbaasSettingsGrafanaRouter,
  environmentalImpact: environmentalImpactRouter,
  deployTarget: deployTargetRouter,
  liveBalance: liveBalanceRouter,
  blockStorage: blockStorageRouter,
  dbaasKafka: dbaasKafkaRouter,
  sksCluster: sksClusterRouter,
  blockStorageSnapshot: blockStorageSnapshotRouter,
  dbaasExternalIntegrations: dbaasExternalIntegrationsRouter,
  dbaasExternalIntegration: dbaasExternalIntegrationRouter,
  dbaasExternalEndpointTypes: dbaasExternalEndpointTypesRouter,
  organization: organizationRouter,
  snapshot: snapshotRouter,
  quota: quotaRouter,
  sksClusterDeprecatedResources: sksClusterDeprecatedResourcesRouter,
  dbaasExternalEndpointPrometheus: dbaasExternalEndpointPrometheusRouter,
  apiKey: apiKeyRouter,
  dbaasExternalIntegrationSettingsDatadog: dbaasExternalIntegrationSettingsDatadogRouter,
  dbaasSettingsMysql: dbaasSettingsMysqlRouter,
  dbaasSettingsValkey: dbaasSettingsValkeyRouter,
  dbaasSettingsThanos: dbaasSettingsThanosRouter,
  dbaasSettingsClickhouse: dbaasSettingsClickhouseRouter,
  dbaasIntegrationTypes: dbaasIntegrationTypesRouter,
  envImpact: envImpactRouter,
  operation: operationRouter,
  iamOrganizationPolicy: iamOrganizationPolicyRouter,
  dbaasServiceLogs: dbaasServiceLogsRouter,
  template: templateRouter,
  user: userRouter,
  dbaasExternalEndpointDatadog: dbaasExternalEndpointDatadogRouter,
  sosBucketsUsage: sosBucketsUsageRouter,
  sshKey: sshKeyRouter,
  dbaasServiceMetrics: dbaasServiceMetricsRouter,
  dbaasTaskMigrationCheck: dbaasTaskMigrationCheckRouter,
  console: consoleRouter,
  dbaasIntegration: dbaasIntegrationRouter,
  dbaasIntegrationSettings: dbaasIntegrationSettingsRouter,
  dbaasSettingsPg: dbaasSettingsPgRouter,
  dbaasExternalEndpoints: dbaasExternalEndpointsRouter,
  dbaasMigrationStatus: dbaasMigrationStatusRouter,
  dbaasSettingsKafka: dbaasSettingsKafkaRouter,
  iamOrganizationPolicyReset: iamOrganizationPolicyResetRouter,
  dbaasSettingsOpensearch: dbaasSettingsOpensearchRouter,
  dbaasExternalEndpoint: dbaasExternalEndpointRouter,
  dbaasTask: dbaasTaskRouter,
  sos: sosRouter,
  sksClusterVersion: sksClusterVersionRouter,
})
