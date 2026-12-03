import { initTRPC } from '@trpc/server'
import { changesRouter } from './changes'
import { exportsRouter } from './exports'
import { instancesRouter } from './instances'
import { jobsRouter } from './jobs'
import { modalitiesRouter } from './modalities'
import { patientsRouter } from './patients'
import { peersRouter } from './peers'
import { pluginsRouter } from './plugins'
import { queriesRouter } from './queries'
import { seriesRouter } from './series'
import { statisticsRouter } from './statistics'
import { storageCommitmentRouter } from './storage-commitment'
import { studiesRouter } from './studies'
import { systemRouter } from './system'
import { toolsRouter } from './tools'

const t = initTRPC.create()

export const appRouter = t.router({
  changes: changesRouter,
  exports: exportsRouter,
  instances: instancesRouter,
  jobs: jobsRouter,
  modalities: modalitiesRouter,
  patients: patientsRouter,
  peers: peersRouter,
  plugins: pluginsRouter,
  queries: queriesRouter,
  series: seriesRouter,
  statistics: statisticsRouter,
  storageCommitment: storageCommitmentRouter,
  studies: studiesRouter,
  system: systemRouter,
  tools: toolsRouter,
})
