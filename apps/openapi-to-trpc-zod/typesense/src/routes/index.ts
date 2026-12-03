import { initTRPC } from '@trpc/server'
import { collectionsRouter } from './collections'
import { synonymSetsRouter } from './synonym-sets'
import { curationSetsRouter } from './curation-sets'
import { conversationsRouter } from './conversations'
import { keysRouter } from './keys'
import { aliasesRouter } from './aliases'
import { debugRouter } from './debug'
import { healthRouter } from './health'
import { operationsRouter } from './operations'
import { configRouter } from './config'
import { multiSearchRouter } from './multi-search'
import { analyticsRouter } from './analytics'
import { metricsJsonRouter } from './metrics-json'
import { statsJsonRouter } from './stats-json'
import { stopwordsRouter } from './stopwords'
import { presetsRouter } from './presets'
import { stemmingRouter } from './stemming'
import { nlSearchModelsRouter } from './nl-search-models'

const t = initTRPC.create()

export const appRouter = t.router({
  collections: collectionsRouter,
  synonymSets: synonymSetsRouter,
  curationSets: curationSetsRouter,
  conversations: conversationsRouter,
  keys: keysRouter,
  aliases: aliasesRouter,
  debug: debugRouter,
  health: healthRouter,
  operations: operationsRouter,
  config: configRouter,
  multiSearch: multiSearchRouter,
  analytics: analyticsRouter,
  metricsJson: metricsJsonRouter,
  statsJson: statsJsonRouter,
  stopwords: stopwordsRouter,
  presets: presetsRouter,
  stemming: stemmingRouter,
  nlSearchModels: nlSearchModelsRouter,
})
