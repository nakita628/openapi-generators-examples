import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { aliasRouter } from './alias'
import { aliasesRouter } from './aliases'
import { analyzeRouter } from './analyze'
import { bulkRouter } from './bulk'
import { cacheRouter } from './cache'
import { catRouter } from './cat'
import { clusterRouter } from './cluster'
import { componentTemplateRouter } from './component-template'
import { countRouter } from './count'
import { danglingRouter } from './dangling'
import { dataStreamRouter } from './data-stream'
import { deleteByQueryRouter } from './delete-by-query'
import { fieldCapsRouter } from './field-caps'
import { flushRouter } from './flush'
import { forcemergeRouter } from './forcemerge'
import { indexTemplateRouter } from './index-template'
import { ingestRouter } from './ingest'
import { insightsRouter } from './insights'
import { listRouter } from './list'
import { ltrRouter } from './ltr'
import { mappingRouter } from './mapping'
import { mgetRouter } from './mget'
import { msearchRouter } from './msearch'
import { mtermvectorsRouter } from './mtermvectors'
import { nodesRouter } from './nodes'
import { opendistroRouter } from './opendistro'
import { pluginsRouter } from './plugins'
import { rankEvalRouter } from './rank-eval'
import { recoveryRouter } from './recovery'
import { refreshRouter } from './refresh'
import { reindexRouter } from './reindex'
import { remoteRouter } from './remote'
import { remotestoreRouter } from './remotestore'
import { renderRouter } from './render'
import { resolveRouter } from './resolve'
import { scriptContextRouter } from './script-context'
import { scriptLanguageRouter } from './script-language'
import { scriptsRouter } from './scripts'
import { searchRouter } from './search'
import { searchShardsRouter } from './search-shards'
import { segmentsRouter } from './segments'
import { settingsRouter } from './settings'
import { shardStoresRouter } from './shard-stores'
import { snapshotRouter } from './snapshot'
import { statsRouter } from './stats'
import { tasksRouter } from './tasks'
import { templateRouter } from './template'
import { updateByQueryRouter } from './update-by-query'
import { upgradeRouter } from './upgrade'
import { validateRouter } from './validate'
import { wlmRouter } from './wlm'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  alias: aliasRouter,
  aliases: aliasesRouter,
  analyze: analyzeRouter,
  bulk: bulkRouter,
  cache: cacheRouter,
  cat: catRouter,
  cluster: clusterRouter,
  componentTemplate: componentTemplateRouter,
  count: countRouter,
  dangling: danglingRouter,
  dataStream: dataStreamRouter,
  deleteByQuery: deleteByQueryRouter,
  fieldCaps: fieldCapsRouter,
  flush: flushRouter,
  forcemerge: forcemergeRouter,
  indexTemplate: indexTemplateRouter,
  ingest: ingestRouter,
  insights: insightsRouter,
  list: listRouter,
  ltr: ltrRouter,
  mapping: mappingRouter,
  mget: mgetRouter,
  msearch: msearchRouter,
  mtermvectors: mtermvectorsRouter,
  nodes: nodesRouter,
  opendistro: opendistroRouter,
  plugins: pluginsRouter,
  rankEval: rankEvalRouter,
  recovery: recoveryRouter,
  refresh: refreshRouter,
  reindex: reindexRouter,
  remote: remoteRouter,
  remotestore: remotestoreRouter,
  render: renderRouter,
  resolve: resolveRouter,
  scriptContext: scriptContextRouter,
  scriptLanguage: scriptLanguageRouter,
  scripts: scriptsRouter,
  search: searchRouter,
  searchShards: searchShardsRouter,
  segments: segmentsRouter,
  settings: settingsRouter,
  shardStores: shardStoresRouter,
  snapshot: snapshotRouter,
  stats: statsRouter,
  tasks: tasksRouter,
  template: templateRouter,
  updateByQuery: updateByQueryRouter,
  upgrade: upgradeRouter,
  validate: validateRouter,
  wlm: wlmRouter,
})
