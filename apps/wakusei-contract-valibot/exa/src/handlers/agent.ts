import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAgentRuns = os.getAgentRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentRuns = os.postAgentRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentRunsId = os.getAgentRunsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAgentRunsId = os.deleteAgentRunsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentRunsIdCancel = os.postAgentRunsIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentRunsIdStop = os.postAgentRunsIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentRunsIdEvents = os.getAgentRunsIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
