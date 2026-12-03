import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAiSessions = os.getAiSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAiSessionsAiSessionId = os.deleteAiSessionsAiSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
