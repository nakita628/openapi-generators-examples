import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSimulations = os.getSimulations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulations = os.postSimulations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimulationsSimulationId = os.getSimulationsSimulationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSimulationsSimulationId = os.patchSimulationsSimulationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSimulationsSimulationIdRuns = os.getSimulationsSimulationIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimulationsSimulationIdRuns = os.postSimulationsSimulationIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSimulationsSimulationIdRunsSimulationRunId =
  os.getSimulationsSimulationIdRunsSimulationRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimulationsSimulationIdRunsSimulationRunIdEvents =
  os.getSimulationsSimulationIdRunsSimulationRunIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventId =
  os.getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplay =
  os.postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplay.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
