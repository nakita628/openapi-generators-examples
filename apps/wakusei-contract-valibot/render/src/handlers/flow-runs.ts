import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFlowRuns = os.getFlowRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFlowRuns = os.postFlowRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFlowRunsFlowRunId = os.getFlowRunsFlowRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFlowRunsFlowRunId = os.deleteFlowRunsFlowRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFlowRunsFlowRunIdSignalsChannelName =
  os.postFlowRunsFlowRunIdSignalsChannelName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFlowRunsFlowRunIdSteps = os.getFlowRunsFlowRunIdSteps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowRunsFlowRunIdStepsStepSeq = os.getFlowRunsFlowRunIdStepsStepSeq.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFlowRunsFlowRunIdStepsStepSeqAttemptsAttempt =
  os.getFlowRunsFlowRunIdStepsStepSeqAttemptsAttempt.handler(async ({ input }) => { throw new Error('Not implemented') })
