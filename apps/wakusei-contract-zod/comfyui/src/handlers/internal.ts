import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInternalFolderPaths = os.getInternalFolderPaths.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternalLogs = os.getInternalLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternalLogsRaw = os.getInternalLogsRaw.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInternalLogsSubscribe = os.patchInternalLogsSubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
