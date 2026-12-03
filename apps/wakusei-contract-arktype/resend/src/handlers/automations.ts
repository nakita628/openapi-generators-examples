import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAutomations = os.getAutomations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAutomations = os.postAutomations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAutomationsAutomationId = os.getAutomationsAutomationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAutomationsAutomationId = os.deleteAutomationsAutomationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAutomationsAutomationId = os.patchAutomationsAutomationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAutomationsAutomationIdDuplicate = os.postAutomationsAutomationIdDuplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAutomationsAutomationIdStop = os.postAutomationsAutomationIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAutomationsAutomationIdRuns = os.getAutomationsAutomationIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAutomationsAutomationIdRunsRunId = os.getAutomationsAutomationIdRunsRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAutomationsAutomationIdRunsRunIdCancel =
  os.postAutomationsAutomationIdRunsRunIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
