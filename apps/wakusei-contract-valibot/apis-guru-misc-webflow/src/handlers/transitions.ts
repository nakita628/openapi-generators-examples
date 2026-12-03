import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransitions = os.getTransitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransitions = os.postTransitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransitionsTransitionId = os.getTransitionsTransitionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTransitionsTransitionId = os.deleteTransitionsTransitionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTransitionsTransitionId = os.patchTransitionsTransitionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransitionsTransitionIdExecutions = os.getTransitionsTransitionIdExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransitionsTransitionIdExecutions =
  os.postTransitionsTransitionIdExecutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransitionsTransitionIdExecutionsExecutionId =
  os.getTransitionsTransitionIdExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTransitionsTransitionIdExecutionsExecutionId =
  os.patchTransitionsTransitionIdExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransitionsTransitionIdExecutionsExecutionIdHeartbeats =
  os.postTransitionsTransitionIdExecutionsExecutionIdHeartbeats.handler(async ({ input }) => { throw new Error('Not implemented') })
