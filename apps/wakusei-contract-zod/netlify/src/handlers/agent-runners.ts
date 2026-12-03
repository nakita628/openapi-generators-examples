import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAgentRunners = os.getAgentRunners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentRunners = os.postAgentRunners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentRunnersAgentRunnerId = os.getAgentRunnersAgentRunnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAgentRunnersAgentRunnerId = os.deleteAgentRunnersAgentRunnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAgentRunnersAgentRunnerId = os.patchAgentRunnersAgentRunnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAgentRunnersAgentRunnerIdStop = os.postAgentRunnersAgentRunnerIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAgentRunnersAgentRunnerIdDiff = os.getAgentRunnersAgentRunnerIdDiff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAgentRunnersAgentRunnerIdArchive = os.postAgentRunnersAgentRunnerIdArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAgentRunnersAgentRunnerIdSessions = os.getAgentRunnersAgentRunnerIdSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAgentRunnersAgentRunnerIdSessions =
  os.postAgentRunnersAgentRunnerIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId =
  os.getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId =
  os.deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId =
  os.patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop =
  os.postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers =
  os.postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
