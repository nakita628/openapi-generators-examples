import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDownloadDBLogFilePortion = os.getActionDownloadDBLogFilePortion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDownloadDBLogFilePortion = os.postActionDownloadDBLogFilePortion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
