import { initTRPC } from '@trpc/server'
import { agrRouter } from './agr'
import { annotationsRouter } from './annotations'
import { enrichmentRouter } from './enrichment'
import { genesRouter } from './genes'
import { lookupRouter } from './lookup'
import { mapsRouter } from './maps'
import { ontologyRouter } from './ontology'
import { pathwaysRouter } from './pathways'
import { phenotypeRouter } from './phenotype'
import { qtlsRouter } from './qtls'
import { sslpsRouter } from './sslps'
import { statsRouter } from './stats'
import { strainsRouter } from './strains'

const t = initTRPC.create()

export const appRouter = t.router({
  agr: agrRouter,
  annotations: annotationsRouter,
  enrichment: enrichmentRouter,
  genes: genesRouter,
  lookup: lookupRouter,
  maps: mapsRouter,
  ontology: ontologyRouter,
  pathways: pathwaysRouter,
  phenotype: phenotypeRouter,
  qtls: qtlsRouter,
  sslps: sslpsRouter,
  stats: statsRouter,
  strains: strainsRouter,
})
