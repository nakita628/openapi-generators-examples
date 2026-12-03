import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSessions = os.getSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsCapabilities = os.postSessionsCapabilities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsCapabilitiesFull = os.postSessionsCapabilitiesFull.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsLogout = os.postSessionsLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsPlaying = os.postSessionsPlaying.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsPlayingPing = os.postSessionsPlayingPing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsPlayingProgress = os.postSessionsPlayingProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsPlayingStopped = os.postSessionsPlayingStopped.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsViewing = os.postSessionsViewing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsSessionIdCommand = os.postSessionsSessionIdCommand.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdCommandCommand = os.postSessionsSessionIdCommandCommand.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdMessage = os.postSessionsSessionIdMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdPlaying = os.postSessionsSessionIdPlaying.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdPlayingCommand = os.postSessionsSessionIdPlayingCommand.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdSystemCommand = os.postSessionsSessionIdSystemCommand.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdUserUserId = os.postSessionsSessionIdUserUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSessionsSessionIdUserUserId = os.deleteSessionsSessionIdUserUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdViewing = os.postSessionsSessionIdViewing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
