import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSandboxes = os.getSandboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSandboxes = os.postSandboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxesMetrics = os.getSandboxesMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxesSandboxIDLogs = os.getSandboxesSandboxIDLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSandboxesSandboxID = os.getSandboxesSandboxID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSandboxesSandboxID = os.deleteSandboxesSandboxID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSandboxesSandboxIDMetrics = os.getSandboxesSandboxIDMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIDPause = os.postSandboxesSandboxIDPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIDResume = os.postSandboxesSandboxIDResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIDFork = os.postSandboxesSandboxIDFork.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIDConnect = os.postSandboxesSandboxIDConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIDTimeout = os.postSandboxesSandboxIDTimeout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSandboxesSandboxIDPausedRetention = os.putSandboxesSandboxIDPausedRetention.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSandboxesSandboxIDNetwork = os.putSandboxesSandboxIDNetwork.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIDRefreshes = os.postSandboxesSandboxIDRefreshes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSandboxesSandboxIDSnapshots = os.postSandboxesSandboxIDSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
