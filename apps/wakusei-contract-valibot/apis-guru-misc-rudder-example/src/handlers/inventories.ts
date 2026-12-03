import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInventoriesInfo = os.getInventoriesInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoriesUpload = os.postInventoriesUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoriesWatcherRestart = os.postInventoriesWatcherRestart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInventoriesWatcherStart = os.postInventoriesWatcherStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInventoriesWatcherStop = os.postInventoriesWatcherStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
