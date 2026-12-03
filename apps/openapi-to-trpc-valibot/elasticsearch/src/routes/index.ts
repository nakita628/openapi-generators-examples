import { initTRPC } from '@trpc/server'
import { asyncSearchRouter } from './async-search'
import { rootRouter } from './root'
import { bulkRouter } from './bulk'
import { reindexRouter } from './reindex'
import { catRouter } from './cat'
import { ccrRouter } from './ccr'
import { searchRouter } from './search'
import { pitRouter } from './pit'
import { clusterRouter } from './cluster'
import { componentTemplateRouter } from './component-template'
import { infoRouter } from './info'
import { remoteRouter } from './remote'
import { connectorRouter } from './connector'
import { countRouter } from './count'
import { danglingRouter } from './dangling'
import { deleteByQueryRouter } from './delete-by-query'
import { scriptsRouter } from './scripts'
import { encryptionRouter } from './encryption'
import { enrichRouter } from './enrich'
import { eqlRouter } from './eql'
import { queryRouter } from './query'
import { featuresRouter } from './features'
import { fieldCapsRouter } from './field-caps'
import { fleetRouter } from './fleet'
import { scriptContextRouter } from './script-context'
import { scriptLanguageRouter } from './script-language'
import { healthReportRouter } from './health-report'
import { ilmRouter } from './ilm'
import { analyzeRouter } from './analyze'
import { migrationRouter } from './migration'
import { cacheRouter } from './cache'
import { dataStreamRouter } from './data-stream'
import { createFromRouter } from './create-from'
import { indexTemplateRouter } from './index-template'
import { templateRouter } from './template'
import { aliasRouter } from './alias'
import { flushRouter } from './flush'
import { forcemergeRouter } from './forcemerge'
import { lifecycleRouter } from './lifecycle'
import { mappingRouter } from './mapping'
import { settingsRouter } from './settings'
import { recoveryRouter } from './recovery'
import { refreshRouter } from './refresh'
import { resolveRouter } from './resolve'
import { segmentsRouter } from './segments'
import { shardStoresRouter } from './shard-stores'
import { statsRouter } from './stats'
import { aliasesRouter } from './aliases'
import { validateRouter } from './validate'
import { inferenceRouter } from './inference'
import { ingestRouter } from './ingest'
import { licenseRouter } from './license'
import { logstashRouter } from './logstash'
import { mgetRouter } from './mget'
import { mlRouter } from './ml'
import { msearchRouter } from './msearch'
import { mtermvectorsRouter } from './mtermvectors'
import { nodesRouter } from './nodes'
import { prometheusRouter } from './prometheus'
import { queryRulesRouter } from './query-rules'
import { rankEvalRouter } from './rank-eval'
import { renderRouter } from './render'
import { rollupRouter } from './rollup'
import { applicationRouter } from './application'
import { searchShardsRouter } from './search-shards'
import { searchableSnapshotsRouter } from './searchable-snapshots'
import { snapshotRouter } from './snapshot'
import { securityRouter } from './security'
import { slmRouter } from './slm'
import { sqlRouter } from './sql'
import { sslRouter } from './ssl'
import { streamsRouter } from './streams'
import { synonymsRouter } from './synonyms'
import { tasksRouter } from './tasks'
import { textStructureRouter } from './text-structure'
import { transformRouter } from './transform'
import { updateByQueryRouter } from './update-by-query'
import { watcherRouter } from './watcher'
import { xpackRouter } from './xpack'

const t = initTRPC.create()

export const appRouter = t.router({
  asyncSearch: asyncSearchRouter,
  root: rootRouter,
  bulk: bulkRouter,
  reindex: reindexRouter,
  cat: catRouter,
  ccr: ccrRouter,
  search: searchRouter,
  pit: pitRouter,
  cluster: clusterRouter,
  componentTemplate: componentTemplateRouter,
  info: infoRouter,
  remote: remoteRouter,
  connector: connectorRouter,
  count: countRouter,
  dangling: danglingRouter,
  deleteByQuery: deleteByQueryRouter,
  scripts: scriptsRouter,
  encryption: encryptionRouter,
  enrich: enrichRouter,
  eql: eqlRouter,
  query: queryRouter,
  features: featuresRouter,
  fieldCaps: fieldCapsRouter,
  fleet: fleetRouter,
  scriptContext: scriptContextRouter,
  scriptLanguage: scriptLanguageRouter,
  healthReport: healthReportRouter,
  ilm: ilmRouter,
  analyze: analyzeRouter,
  migration: migrationRouter,
  cache: cacheRouter,
  dataStream: dataStreamRouter,
  createFrom: createFromRouter,
  indexTemplate: indexTemplateRouter,
  template: templateRouter,
  alias: aliasRouter,
  flush: flushRouter,
  forcemerge: forcemergeRouter,
  lifecycle: lifecycleRouter,
  mapping: mappingRouter,
  settings: settingsRouter,
  recovery: recoveryRouter,
  refresh: refreshRouter,
  resolve: resolveRouter,
  segments: segmentsRouter,
  shardStores: shardStoresRouter,
  stats: statsRouter,
  aliases: aliasesRouter,
  validate: validateRouter,
  inference: inferenceRouter,
  ingest: ingestRouter,
  license: licenseRouter,
  logstash: logstashRouter,
  mget: mgetRouter,
  ml: mlRouter,
  msearch: msearchRouter,
  mtermvectors: mtermvectorsRouter,
  nodes: nodesRouter,
  prometheus: prometheusRouter,
  queryRules: queryRulesRouter,
  rankEval: rankEvalRouter,
  render: renderRouter,
  rollup: rollupRouter,
  application: applicationRouter,
  searchShards: searchShardsRouter,
  searchableSnapshots: searchableSnapshotsRouter,
  snapshot: snapshotRouter,
  security: securityRouter,
  slm: slmRouter,
  sql: sqlRouter,
  ssl: sslRouter,
  streams: streamsRouter,
  synonyms: synonymsRouter,
  tasks: tasksRouter,
  textStructure: textStructureRouter,
  transform: transformRouter,
  updateByQuery: updateByQueryRouter,
  watcher: watcherRouter,
  xpack: xpackRouter,
})
