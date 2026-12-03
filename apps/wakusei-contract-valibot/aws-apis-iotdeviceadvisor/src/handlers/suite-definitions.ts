import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSuiteDefinitions = os.getSuiteDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuiteDefinitions = os.postSuiteDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuiteDefinitionsSuiteDefinitionId = os.getSuiteDefinitionsSuiteDefinitionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuiteDefinitionsSuiteDefinitionId =
  os.deleteSuiteDefinitionsSuiteDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSuiteDefinitionsSuiteDefinitionId =
  os.patchSuiteDefinitionsSuiteDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId =
  os.getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport =
  os.getSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuiteDefinitionsSuiteDefinitionIdSuiteRuns =
  os.postSuiteDefinitionsSuiteDefinitionIdSuiteRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop =
  os.postSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
