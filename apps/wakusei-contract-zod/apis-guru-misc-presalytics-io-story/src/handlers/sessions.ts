import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSessionsSessionId = os.getSessionsSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSessionsSessionId = os.deleteSessionsSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSessionsSessionIdViews = os.getSessionsSessionIdViews.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdViews = os.postSessionsSessionIdViews.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
